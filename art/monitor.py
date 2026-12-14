"""Build the original MonaSync desktop monitor model.

Run with blender --background --factory-startup --python site/art/monitor.py.
The screen faces +Z in glTF. Its 3.2 by 2.0 active area is centered at
(0, 1.55, 0), so the site can place its own dashboard texture at z=0.003.
"""

from pathlib import Path

import bpy


def linear_color(hex_color):
    channels = [int(hex_color[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in channels]
    return (*linear, 1.0)


def material(name, color, metalness, roughness, emission=0.0):
    result = bpy.data.materials.new(name)
    result.use_nodes = True
    shader = result.node_tree.nodes.get("Principled BSDF")
    rgba = linear_color(color)
    shader.inputs["Base Color"].default_value = rgba
    shader.inputs["Metallic"].default_value = metalness
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Emission Color"].default_value = rgba
    shader.inputs["Emission Strength"].default_value = emission
    return result


def box(name, center, size, surface, bevel, segments=4, tilt=0.0):
    """Create a machined rectangular part using glTF coordinates."""
    x, y, z = center
    width, height, depth = size
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, -z, y))
    part = bpy.context.object
    part.name = name
    part.dimensions = (width, depth, height)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        edge = part.modifiers.new("Machined edges", "BEVEL")
        edge.width = bevel
        edge.segments = segments
        bpy.ops.object.modifier_apply(modifier=edge.name)
    for face in part.data.polygons:
        face.use_smooth = True
    normals = part.modifiers.new("Flat panels and smooth bevels", "WEIGHTED_NORMAL")
    normals.keep_sharp = True
    bpy.ops.object.modifier_apply(modifier=normals.name)
    part.rotation_euler.x = tilt
    part.data.materials.append(surface)
    return part


def build_monitor():
    rubber = material("Rubber", "14191A", 0.0, 0.78)
    edge = material("Dark brushed aluminium", "657476", 0.74, 0.36)
    graphite = material("Graphite anodized aluminium", "303B3E", 0.68, 0.42)
    back = material("Rear composite shell", "222A2C", 0.2, 0.4)
    bezel = material("Satin black bezel", "101517", 0.15, 0.42)
    glass = material("Screen glass", "151E22", 0.15, 0.2)
    amber = material("MonaSync amber", "F0A13A", 0.55, 0.36)
    led = material("Green status LED", "68C771", 0.0, 0.28, emission=1.7)

    for x in (-0.54, 0.54):
        box("Rubber foot", (x, 0.014, -0.16), (0.31, 0.028, 0.56), rubber, 0.012)
    box("Cast base", (0, 0.073, -0.17), (1.64, 0.104, 0.85), graphite, 0.04, 5)
    box("Machined base rim", (0, 0.105, -0.17), (1.624, 0.043, 0.834), edge, 0.02)
    box("Base surface", (0, 0.127, -0.17), (1.593, 0.044, 0.802), graphite, 0.021)
    box("Stand neck", (0, 0.77, -0.41), (0.237, 1.28, 0.165), graphite, 0.036, 5, tilt=-0.13)
    box("Stand spine", (0, 0.774, -0.496), (0.12, 1.12, 0.029), edge, 0.014, tilt=-0.13)
    box("Pivot housing", (0, 1.393, -0.303), (0.4, 0.265, 0.235), graphite, 0.063, 5)
    box("Rear mounting plate", (0, 1.44, -0.205), (1.17, 0.72, 0.16), back, 0.075, 5)

    box("Display enclosure", (0, 1.523, -0.10), (3.322, 2.125, 0.145), graphite, 0.047, 6)
    box("Machined perimeter", (0, 1.523, -0.032), (3.323, 2.126, 0.044), edge, 0.021, 5)
    box("Satin bezel", (0, 1.523, -0.010), (3.293, 2.095, 0.018), bezel, 0.008)
    box("Active display", (0, 1.55, -0.007), (3.2, 2.0, 0.014), glass, 0.003)

    for index in range(17):
        x = (index - 8) * 0.064
        box("Lower cooling slot", (x, 0.468, -0.102), (0.033, 0.014, 0.052), rubber, 0.005, 2)
    for x in (1.375, 1.435, 1.495):
        box("Underside control", (x, 0.472, -0.032), (0.03, 0.018, 0.031), graphite, 0.006, 3)

    box("Power indicator recess", (1.52, 0.51, -0.0009), (0.07, 0.02, 0.004), rubber, 0.0025)
    box("Power indicator", (1.52, 0.51, 0.0013), (0.046, 0.008, 0.0034), led, 0.0015)
    box("Amber signature inlay", (-1.49, 0.51, 0.0004), (0.135, 0.011, 0.0027), amber, 0.0012)


def merge_by_material():
    groups = {}
    for part in bpy.context.scene.objects:
        mat = part.data.materials[0]
        groups.setdefault(mat, []).append(part)

    for surface, parts in groups.items():
        bpy.ops.object.select_all(action="DESELECT")
        for part in parts:
            part.select_set(True)
        bpy.context.view_layer.objects.active = parts[0]
        if len(parts) > 1:
            bpy.ops.object.join()
        assembled = bpy.context.object
        assembled.name = surface.name
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    build_monitor()
    merge_by_material()
    destination = Path(__file__).resolve().parents[1] / "public" / "monitor.glb"
    bpy.ops.export_scene.gltf(filepath=str(destination), export_format="GLB", export_yup=True)


if __name__ == "__main__":
    main()
