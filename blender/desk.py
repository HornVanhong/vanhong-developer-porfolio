"""
Web-development desk setup: 27" monitor on an aluminium stand, low-profile
keyboard, mouse, felt desk mat, ceramic mug and a small plant.

Units: metres. Desk surface at z = 0. The monitor display is "Screen_Web".
"""

import math
import random

from common import (
    cone,
    cylinder,
    group,
    join,
    material,
    rounded_box,
    screen_plane,
    sphere,
    torus,
)


def keyboard(prefix, origin, key_mat, base_mat, accent_mat=None, key_h=0.008, base=(0.44, 0.15, 0.012),
             tall=False, rows=5, cols=14):
    """Keyboard base + individual beveled keycaps (joined into one mesh per material)."""
    ox, oy, oz = origin
    parts = [
        rounded_box(f"{prefix}Base", base, corner=0.012, corner_axis="Z", corner_segments=8, bevel=0.003,
                    location=(ox, oy, oz + base[2] / 2), mat=base_mat)
    ]
    unit, gap = 0.0275, 0.003
    width = cols * unit
    start_x = ox - width / 2 + unit / 2
    start_y = oy + (rows - 1) * unit / 2
    keys, accents = [], []
    for r in range(rows):
        y = start_y - r * unit
        if r == rows - 1:  # bottom row: modifiers + long spacebar
            layout = [1.25, 1.25, 1.25, 6.0, 1.25, 1.25, 1.25, 1.5]
        else:
            layout = [1.0] * cols
            if r == 0:
                layout = [1.0] * (cols - 1) + [1.0]
            if r == 1:
                layout = [1.5] + [1.0] * (cols - 2)
            if r == 2:
                layout = [1.75] + [1.0] * (cols - 3) + [1.25]
            if r == 3:
                layout = [2.25] + [1.0] * (cols - 4) + [1.75]
        # normalise row to keyboard width
        scale = width / (sum(layout) * unit)
        x = ox - width / 2
        for i, w in enumerate(layout):
            kw = w * unit * scale
            cx = x + kw / 2
            h = key_h * (1.4 if tall else 1.0)
            k = rounded_box(f"{prefix}Key{r}_{i}", (kw - gap, unit - gap, h), corner=0.0035, corner_axis="Z",
                            corner_segments=4, bevel=0.0018, bevel_segments=2,
                            location=(cx, y, oz + base[2] + h / 2), mat=key_mat)
            is_accent = accent_mat and ((r == 0 and i == 0) or (r == 2 and i == len(layout) - 1)
                                        or (r == rows - 1 and w == 6.0))
            (accents if is_accent else keys).append(k)
            x += kw
    parts.append(join(keys, f"{prefix}Keycaps"))
    if accents:
        parts.append(join(accents, f"{prefix}AccentKeys"))
    _ = start_x, start_y
    return parts


def mouse(name, location, body_mat, wheel_mat):
    x, y, z = location
    body = sphere(f"{name}Body", 0.032, scale=(1.0, 1.75, 0.62), location=(x, y, z + 0.006), mat=body_mat)
    wheel = cylinder(f"{name}Wheel", 0.0065, 0.004, location=(x, y + 0.024, z + 0.024),
                     rotation=(0, math.radians(90), 0), mat=wheel_mat, verts=24)
    return [body, wheel]


def mug(location, ceramic, coffee):
    x, y, z = location
    body = cone("MugBody", 0.04, 0.043, 0.1, location=(x, y, z + 0.05), mat=ceramic, verts=64, bevel=0.004)
    liquid = cylinder("Coffee", 0.037, 0.004, location=(x, y, z + 0.093), mat=coffee, verts=48)
    handle = torus("MugHandle", 0.026, 0.0065, location=(x + 0.045, y, z + 0.052),
                   rotation=(math.radians(90), 0, 0), mat=ceramic)
    return [body, liquid, handle]


def plant(location, pot_mat, soil_mat, leaf_mat, seed=3):
    rng = random.Random(seed)
    x, y, z = location
    parts = [
        cone("PlantPot", 0.05, 0.062, 0.11, location=(x, y, z + 0.055), mat=pot_mat, verts=64, bevel=0.004),
        cylinder("Soil", 0.057, 0.006, location=(x, y, z + 0.104), mat=soil_mat, verts=48),
    ]
    leaves = []
    for i in range(13):
        a = i / 13 * math.tau + rng.uniform(-0.25, 0.25)
        tilt = rng.uniform(0.25, 0.95)  # lean away from the centre
        length = rng.uniform(0.07, 0.12)
        reach = length * 0.85
        # Broad face in the leaf's local Y-Z plane; tilt about Y leans it outward, then spin to angle `a`.
        leaf = sphere(f"Leaf{i}", length, scale=(0.07, 0.34, 1.0),
                      location=(x + math.cos(a) * (0.012 + math.sin(tilt) * reach),
                                y + math.sin(a) * (0.012 + math.sin(tilt) * reach),
                                z + 0.105 + math.cos(tilt) * reach),
                      rotation=(0, tilt, a), mat=leaf_mat, segments=24, rings=12)
        leaves.append(leaf)
    parts.append(join(leaves, "Leaves"))
    return parts


def build():
    aluminium = material("Aluminium", "#c9ccd3", metallic=1.0, roughness=0.32)
    space_gray = material("SpaceGray", "#5d6069", metallic=1.0, roughness=0.38)
    bezel = material("BezelGlass", "#050507", roughness=0.06, coat=1.0)
    keycap = material("Keycap", "#e8e9ed", roughness=0.45)
    desk_top = material("DeskWalnut", "#5a3a26", roughness=0.55, coat=0.25, coat_roughness=0.3)
    felt = material("Felt", "#2c3150", roughness=0.98, specular=0.1)
    mouse_shell = material("MouseShell", "#f2f3f6", roughness=0.25, coat=0.6)
    dark = material("DarkRubber", "#121317", roughness=0.7)
    ceramic = material("Ceramic", "#e9e4da", roughness=0.28, coat=0.7)
    coffee = material("CoffeeLiquid", "#2a160b", roughness=0.08, coat=1.0)
    terracotta = material("Terracotta", "#b86a4b", roughness=0.75)
    soil = material("Soil", "#2b1d14", roughness=1.0)
    leaf = material("Leaf", "#3f7d4e", roughness=0.45, coat=0.3)
    screen = material("Screen", "#000000", roughness=0.05)

    parts = []

    # ── Desk slab (floating "island")
    parts.append(rounded_box("Desk", (1.6, 0.8, 0.04), corner=0.03, corner_axis="Z", bevel=0.006,
                             bevel_segments=4, location=(0, 0.02, -0.02), mat=desk_top))
    parts.append(rounded_box("DeskMat", (0.9, 0.36, 0.004), corner=0.03, corner_axis="Z", bevel=0.0015,
                             location=(0.05, -0.17, 0.002), mat=felt))

    # ── Monitor: aluminium shell, black glass front, live screen
    mw, mh, md = 0.62, 0.36, 0.022
    my, mz = 0.17, 0.115 + 0.36 / 2 + 0.04
    parts.append(rounded_box("MonitorShell", (mw, md, mh), corner=0.012, corner_axis="Y", corner_segments=8,
                             bevel=0.004, location=(0, my, mz), mat=aluminium))
    parts.append(rounded_box("MonitorGlass", (mw - 0.006, 0.003, mh - 0.006), corner=0.01, corner_axis="Y",
                             corner_segments=8, location=(0, my - md / 2 - 0.001, mz), mat=bezel))
    parts.append(screen_plane("Screen_Web", mw - 0.03, mh - 0.03, location=(0, my - md / 2 - 0.0028, mz),
                              mat=screen))
    # Stand: angled neck + flat foot
    parts.append(rounded_box("StandNeck", (0.12, 0.02, 0.26), corner=0.008, corner_axis="Y", bevel=0.003,
                             location=(0, my + 0.05, 0.135), rotation=(math.radians(-12), 0, 0), mat=aluminium))
    parts.append(rounded_box("StandFoot", (0.2, 0.16, 0.008), corner=0.03, corner_axis="Z", bevel=0.003,
                             location=(0, my + 0.06, 0.004), mat=aluminium))

    # ── Keyboard + mouse on the mat
    parts += keyboard("KB", (-0.02, -0.17, 0.004), keycap, space_gray)
    parts += mouse("Mouse", (0.33, -0.17, 0.004), mouse_shell, dark)

    # ── Props
    parts += mug((-0.5, -0.12, 0.0), ceramic, coffee)
    parts += plant((0.55, 0.2, 0.0), terracotta, soil, leaf)

    group("WebDevSetup", parts)
    return [((-0.75, -1.55, 0.75), (0, 0.02, 0.18), 50), ((0.0, -1.3, 0.35), (0, 0.05, 0.22), 50)]
