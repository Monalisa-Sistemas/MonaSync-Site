"""Generate the original coffee pack and countertop scanner for the site.

    blender --background --factory-startup --python site/art/sale.py

Both GLBs use X right, Y up, Z front. Their origins sit on the counter.
"""
from math import ceil, cos, pi, sin
from pathlib import Path
import sys

import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from checkout import ASSET_DIR, block, material, merge_by_material, point


# Height, half-width, half-depth, and front offset of each foil cross section.
PACK_RINGS = [
    (0.000, 0.246, 0.108, 0.000),
    (0.012, 0.274, 0.150, 0.003),
    (0.039, 0.302, 0.159, 0.003),
    (0.085, 0.312, 0.173, 0.003),
    (0.150, 0.308, 0.174, 0.000),
    (0.231, 0.304, 0.176, 0.002),
    (0.305, 0.305, 0.178, 0.001),
    (0.380, 0.306, 0.178, 0.001),
    (0.462, 0.302, 0.177, 0.001),
    (0.543, 0.300, 0.175, 0.000),
    (0.627, 0.301, 0.170, 0.001),
    (0.665, 0.301, 0.165, 0.000),
    (0.742, 0.307, 0.148, 0.000),
    (0.821, 0.310, 0.101, -0.003),
    (0.878, 0.312, 0.046, -0.005),
    (0.913, 0.312, 0.017, -0.005),
    (0.931, 0.312, 0.019, -0.005),
    (0.950, 0.311, 0.013, -0.005),
    (0.977, 0.313, 0.015, -0.005),
    (1.000, 0.312, 0.012, -0.005),
]


def create_mesh(name, vertices, faces, surface):
    geometry = bpy.data.meshes.new(name)
    geometry.from_pydata(vertices, [], faces)
    geometry.update()
    mesh = bpy.data.objects.new(name, geometry)
    bpy.context.collection.objects.link(mesh)
    mesh.data.materials.append(surface)
    return mesh


def front_depth(x, y):
    """Sample the foil's curved face for the lettering and print details."""
    for bottom, top in zip(PACK_RINGS, PACK_RINGS[1:]):
        if y <= top[0]:
            factor = (y - bottom[0]) / (top[0] - bottom[0])
            width, depth, offset = (
                start * (1 - factor) + end * factor
                for start, end in zip(bottom[1:], top[1:])
            )
            power = 2 / 0.51
            return offset + depth * max(0, 1 - (abs(x) / width) ** power) ** (1 / power)
    raise ValueError("Print detail extends above the package")


def wrap_print(mesh, direction):
    for vertex in mesh.data.vertices:
        x, depth, y = vertex.co
        face = direction * front_depth(x, y)
        vertex.co = point(x * direction, y, face + direction * (0.003 - depth))


def foil_shell(foil, charcoal, gold):
    sides = 64
    vertices = []
    for y, width, depth, offset in PACK_RINGS:
        for i in range(sides):
            angle = i * 2 * pi / sides
            c, s = cos(angle), sin(angle)
            x = width * abs(c) ** 0.51 * (1 if c >= 0 else -1)
            z = offset + depth * abs(s) ** 0.51 * (1 if s >= 0 else -1)
            # Pinched side folds remain irregular beneath the flat heat seal.
            pinch = (1 - abs(s)) ** 3 * sin(y * 18 + angle * 2)
            x += 0.003 * pinch * sin(y * pi)
            z += 0.007 * pinch * sin(y * pi)
            vertices.append(point(x, y, z))

    faces = []
    for ring in range(len(PACK_RINGS) - 1):
        for i in range(sides):
            j = (i + 1) % sides
            base = ring * sides
            upper = base + sides
            faces.append((base + i, upper + i, upper + j, base + j))
    final_row = len(vertices) - sides
    faces.extend([tuple(range(sides)), tuple(reversed(range(final_row, len(vertices))))])
    mesh = create_mesh("Formed coffee foil and wrapped print", vertices, faces, foil)
    mesh.data.materials.append(charcoal)
    mesh.data.materials.append(gold)
    for face in mesh.data.polygons:
        if len(face.vertices) == 4:
            face.use_smooth = True
            y = PACK_RINGS[face.index // sides][0]
            if 0.305 <= y < 0.665:
                face.material_index = 1
            elif y >= 0.913:
                face.material_index = 2


def printed_label(content, center, size, surface, face=1, technical=False):
    glyph = bpy.data.curves.new(content, "FONT")
    glyph.body = content
    glyph.font = bpy.data.fonts.load(
        str(ASSET_DIR / ("SpaceGrotesk-Variable.ttf" if technical else "Manrope-Variable.ttf")),
        check_existing=True,
    )
    glyph.size = size
    glyph.align_x = "CENTER"
    glyph.resolution_u = 5
    glyph.space_character = 1.08
    glyph.offset = size * 0.012
    mesh = bpy.data.objects.new(content, glyph)
    mesh.location = point(center[0], center[1], 0)
    mesh.rotation_euler = (pi / 2, 0, 0)
    bpy.context.collection.objects.link(mesh)
    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    bpy.context.view_layer.objects.active = mesh
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    mesh.data.materials.append(surface)
    wrap_print(mesh, face)


def printed_shape(name, outline, surface, face=1, lift=0):
    mesh = create_mesh(name, [point(x, y, lift) for x, y in outline],
                       [tuple(range(len(outline)))], surface)
    wrap_print(mesh, face)


def rectangle(name, x, y, width, height, surface, face=1, lift=0):
    columns = max(1, ceil(width / 0.015))
    rows = max(1, ceil(height / 0.025))
    vertices = [
        point(x + width * (column / columns - 0.5),
              y + height * (row / rows - 0.5), lift)
        for row in range(rows + 1)
        for column in range(columns + 1)
    ]
    faces = []
    stride = columns + 1
    for row in range(rows):
        for column in range(columns):
            corner = row * stride + column
            faces.append((corner, corner + 1, corner + stride + 1, corner + stride))
    mesh = create_mesh(name, vertices, faces, surface)
    wrap_print(mesh, face)


def coffee_bean(gold, charcoal):
    outline = []
    for i in range(28):
        angle = i * 2 * pi / 28
        x, y = 0.031 * cos(angle), 0.047 * sin(angle)
        outline.append((0.81 * x - 0.59 * y, 0.759 + 0.59 * x + 0.81 * y))
    printed_shape("Gold coffee bean emblem", outline, charcoal)
    seam = [(-0.031, 0.726), (-0.005, 0.749), (0.003, 0.767), (0.028, 0.791),
            (0.016, 0.785), (-0.006, 0.768), (-0.013, 0.751)]
    printed_shape("Coffee bean crease", seam, gold, lift=0.001)


def package_barcode(paper, ink):
    rectangle("Back barcode stock", 0, 0.422, 0.34, 0.141, paper, face=-1)
    # Fictional product mark with fixed modules for the prototype.
    modules = "1010110111001011000010110001010101011100100110100100001010111010011"
    width = 0.0043
    start = -len(modules) * width * 0.5
    for i, module in enumerate(modules):
        if module == "1":
            rectangle("Printed barcode bar", start + width * (i + 0.5), 0.439,
                      width, 0.072, ink, face=-1, lift=0.001)
    printed_label("250  08142  90317", (0, 0.373), 0.025, ink, face=-1, technical=True)


def grouped_print():
    """Merge printed details without changing the bag's material assignments."""
    shell = bpy.data.objects["Formed coffee foil and wrapped print"]
    bpy.context.view_layer.active_layer_collection.collection.objects.unlink(shell)
    merge_by_material()
    bpy.context.view_layer.active_layer_collection.collection.objects.link(shell)


def coffee():
    foil = material("Warm amber coffee foil", "D28A33", 0.34, metal=0.33)
    seal = material("Satin heat seal", "E4A348", 0.37, metal=0.26)
    charcoal = material("Charcoal printed label", "252A29", 0.63)
    ivory = material("Ivory lettering and barcode stock", "F4EDDB", 0.60)
    ink = material("Barcode ink", "171B1B", 0.63)
    foil_shell(foil, charcoal, seal)
    printed_label("CAFÉ", (0, 0.490), 0.177, ivory)
    printed_label("DA SERRA", (0, 0.409), 0.055, ivory, technical=True)
    rectangle("Label rule", 0, 0.375, 0.16, 0.007, seal)
    printed_label("250 g", (0, 0.181), 0.078, charcoal, technical=True)
    coffee_bean(seal, charcoal)
    package_barcode(ivory, ink)
    grouped_print()


def scanner():
    rubber = material("Rubber base", "141819", 0.71)
    shell = material("Satin graphite shell", "363F42", 0.39, metal=0.28)
    bezel = material("Chamfered scanner bezel", "576063", 0.37, metal=0.56)
    glass = material("Smoked scanner glass", "171B1E", 0.17, metal=0.10)
    channel = material("Laser rail cover", "411519", 0.26, metal=0.10)
    laser = material("Red scanner guide", "F23338", 0.28, emission=1.0)
    green = material("Green scanner status", "68C771", 0.29, emission=0.5)
    mark = material("Scanner mold lettering", "8A9898", 0.70)

    block("Non-slip base", (0, 0.023, 0), (1.040, 0.046, 0.790), rubber, 0.019, 4)
    block("Rounded counter housing", (0, 0.073, 0), (1.10, 0.123, 0.850), shell, 0.046, 7)
    block("Perimeter trim", (0, 0.120, -0.012), (1.013, 0.064, 0.751), bezel, 0.029, 6)
    block("Optical window surround", (0, 0.146, -0.025), (0.930, 0.028, 0.626), rubber, 0.013, 5)
    block("Neutral-density optical glass", (0, 0.151, -0.025), (0.842, 0.015, 0.541), glass, 0.007, 4)
    for z in (-0.196, 0.146):
        block("Recessed red filter", (0, 0.158, z), (0.654, 0.004, 0.028), channel, 0.002, 3)
        block("Red optical guide", (0, 0.160, z), (0.592, 0.003, 0.004), laser, 0.001, 2)
    for x in (-0.410, 0.410):
        block("Optical rail edge", (x, 0.158, -0.025), (0.007, 0.004, 0.424), bezel, 0.001, 2)
    block("Front ready indicator recess", (0.372, 0.113, 0.364), (0.127, 0.025, 0.043),
          rubber, 0.010, 4)
    block("Front ready indicator", (0.374, 0.125, 0.365), (0.073, 0.010, 0.012), green, 0.003)
    for x in (-0.381, -0.351, -0.321):
        block("Front molded marks", (x, 0.123, 0.366), (0.018, 0.003, 0.027), mark, 0.001)
    merge_by_material()


def export(name, build):
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    build()
    bpy.ops.export_scene.gltf(
        filepath=str(ASSET_DIR / f"{name}.glb"),
        export_format="GLB",
        export_yup=True,
        export_cameras=False,
        export_lights=False,
        export_texcoords=False,
    )


if __name__ == "__main__":
    export("coffee", coffee)
    export("scanner", scanner)
