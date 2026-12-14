"""Build the original MonaSync payment terminal model.

Run with blender --background --factory-startup --python site/art/payment.py.
The dashboard surface is horizontal in glTF. Its 1.02 by 0.72 screen
is centered at (0, 0.38, -0.52), facing +Y toward the customer.
"""

import math
from pathlib import Path

import bpy


def linear_color(hex_color):
    channels = [int(hex_color[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in channels]
    return (*linear, 1.0)


def material(name, color, metalness, roughness):
    result = bpy.data.materials.new(name)
    result.use_nodes = True
    shader = result.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = linear_color(color)
    shader.inputs["Metallic"].default_value = metalness
    shader.inputs["Roughness"].default_value = roughness
    return result


def box(name, center, size, surface, bevel, segments=3):
    """Create a rounded hard-surface part using glTF coordinates."""
    x, y, z = center
    width, height, depth = size
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, -z, y))
    part = bpy.context.object
    part.name = name
    part.dimensions = (width, depth, height)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        edge = part.modifiers.new("Rounded edges", "BEVEL")
        edge.width = bevel
        edge.segments = segments
        bpy.ops.object.modifier_apply(modifier=edge.name)
    for face in part.data.polygons:
        face.use_smooth = True
    normals = part.modifiers.new("Flat faces and smooth edges", "WEIGHTED_NORMAL")
    normals.keep_sharp = True
    bpy.ops.object.modifier_apply(modifier=normals.name)
    part.data.materials.append(surface)
    return part


def glyph(text, center, size, surface, font=None):
    x, y, z = center
    bpy.ops.object.text_add(location=(x, -z, y))
    part = bpy.context.object
    part.name = f"Legend {text}"
    part.data.body = text
    part.data.align_x = "CENTER"
    part.data.align_y = "CENTER"
    part.data.size = size
    part.data.resolution_u = 3
    if font:
        part.data.font = font
    part.data.materials.append(surface)
    bpy.ops.object.convert(target="MESH")


def wave(center_x, center_z, radius, surface):
    """Build a planar strip for one arc of the contactless mark."""
    vertices = []
    faces = []
    for step in range(12):
        theta = math.radians(-51 + 102 * step / 11)
        for r in (radius - 0.0038, radius + 0.0038):
            vertices.append((center_x + r * math.cos(theta), -center_z + r * math.sin(theta), 0.3701))
        if step:
            index = 2 * step
            faces.append((index - 2, index - 1, index + 1, index))
    mesh = bpy.data.meshes.new("Contactless arc")
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    part = bpy.data.objects.new("Contactless arc", mesh)
    bpy.context.collection.objects.link(part)
    part.data.materials.append(surface)


def build_body(graphite, deck, rubber, alloy, black, glass, amber):
    for x in (-0.39, 0.39):
        for z in (-0.72, 0.73):
            box("Non-slip pad", (x, 0.021, z), (0.222, 0.042, 0.29), rubber, 0.018)
    box("Molded graphite enclosure", (0, 0.153, 0), (1.25, 0.252, 2.25), graphite, 0.101, 7)
    box("Exterior amber trim", (0, 0.210, 0), (1.249, 0.164, 2.249), amber, 0.077, 7)
    box("Upper shell", (0, 0.258, 0), (1.248, 0.195, 2.247), deck, 0.092, 7)
    box("Screen surround", (0, 0.350, -0.463), (1.167, 0.04, 1.123), alloy, 0.019, 5)
    box("Black screen bezel", (0, 0.366, -0.52), (1.082, 0.024, 0.788), black, 0.011, 5)
    box("Active screen", (0, 0.375, -0.52), (1.02, 0.010, 0.72), glass, 0.004)
    box("Keypad inset", (0, 0.341, 0.554), (1.102, 0.036, 1.025), black, 0.017, 5)
    box("Chip card slot trim", (0, 0.135, 1.116), (0.736, 0.066, 0.017), alloy, 0.007)
    box("Chip card slot", (0, 0.135, 1.1205), (0.682, 0.032, 0.009), black, 0.004)
    for index in range(7):
        box("Side vent", (-0.618, 0.139, -0.60 + index * 0.076), (0.013, 0.032, 0.04), rubber, 0.005, 2)


def build_keypad(key, white_ink, dark_ink, red, amber, green, font):
    positions = (-0.344, 0.0, 0.344)
    labels = (
        ("1", ""), ("2", "ABC"), ("3", "DEF"),
        ("4", "GHI"), ("5", "JKL"), ("6", "MNO"),
        ("7", "PQRS"), ("8", "TUV"), ("9", "WXYZ"),
        ("*", ""), ("0", ""), ("#", ""),
    )
    for index, (number, letters) in enumerate(labels):
        x = positions[index % 3]
        z = 0.161 + (index // 3) * 0.183
        box(f"Numeric key {number}", (x, 0.359, z), (0.286, 0.040, 0.148), key, 0.017, 4)
        glyph(number, (x, 0.3792, z - (0.019 if letters else 0)), 0.087, white_ink, font)
        if letters:
            glyph(letters, (x, 0.3792, z + 0.035), 0.040, white_ink, font)

    action_keys = (("X", red, white_ink), ("<", amber, dark_ink), ("OK", green, dark_ink))
    for x, (legend, surface, ink) in zip(positions, action_keys):
        box(f"Action key {legend}", (x, 0.359, 0.893), (0.286, 0.041, 0.153), surface, 0.018, 4)
        glyph(legend, (x, 0.3797, 0.893), 0.066, ink, font)


def assemble_terminal(font):
    graphite = material("Molded graphite polymer", "263033", 0.14, 0.44)
    deck = material("Satin graphite upper shell", "252D2F", 0.46, 0.36)
    alloy = material("Smoked aluminium", "495459", 0.69, 0.38)
    rubber = material("Soft grip rubber", "101517", 0.0, 0.74)
    black = material("Deep black bezel", "101619", 0.10, 0.37)
    glass = material("Display glass", "101B21", 0.12, 0.22)
    key = material("Graphite keys", "39474A", 0.1, 0.43)
    white_ink = material("White engraved legends", "EDEFF3", 0.0, 0.51)
    amber = material("MonaSync amber", "F0A13A", 0.41, 0.37)
    red = material("Cancel red", "B63136", 0.05, 0.37)
    green = material("MonaSync green", "68C771", 0.05, 0.37)

    build_body(graphite, deck, rubber, alloy, black, glass, amber)
    build_keypad(key, white_ink, black, red, amber, green, font)
    glyph("MonaSync", (-0.291, 0.3701, -0.036), 0.066, white_ink, font)
    for radius in (0.026, 0.048, 0.070):
        wave(0.348, -0.032, radius, white_ink)


def merge_by_material():
    groups = {}
    for part in bpy.context.scene.objects:
        surface = part.data.materials[0]
        groups.setdefault(surface, []).append(part)

    for surface, parts in groups.items():
        bpy.ops.object.select_all(action="DESELECT")
        for part in parts:
            part.select_set(True)
        bpy.context.view_layer.objects.active = parts[0]
        if len(parts) > 1:
            bpy.ops.object.join()
        bpy.context.object.name = surface.name
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    public = Path(__file__).resolve().parents[1] / "public"
    font = bpy.data.fonts.load(str(public / "SpaceGrotesk-Variable.ttf"))
    assemble_terminal(font)
    merge_by_material()
    bpy.ops.export_scene.gltf(filepath=str(public / "payment.glb"), export_format="GLB", export_yup=True)


if __name__ == "__main__":
    main()
