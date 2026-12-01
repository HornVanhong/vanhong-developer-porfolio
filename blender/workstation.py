"""
Penetration-testing workstation: triple monitors on an arm, mechanical keyboard
with RGB underglow, gaming mouse, glass-panel PC tower with RGB fans, a router
with antennas, and an LED strip along the desk edge.

Units: metres. Desk surface at z = 0. Displays: Screen_Term, Screen_Code, Screen_Net.
"""

import math

from common import cylinder, group, join, material, rounded_box, screen_plane, sphere, torus
from desk import keyboard

ACCENT = "#6366f1"   # indigo (site primary)
ACCENT_2 = "#22d3ee"  # cyan


def monitor(name, screen_name, center, yaw, w, h, shell, glass, screen):
    """A thin-bezel monitor rotated by `yaw` around Z, facing -Y before rotation."""
    cx, cy, cz = center
    parts = [
        rounded_box(f"{name}Shell", (w, 0.03, h), corner=0.01, corner_axis="Y", corner_segments=6, bevel=0.003),
        rounded_box(f"{name}Glass", (w - 0.006, 0.003, h - 0.006), corner=0.008, corner_axis="Y",
                    corner_segments=6, location=(0, -0.0165, 0)),
        screen_plane(screen_name, w - 0.022, h - 0.022, location=(0, -0.0185, 0)),
        rounded_box(f"{name}Mount", (0.1, 0.03, 0.1), corner=0.01, corner_axis="Y", location=(0, 0.03, 0)),
    ]
    parts[0].data.materials.append(shell)
    parts[1].data.materials.append(glass)
    parts[2].data.materials.append(screen)
    parts[3].data.materials.append(shell)
    holder = group(f"{name}", parts)
    holder.location = (cx, cy, cz)
    holder.rotation_euler = (0, 0, yaw)
    return holder


def fan(name, location, frame_mat, ring_mat, blade_mat, size=0.12):
    x, y, z = location
    rot = (math.radians(90), 0, 0)
    parts = [
        rounded_box(f"{name}Frame", (size, 0.025, size), corner=0.012, corner_axis="Y", bevel=0.002,
                    location=(0, 0, 0), mat=frame_mat),
        torus(f"{name}Ring", size * 0.42, 0.005, rotation=rot, mat=ring_mat, location=(0, -0.013, 0)),
        cylinder(f"{name}Hub", size * 0.14, 0.03, rotation=rot, mat=blade_mat, verts=32),
    ]
    blades = []
    for i in range(7):
        a = i / 7 * math.tau
        r = size * 0.27
        blades.append(
            rounded_box(f"{name}Blade{i}", (size * 0.24, 0.004, size * 0.09), corner=0.008, corner_axis="Y",
                        location=(math.cos(a) * r, -0.004, math.sin(a) * r), rotation=(0.35, -a, 0),
                        mat=blade_mat)
        )
    parts.append(join(blades, f"{name}Blades"))
    holder = group(name, parts)
    holder.location = (x, y, z)
    return holder


def build():
    desk_mat = material("DeskCarbon", "#15161b", roughness=0.45, coat=0.4, coat_roughness=0.2)
    mat_felt = material("DeskMatDark", "#101118", roughness=0.95, specular=0.1)
    shell = material("MonitorShellDark", "#1c1d23", metallic=0.6, roughness=0.42)
    glass = material("BezelGlass", "#040405", roughness=0.05, coat=1.0)
    screen = material("Screen", "#000000", roughness=0.05)
    steel = material("BrushedSteel", "#8f939c", metallic=1.0, roughness=0.3)
    case_mat = material("CaseBlack", "#121318", metallic=0.4, roughness=0.5)
    tinted = material("TintedGlass", "#1a1c28", roughness=0.04, coat=1.0, alpha=0.35)
    keycap = material("KeycapDark", "#25272e", roughness=0.55)
    keycap_accent = material("KeycapAccent", ACCENT, roughness=0.45)
    kb_frame = material("KeyboardFrame", "#2c2f37", metallic=0.8, roughness=0.35)
    led_indigo = material("LedIndigo", ACCENT, emission=ACCENT, emission_strength=6.0)
    led_cyan = material("LedCyan", ACCENT_2, emission=ACCENT_2, emission_strength=6.0)
    led_green = material("LedGreen", "#34d399", emission="#34d399", emission_strength=5.0)
    gpu_mat = material("GPU", "#23252d", metallic=0.7, roughness=0.35)
    pcb = material("PCB", "#0d1a14", roughness=0.6)
    rubber = material("RubberBlack", "#0c0d10", roughness=0.75)

    parts = []

    # ── Desk + mat + front LED strip
    parts.append(rounded_box("Desk", (2.0, 0.85, 0.045), corner=0.02, corner_axis="Z", bevel=0.006,
                             bevel_segments=4, location=(0, 0.05, -0.0225), mat=desk_mat))
    parts.append(rounded_box("DeskMat", (1.1, 0.4, 0.004), corner=0.03, corner_axis="Z", bevel=0.0015,
                             location=(-0.05, -0.15, 0.002), mat=mat_felt))
    parts.append(rounded_box("DeskLED", (1.96, 0.006, 0.008), corner=0.003, corner_axis="Y",
                             location=(0, -0.374, -0.03), mat=led_indigo))

    # ── Monitor arm: clamp + pole + crossbar
    parts.append(cylinder("ArmPole", 0.018, 0.5, location=(-0.05, 0.36, 0.25), mat=steel, verts=32, bevel=0.002))
    parts.append(rounded_box("ArmClamp", (0.12, 0.1, 0.02), corner=0.015, corner_axis="Z", bevel=0.003,
                             location=(-0.05, 0.36, 0.01), mat=steel))
    parts.append(rounded_box("ArmBar", (1.24, 0.035, 0.035), corner=0.012, corner_axis="X", bevel=0.003,
                             location=(-0.05, 0.33, 0.42), mat=steel))

    # ── Three monitors (left terminal, centre code, right network map)
    w, h = 0.56, 0.32
    parts.append(monitor("MonitorCenter", "Screen_Code", (-0.05, 0.28, 0.42), 0.0, w, h, shell, glass, screen))
    parts.append(monitor("MonitorLeft", "Screen_Term", (-0.67, 0.17, 0.42), math.radians(28), w, h, shell, glass,
                         screen))
    parts.append(monitor("MonitorRight", "Screen_Net", (0.57, 0.17, 0.42), math.radians(-28), w, h, shell, glass,
                         screen))

    # ── Mechanical keyboard with RGB underglow
    kb = keyboard("MK", (-0.08, -0.16, 0.004), keycap, kb_frame, accent_mat=keycap_accent, key_h=0.011,
                  base=(0.45, 0.155, 0.02), tall=True)
    parts += kb
    parts.append(rounded_box("MKUnderglow", (0.43, 0.135, 0.004), corner=0.01, corner_axis="Z",
                             location=(-0.08, -0.16, 0.0225), mat=led_cyan))

    # ── Gaming mouse with LED strip
    parts.append(sphere("GMouseBody", 0.034, scale=(1.0, 1.85, 0.6), location=(0.3, -0.16, 0.01), mat=rubber))
    parts.append(rounded_box("GMouseLED", (0.004, 0.06, 0.004), corner=0.0015, corner_axis="Y",
                             location=(0.3, -0.175, 0.031), mat=led_indigo))

    # ── PC tower: open shell (top/bottom/back/right) + tinted glass front & left,
    #    so the RGB fans, GPU and motherboard are visible inside.
    tx, ty, tz = 0.86, 0.05, 0.25
    tw, td, th, wall = 0.22, 0.46, 0.5, 0.012
    parts += [
        rounded_box("CaseTop", (tw, td, wall), corner=0.01, corner_axis="Z", bevel=0.003,
                    location=(tx, ty, tz + th / 2 - wall / 2), mat=case_mat),
        rounded_box("CaseBottom", (tw, td, wall * 2), corner=0.01, corner_axis="Z", bevel=0.003,
                    location=(tx, ty, tz - th / 2 + wall), mat=case_mat),
        rounded_box("CaseBack", (tw, wall, th), bevel=0.003, location=(tx, ty + td / 2 - wall / 2, tz), mat=case_mat),
        rounded_box("CaseRight", (wall, td, th), bevel=0.003, location=(tx + tw / 2 - wall / 2, ty, tz), mat=case_mat),
        # Feet
        *[rounded_box(f"CaseFoot{i}", (0.04, 0.05, 0.012), corner=0.01, corner_axis="Z",
                      location=(tx + sx * 0.07, ty + sy * 0.17, tz - th / 2 - 0.006), mat=rubber)
          for i, (sx, sy) in enumerate([(-1, -1), (1, -1), (-1, 1), (1, 1)])],
    ]
    # Interior
    parts.append(rounded_box("Motherboard", (0.004, td - 0.06, th - 0.06),
                             location=(tx + tw / 2 - wall - 0.006, ty + 0.01, tz), mat=pcb))
    parts.append(rounded_box("CPUCooler", (0.06, 0.09, 0.09), corner=0.01, corner_axis="X", bevel=0.003,
                             location=(tx + 0.045, ty + 0.06, tz + 0.1), mat=gpu_mat))
    parts.append(torus("CPUCoolerRing", 0.03, 0.004, location=(tx + 0.014, ty + 0.06, tz + 0.1),
                       rotation=(0, math.radians(90), 0), mat=led_cyan))
    parts.append(rounded_box("GPUCard", (0.13, 0.3, 0.05), corner=0.008, corner_axis="Z", bevel=0.003,
                             location=(tx + 0.02, ty + 0.03, tz - 0.07), mat=gpu_mat))
    parts.append(rounded_box("GPULed", (0.004, 0.26, 0.006), location=(tx - 0.046, ty + 0.03, tz - 0.05),
                             mat=led_indigo))
    for i, zz in enumerate([0.15, 0.0, -0.15]):
        parts.append(fan(f"Fan{i}", (tx, ty - td / 2 + 0.03, tz + zz), case_mat,
                         led_cyan if i == 1 else led_indigo, gpu_mat))
    # Tinted glass panels
    parts.append(rounded_box("FrontGlass", (tw - 0.004, 0.004, th - 0.004), corner=0.008, corner_axis="Y",
                             location=(tx, ty - td / 2 + 0.002, tz), mat=tinted))
    parts.append(rounded_box("SideGlass", (0.004, td - 0.004, th - 0.004), corner=0.008, corner_axis="X",
                             location=(tx - tw / 2 + 0.002, ty, tz), mat=tinted))

    # ── Router / firewall appliance with antennas and status LEDs
    rx, ry = -0.84, -0.02
    parts.append(rounded_box("Router", (0.24, 0.15, 0.04), corner=0.02, corner_axis="Z", bevel=0.004,
                             location=(rx, ry, 0.02), mat=case_mat))
    for i, ax in enumerate([-0.09, -0.03, 0.03, 0.09]):
        parts.append(cylinder(f"Antenna{i}", 0.007, 0.18, location=(rx + ax, ry + 0.07, 0.12),
                              rotation=(math.radians(-8), math.radians((ax) * 120), 0), mat=rubber, verts=16,
                              bevel=0.002))
    leds = [cylinder(f"RouterLED{i}", 0.004, 0.004, location=(rx - 0.08 + i * 0.032, ry - 0.076, 0.022),
                     rotation=(math.radians(90), 0, 0), mat=led_green, verts=12) for i in range(6)]
    parts.append(join(leds, "RouterLEDs"))

    group("PentestWorkstation", parts)
    return [((-0.55, -1.75, 0.8), (0, 0.1, 0.25), 45), ((1.4, -1.3, 0.6), (0.4, 0.05, 0.25), 50)]
