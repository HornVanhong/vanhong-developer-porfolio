"""
Build one scene, optionally render a Cycles preview, and export a GLB.

    blender -b --factory-startup -P blender/build.py -- phone [--render out.png]
    blender -b --factory-startup -P blender/build.py -- desk
    blender -b --factory-startup -P blender/build.py -- workstation

GLBs are written to public/models/<scene>.glb.
"""

import importlib
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import common  # noqa: E402

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
scene_name = argv[0] if argv else "phone"
render_path = argv[argv.index("--render") + 1] if "--render" in argv else None

common.reset_scene()
module = importlib.import_module(scene_name)
views = module.build()  # list of (camera_location, target, lens) preview views

out_dir = os.path.join(os.path.dirname(HERE), "public", "models")
os.makedirs(out_dir, exist_ok=True)
glb = os.path.join(out_dir, f"{scene_name}.glb")
common.export_glb(glb)
print(f"[build] exported {glb} ({os.path.getsize(glb) / 1024:.0f} KB)")

if render_path:
    cam, target, lens = views[0]
    common.setup_preview(cam, target, lens)
    root, ext = os.path.splitext(render_path)
    for i, (cam, target, _lens) in enumerate(views):
        path = f"{root}_{i}{ext}"
        common.render_preview(path, cam, target)
        print(f"[build] preview {path}")
