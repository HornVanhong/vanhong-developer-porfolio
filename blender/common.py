"""
Shared helpers for building the portfolio's 3D scenes in Blender.

All scenes are modelled procedurally so they can be rebuilt at any time:
    blender -b --factory-startup -P blender/build.py -- <phone|desk|workstation> [--render]

Conventions
- Blender units ≈ decimetres for the phone, metres for the desks (each GLB is
  normalised in the browser anyway).
- Objects face -Y (Blender "front"), which becomes +Z (towards the camera) in glTF.
- Screen surfaces are plain UV-mapped planes named "Screen_*" so the website can
  draw live, animated interfaces onto them.
"""

import math

import bmesh
import bpy
from mathutils import Matrix, Vector

# ───────────────────────── scene ─────────────────────────


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for block in (bpy.data.meshes, bpy.data.materials, bpy.data.objects):
        for item in list(block):
            block.remove(item)


def srgb(hex_color: str):
    """'#rrggbb' → linear RGB tuple (Blender colour inputs are linear)."""
    h = hex_color.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i : i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return tuple(out)


# ───────────────────────── materials ─────────────────────────


def material(
    name,
    color="#808080",
    metallic=0.0,
    roughness=0.5,
    coat=0.0,
    coat_roughness=0.03,
    emission=None,
    emission_strength=0.0,
    alpha=1.0,
    ior=1.45,
    specular=0.5,
):
    """Principled BSDF material that maps cleanly onto glTF PBR (+ clearcoat/emissive-strength)."""
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")

    def put(key, value):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = value

    put("Base Color", (*srgb(color), 1.0))
    put("Metallic", metallic)
    put("Roughness", roughness)
    put("IOR", ior)
    put("Specular IOR Level", specular)
    put("Coat Weight", coat)
    put("Coat Roughness", coat_roughness)
    if emission:
        put("Emission Color", (*srgb(emission), 1.0))
        put("Emission Strength", emission_strength)
    if alpha < 1.0:
        put("Alpha", alpha)
        if hasattr(m, "surface_render_method"):
            m.surface_render_method = "BLENDED"
        elif hasattr(m, "blend_method"):
            m.blend_method = "BLEND"
    m.diffuse_color = (*srgb(color), alpha)
    return m


# ───────────────────────── geometry helpers ─────────────────────────


def _finish(obj, mat=None, bevel=0.0, bevel_segments=3, smooth=True, angle=35):
    if mat:
        obj.data.materials.clear()
        obj.data.materials.append(mat)
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = bevel_segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(angle)
        mod.harden_normals = False
    if smooth:
        for p in obj.data.polygons:
            p.use_smooth = True
        if hasattr(obj.data, "use_auto_smooth"):  # Blender < 4.1
            obj.data.use_auto_smooth = True
        obj.modifiers.new("WeightedNormal", "WEIGHTED_NORMAL").keep_sharp = True
    return obj


def _link(obj, collection=None):
    (collection or bpy.context.scene.collection).objects.link(obj)
    return obj


def rounded_box(
    name,
    size,
    corner=0.0,
    corner_axis="Z",
    corner_segments=10,
    bevel=0.0,
    bevel_segments=3,
    location=(0, 0, 0),
    rotation=(0, 0, 0),
    mat=None,
):
    """
    Box of `size` (x, y, z) whose edges parallel to `corner_axis` are rounded
    with radius `corner` (a rounded-rectangle prism), plus an optional small
    bevel on every remaining hard edge for realistic highlights.
    """
    sx, sy, sz = size
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector((sx, sy, sz)), verts=bm.verts)

    if corner > 0:
        axis = Vector({"X": (1, 0, 0), "Y": (0, 1, 0), "Z": (0, 0, 1)}[corner_axis])
        edges = [
            e
            for e in bm.edges
            if abs((e.verts[1].co - e.verts[0].co).normalized().dot(axis)) > 0.99
        ]
        bmesh.ops.bevel(
            bm,
            geom=edges,
            offset=corner,
            offset_type="OFFSET",
            segments=corner_segments,
            profile=0.5,
            affect="EDGES",
            clamp_overlap=True,
        )

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = _link(bpy.data.objects.new(name, mesh))
    obj.location = location
    obj.rotation_euler = rotation
    return _finish(obj, mat, bevel, bevel_segments)


def cylinder(name, radius, depth, location=(0, 0, 0), rotation=(0, 0, 0), mat=None, verts=48, bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=verts, radius1=radius, radius2=radius, depth=depth
    )
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = _link(bpy.data.objects.new(name, mesh))
    obj.location = location
    obj.rotation_euler = rotation
    return _finish(obj, mat, bevel, 2)


def cone(name, r1, r2, depth, location=(0, 0, 0), rotation=(0, 0, 0), mat=None, verts=48, bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=verts, radius1=r1, radius2=r2, depth=depth)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = _link(bpy.data.objects.new(name, mesh))
    obj.location = location
    obj.rotation_euler = rotation
    return _finish(obj, mat, bevel, 2)


def sphere(name, radius, scale=(1, 1, 1), location=(0, 0, 0), rotation=(0, 0, 0), mat=None, segments=48, rings=24):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments, v_segments=rings, radius=radius)
    bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = _link(bpy.data.objects.new(name, mesh))
    obj.location = location
    obj.rotation_euler = rotation
    return _finish(obj, mat, 0)


def torus(name, major, minor, location=(0, 0, 0), rotation=(0, 0, 0), mat=None, major_seg=64, minor_seg=16):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major, minor_radius=minor, major_segments=major_seg, minor_segments=minor_seg,
        location=location, rotation=rotation,
    )
    obj = bpy.context.active_object
    obj.name = name
    return _finish(obj, mat, 0)


def screen_plane(name, width, height, location, rotation=(math.radians(90), 0, 0), mat=None):
    """UV-mapped plane facing -Y (towards the viewer) for live screen textures."""
    bpy.ops.mesh.primitive_plane_add(size=1, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.name = name
    obj.scale = (width, height, 1)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if mat:
        obj.data.materials.append(mat)
    return obj


def join(objects, name):
    """Merge many small meshes (e.g. keycaps) into one draw call."""
    objects = [o for o in objects if o]
    bpy.ops.object.select_all(action="DESELECT")
    for o in objects:
        o.select_set(True)
        # Bake modifiers so each key keeps its bevel after joining.
        bpy.context.view_layer.objects.active = o
        for mod in list(o.modifiers):
            bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    obj = bpy.context.active_object
    obj.name = name
    obj.data.name = name
    # Clean local axes, pivot at the centre of the merged geometry (so fans spin around their hub).
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    return obj


def group(name, objects):
    """Parent objects to an empty so the hierarchy reads nicely in the GLB."""
    empty = bpy.data.objects.new(name, None)
    _link(empty)
    for o in objects:
        if o.parent is None:
            o.parent = empty
    return empty


# ───────────────────────── preview render & export ─────────────────────────


def setup_preview(camera_loc, target, lens=50, size=(1200, 800), env_strength=0.5, light_scale=1.0):
    """Studio lighting + camera for a quick Cycles preview render (not exported)."""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 64
    scene.cycles.use_denoising = True
    scene.render.resolution_x, scene.render.resolution_y = size
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "AgX" if "AgX" in [
        v.identifier for v in scene.view_settings.bl_rna.properties["view_transform"].enum_items
    ] else "Filmic"

    world = bpy.data.worlds.new("World")
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (*srgb("#0e1018"), 1)
    bg.inputs[1].default_value = env_strength
    scene.world = world

    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = lens
    cam = bpy.data.objects.new("PreviewCam", cam_data)
    scene.collection.objects.link(cam)
    cam.location = camera_loc
    direction = Vector(target) - Vector(camera_loc)
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    def area(name, loc, energy, size, color="#ffffff"):
        light = bpy.data.lights.new(name, "AREA")
        light.energy = energy
        light.size = size
        light.color = srgb(color)
        obj = bpy.data.objects.new(name, light)
        scene.collection.objects.link(obj)
        obj.location = loc
        d = Vector(target) - Vector(loc)
        obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
        return obj

    dist = (Vector(camera_loc) - Vector(target)).length
    k = light_scale * 0.45
    area("Key", Vector(target) + Vector((-0.6, -0.8, 0.7)) * dist, 260 * k * dist**2, dist * 0.6)
    area("Fill", Vector(target) + Vector((0.9, -0.5, 0.2)) * dist, 80 * k * dist**2, dist * 0.8, "#c7d2fe")
    area("Rim", Vector(target) + Vector((0.2, 0.9, 0.6)) * dist, 160 * k * dist**2, dist * 0.5, "#a5b4fc")
    area("Top", Vector(target) + Vector((0.0, 0.0, 1.0)) * dist, 110 * k * dist**2, dist * 1.2)


def render_preview(path, camera_loc=None, target=None):
    scene = bpy.context.scene
    if camera_loc is not None:
        cam = scene.camera
        cam.location = camera_loc
        cam.rotation_euler = (Vector(target) - Vector(camera_loc)).to_track_quat("-Z", "Y").to_euler()
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)


def export_glb(path):
    # Only export meshes/empties — preview camera and lights stay out of the GLB.
    bpy.ops.object.select_all(action="DESELECT")
    for o in bpy.context.scene.objects:
        if o.type in {"MESH", "EMPTY"}:
            o.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_cameras=False,
        export_lights=False,
        export_materials="EXPORT",
    )
