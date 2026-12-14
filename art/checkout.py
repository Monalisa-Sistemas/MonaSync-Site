"""Build the original, fictional MonaSync receipt printer.

Run from any directory with Blender 5.3:
    blender --background --factory-startup --python site/art/checkout.py

All scene dimensions are in the final GLB axes: X right, Y up, Z front.
"""
from pathlib import Path
from math import pi

import bpy

ASSET_DIR = Path(__file__).resolve().parents[1] / "public"


def point(x, y, z):
    """Map the asset's glTF coordinates to Blender's Z-up scene."""
    return (x, -z, y)


def srgb(channel):
    return channel / 12.92 if channel < 0.04045 else ((channel + 0.055) / 1.055) ** 2.4


def material(name, color, roughness, metal=0, emission=0):
    channels = tuple(srgb(int(color[i:i + 2], 16) / 255) for i in (0, 2, 4))
    surface = bpy.data.materials.new(name)
    surface.diffuse_color = (*channels, 1)
    surface.use_nodes = True
    shader = surface.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*channels, 1)
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Emission Color"].default_value = (*channels, 1)
    shader.inputs["Emission Strength"].default_value = emission
    return surface


def finish(mesh, surface, bevel=0.015, segments=3):
    mesh.data.materials.append(surface)
    if bevel:
        bevels = mesh.modifiers.new("Machined edges", "BEVEL")
        bevels.width = bevel
        bevels.segments = segments
        bevels.harden_normals = True
        weighted = mesh.modifiers.new("Face normals", "WEIGHTED_NORMAL")
        weighted.keep_sharp = True
    bpy.context.view_layer.objects.active = mesh
    for modifier in list(mesh.modifiers):
        bpy.ops.object.modifier_apply(modifier=modifier.name)
    return mesh


def block(name, xyz, dimensions, surface, bevel=0.015, segments=3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=point(*xyz))
    mesh = bpy.context.object
    mesh.name = name
    width, height, depth = dimensions
    mesh.dimensions = (width, depth, height)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(mesh, surface, bevel, segments)


def profile(name, half_width, outline, surface, bevel=0.04, segments=4):
    """Extrude a polygon in the YZ plane across the width of the printer."""
    count = len(outline)
    verts = [point(x, y, z) for x in (-half_width, half_width) for y, z in outline]
    faces = [tuple(reversed(range(count))), tuple(range(count, count * 2))]
    for i in range(count):
        j = (i + 1) % count
        faces.append((i, j, j + count, i + count))
    geometry = bpy.data.meshes.new(name)
    geometry.from_pydata(verts, [], faces)
    geometry.update()
    mesh = bpy.data.objects.new(name, geometry)
    bpy.context.collection.objects.link(mesh)
    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    bpy.context.view_layer.objects.active = mesh
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    return finish(mesh, surface, bevel, segments)


def cylinder(name, xyz, radius, depth, surface, bevel=0.005):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=32, radius=radius, depth=depth, location=point(*xyz)
    )
    mesh = bpy.context.object
    mesh.name = name
    for face in mesh.data.polygons:
        face.use_smooth = len(face.vertices) == 4
    return finish(mesh, surface, bevel)


def label(content, xyz, size, surface, font, side=False):
    glyph = bpy.data.curves.new(content, "FONT")
    glyph.body = content
    glyph.font = font
    glyph.size = size
    glyph.extrude = 0.00065
    glyph.resolution_u = 5
    glyph.space_character = 1.08
    mesh = bpy.data.objects.new(content, glyph)
    mesh.location = point(*xyz)
    mesh.rotation_euler = (pi / 2, 0, pi / 2 if side else 0)
    bpy.context.collection.objects.link(mesh)
    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    bpy.context.view_layer.objects.active = mesh
    bpy.ops.object.convert(target="MESH")
    return finish(bpy.context.object, surface, bevel=0)


def body(surfaces):
    rubber, seam, housing, lid = (
        surfaces[key] for key in ("rubber", "seam", "housing", "lid")
    )

    for x in (-0.74, 0.74):
        for z in (-0.82, 0.81):
            block("Floating rubber pad", (x, 0.055, z), (0.34, 0.11, 0.42), rubber, 0.035)

    profile(
        "Soft-touch plinth", 0.942,
        [(0.09, -0.95), (0.09, 0.96), (0.18, 1.052), (0.43, 1.068),
         (0.47, -1.035), (0.19, -1.071)],
        seam, 0.075, 6,
    )
    profile(
        "Die-cast main housing", 0.99,
        [(0.38, -1.02), (0.38, 1.066), (0.53, 1.126), (1.23, 1.126),
         (1.42, 0.99), (1.51, 0.76), (1.51, -0.93), (1.32, -1.122),
         (0.57, -1.122)],
        housing, 0.085, 6,
    )
    profile(
        "Lid shadow line", 0.94,
        [(1.40, -1.04), (1.40, 0.90), (1.53, 0.78), (1.56, -0.94)],
        seam, 0.024, 4,
    )
    profile(
        "Hinged paper compartment", 0.937,
        [(1.49, -1.039), (1.49, 0.39), (1.65, 0.406),
         (1.65, -0.81), (1.58, -0.99)],
        lid, 0.042, 5,
    )
    profile(
        "Front lip", 0.937,
        [(1.49, 0.53), (1.44, 0.91), (1.57, 0.857),
         (1.65, 0.61), (1.65, 0.553)],
        lid, 0.027, 5,
    )
    for x in (-0.906, 0.906):
        block("Paper slot end cap", (x, 1.615, 0.48), (0.12, 0.065, 0.20), lid, 0.022)

    block("Paper cavity", (0, 1.555, 0.48), (1.72, 0.035, 0.204), rubber, 0.012)
    block("Paper guide", (0, 1.607, 0.421), (1.70, 0.014, 0.024), surfaces["edge"], 0.005)
    block("Tear bar", (0, 1.613, 0.548), (1.70, 0.018, 0.023), surfaces["edge"], 0.006)


def controls(surfaces, font):
    seam, edge, amber, green, print_white = (
        surfaces[key] for key in ("seam", "edge", "amber", "green", "print")
    )

    block("Inset vent", (0.982, 0.91, -0.33), (0.025, 0.53, 1.11), seam, 0.012)
    for i in range(11):
        z = -0.79 + i * 0.092
        block("Vent louver", (0.992, 0.91, z), (0.015, 0.35, 0.025), edge, 0.007)

    block("Anodized amber release lever", (1.006, 0.86, 0.68), (0.077, 0.42, 0.52), amber, 0.035, 5)
    block("Lever grip", (1.045, 0.87, 0.66), (0.013, 0.13, 0.30), surfaces["amber_dark"], 0.006)
    for i in range(3):
        block("Grip ridge", (1.055, 0.837 + i * 0.032, 0.66),
              (0.013, 0.008, 0.235), amber, 0.003)

    for y in (0.56, 1.23):
        block("Right shell pin", (0.990, y, -0.85), (0.018, 0.035, 0.035), edge, 0.008)

    block("Status panel recess", (0.634, 1.644, -0.46), (0.31, 0.024, 0.65), seam, 0.012)
    cylinder("Paper feed button collar", (0.634, 1.663, -0.63), 0.102, 0.019, edge)
    cylinder("Paper feed button", (0.634, 1.68, -0.63), 0.083, 0.019, surfaces["housing"])
    block("Paper feed mark", (0.634, 1.691, -0.63), (0.032, 0.004, 0.027), print_white, 0.001)
    block("Status LED bezel", (0.634, 1.662, -0.26), (0.168, 0.012, 0.063), surfaces["rubber"], 0.005)
    block("Ready light", (0.604, 1.672, -0.26), (0.071, 0.008, 0.025), green, 0.003)
    block("Link light", (0.681, 1.672, -0.26), (0.032, 0.008, 0.025), surfaces["amber_led"], 0.003)

    label("MonaSync", (-0.728, 0.887, 1.128), 0.176, print_white, font)
    label("PRINT  /  01", (-0.723, 0.775, 1.128), 0.061, surfaces["muted_print"], font)
    block("Front status dash", (0.674, 0.903, 1.131), (0.171, 0.018, 0.010), green, 0.003)
    block("Front status dash", (0.806, 0.903, 1.131), (0.040, 0.018, 0.010), amber, 0.003)
    label("OPEN", (1.055, 0.943, 0.546), 0.065, surfaces["ink"], font, side=True)


def merge_by_material():
    """Keep independent modeling pieces while bounding WebGL draw calls."""
    groups = {}
    for mesh in bpy.context.scene.objects:
        surface = mesh.data.materials[0]
        groups.setdefault(surface.name, []).append(mesh)
    for name, meshes in groups.items():
        bpy.ops.object.select_all(action="DESELECT")
        for mesh in meshes:
            mesh.select_set(True)
        bpy.context.view_layer.objects.active = meshes[0]
        if len(meshes) > 1:
            bpy.ops.object.join()
            active = bpy.context.object
            for index in range(len(active.data.materials) - 1, 0, -1):
                active.data.materials.pop(index=index)
        bpy.context.object.name = name

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def build():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    surfaces = {
        "rubber": material("Carbon rubber", "0D1111", 0.83),
        "seam": material("Deep graphite polymer", "181E1E", 0.63),
        "housing": material("Satin graphite housing", "303A3B", 0.36, 0.24),
        "lid": material("Satin graphite cover", "374143", 0.32, 0.24),
        "edge": material("Graphite alloy detail", "444E4F", 0.37, 0.50),
        "amber": material("MonaSync amber anodized", "F0A13A", 0.31, 0.36),
        "amber_dark": material("Amber grip", "A85915", 0.44, 0.22),
        "ink": material("Dark machine lettering", "503017", 0.57),
        "print": material("Warm white molded lettering", "F3F2E9", 0.60),
        "muted_print": material("Machine serial lettering", "B4BBBE", 0.65),
        "green": material("MonaSync ready LED", "68C771", 0.31, emission=0.65),
        "amber_led": material("MonaSync link LED", "F0A13A", 0.33, emission=0.55),
    }
    font = bpy.data.fonts.load(str(ASSET_DIR / "Manrope-Variable.ttf"))
    body(surfaces)
    controls(surfaces, font)
    merge_by_material()
    bpy.ops.export_scene.gltf(
        filepath=str(ASSET_DIR / "checkout.glb"),
        export_format="GLB",
        export_yup=True,
        export_texcoords=False,
        export_cameras=False,
        export_lights=False,
    )


if __name__ == "__main__":
    build()
