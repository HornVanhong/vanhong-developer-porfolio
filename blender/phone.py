"""
Smartphone — generic flagship proportions (no brand marks).

Units: 1 unit ≈ 10 cm. Width 0.72, height 1.50, thickness 0.078.
Front faces -Y. The display is the plane "Screen_Phone".
"""

import math

from common import cylinder, group, material, rounded_box, screen_plane

W, H, T = 0.72, 1.50, 0.078
CORNER = 0.105


def build():
    titanium = material("Titanium", "#3c4458", metallic=1.0, roughness=0.28)
    titanium_bright = material("TitaniumPolished", "#a7adbb", metallic=1.0, roughness=0.12)
    back_glass = material("FrostedGlass", "#1f2738", roughness=0.42, coat=0.6, coat_roughness=0.25)
    camera_glass = material("CameraPlateau", "#1b2232", roughness=0.08, coat=1.0)
    front_glass = material("FrontGlass", "#040406", roughness=0.05, coat=1.0, coat_roughness=0.02)
    lens_glass = material("LensGlass", "#030409", roughness=0.02, coat=1.0, coat_roughness=0.0)
    lens_coating = material("LensCoating", "#283e78", metallic=0.6, roughness=0.15)
    black = material("BlackRubber", "#0b0c0f", roughness=0.6)
    flash = material("Flash", "#fff6e0", roughness=0.3, emission="#fff1d0", emission_strength=0.6)
    screen = material("Screen", "#000000", roughness=0.05, emission="#000000", emission_strength=0.0)

    parts = []

    # ── Body: titanium frame with rounded corners and softly rounded sides
    parts.append(
        rounded_box("Frame", (W, T, H), corner=CORNER, corner_axis="Y", corner_segments=14,
                    bevel=0.022, bevel_segments=5, mat=titanium)
    )
    # Back glass (frosted) and front cover glass, slightly inset from the frame.
    parts.append(
        rounded_box("BackGlass", (W - 0.022, 0.006, H - 0.022), corner=CORNER - 0.01, corner_axis="Y",
                    corner_segments=14, bevel=0.002, location=(0, T / 2 - 0.0015, 0), mat=back_glass)
    )
    parts.append(
        rounded_box("FrontGlass", (W - 0.018, 0.006, H - 0.018), corner=CORNER - 0.008, corner_axis="Y",
                    corner_segments=14, bevel=0.002, location=(0, -T / 2 + 0.0015, 0), mat=front_glass)
    )

    # ── Display (live texture in the browser) + dynamic island cut-out
    parts.append(screen_plane("Screen_Phone", W - 0.07, H - 0.07, location=(0, -T / 2 - 0.0022, 0), mat=screen))
    parts.append(
        rounded_box("Island", (0.135, 0.002, 0.04), corner=0.0195, corner_axis="Y", corner_segments=10,
                    location=(0, -T / 2 - 0.0032, H / 2 - 0.085), mat=front_glass)
    )

    # ── Side buttons (rounded, polished titanium)
    def button(name, x, z, length):
        return rounded_box(name, (0.012, 0.026, length), corner=0.006, corner_axis="X", corner_segments=6,
                           bevel=0.003, location=(x, 0, z), mat=titanium_bright)

    parts += [
        button("PowerButton", W / 2 + 0.004, 0.30, 0.17),
        button("VolumeUp", -W / 2 - 0.004, 0.36, 0.11),
        button("VolumeDown", -W / 2 - 0.004, 0.22, 0.11),
        button("ActionButton", -W / 2 - 0.004, 0.52, 0.055),
    ]

    # ── Bottom: USB-C port + speaker / mic holes
    parts.append(
        rounded_box("USBPort", (0.09, 0.028, 0.02), corner=0.012, corner_axis="Z", corner_segments=8,
                    location=(0, 0, -H / 2 + 0.006), mat=black)
    )
    for i, x in enumerate([-0.2, -0.17, -0.14, -0.11, 0.11, 0.14, 0.17, 0.2]):
        parts.append(
            cylinder(f"Grille{i}", 0.008, 0.02, location=(x, 0, -H / 2 + 0.006), mat=black, verts=16)
        )

    # ── Rear camera plateau with three lenses and a flash
    cx, cz, cy = 0.145, H / 2 - 0.205, T / 2 + 0.007
    parts.append(
        rounded_box("CameraBump", (0.36, 0.014, 0.36), corner=0.085, corner_axis="Y", corner_segments=12,
                    bevel=0.006, bevel_segments=4, location=(cx, cy, cz), mat=camera_glass)
    )
    rot = (math.radians(90), 0, 0)
    for i, (dx, dz) in enumerate([(-0.075, 0.075), (-0.075, -0.075), (0.075, 0.0)]):
        x, z = cx + dx, cz + dz
        parts.append(cylinder(f"LensRing{i}", 0.058, 0.03, location=(x, cy + 0.01, z), rotation=rot,
                              mat=titanium_bright, verts=64, bevel=0.004))
        parts.append(cylinder(f"Lens{i}", 0.046, 0.032, location=(x, cy + 0.012, z), rotation=rot,
                              mat=lens_glass, verts=64))
        parts.append(cylinder(f"LensCoat{i}", 0.02, 0.033, location=(x, cy + 0.0125, z), rotation=rot,
                              mat=lens_coating, verts=48))
    parts.append(cylinder("Flash", 0.02, 0.016, location=(cx + 0.085, cy + 0.006, cz + 0.105),
                          rotation=rot, mat=flash, verts=32))
    parts.append(cylinder("LiDAR", 0.016, 0.016, location=(cx + 0.085, cy + 0.006, cz - 0.105),
                          rotation=rot, mat=lens_glass, verts=32))

    group("Smartphone", parts)

    # Preview views: 3/4 front, 3/4 back.
    return [((-2.0, -4.4, 0.9), (0, 0, 0), 50), ((2.2, 4.2, 1.1), (0, 0, 0.1), 50)]
