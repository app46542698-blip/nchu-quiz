"""Generate crisp 2x-supersampled solution diagrams/plots (m1_q*_sol*.webp) for Midterm 1."""

from __future__ import annotations

import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ASSET_DIR = Path(__file__).resolve().parent.parent / "electronics-ch6" / "assets" / "electronics-ch6"
FONT_REG = r"C:\Windows\Fonts\msjh.ttc"
FONT_BOLD = r"C:\Windows\Fonts\msjhbd.ttc"
FONT_MATH = r"C:\Windows\Fonts\arial.ttf"
FONT_MATH_BOLD = r"C:\Windows\Fonts\arialbd.ttf"

BG = (255, 255, 255)
PANEL_BG = (249, 251, 250)
BORDER = (214, 224, 218)
AXIS = (90, 106, 98)
GRID = (232, 238, 234)
REF_GRAY = (176, 186, 180)
PRIMARY = (30, 107, 82)
PRIMARY_DARK = (20, 74, 56)
PRIMARY_SOFT = (230, 242, 237)
AMBER = (196, 106, 12)
CORNER_RED = (214, 54, 48)
BLUE = (28, 100, 180)
TEXT = (24, 35, 30)
MUTED = (90, 104, 97)

S = 2  # 2x supersampling for crisp anti-aliased lines and text


def fnt(size: int, bold: bool = False, zh: bool = False) -> ImageFont.FreeTypeFont:
    path = (FONT_BOLD if bold else FONT_REG) if zh else (FONT_MATH_BOLD if bold else FONT_MATH)
    return ImageFont.truetype(path, size * S)


def new_canvas(w: int, h: int):
    im = Image.new("RGB", (w * S, h * S), BG)
    return im, ImageDraw.Draw(im)


def save_webp(im: Image.Image, name: str, quality: int = 92) -> None:
    out_size = (im.width // S, im.height // S)
    im_small = im.resize(out_size, Image.Resampling.LANCZOS)
    im_small.save(ASSET_DIR / name, "WEBP", quality=quality)


def draw_dashed_line(draw: ImageDraw.ImageDraw, pts, fill, width=2, dash=10, gap=7):
    for i in range(len(pts) - 1):
        x0, y0 = pts[i]
        x1, y1 = pts[i + 1]
        dx, dy = x1 - x0, y1 - y0
        dist = math.hypot(dx, dy)
        if dist < 1e-6:
            continue
        ux, uy = dx / dist, dy / dist
        pos = 0.0
        while pos < dist:
            end = min(pos + dash, dist)
            draw.line(
                [(x0 + ux * pos, y0 + uy * pos), (x0 + ux * end, y0 + uy * end)],
                fill=fill,
                width=width,
            )
            pos += dash + gap


def draw_arrow(draw: ImageDraw.ImageDraw, x0, y0, x1, y1, fill, width=3, head=10):
    draw.line([(x0, y0), (x1, y1)], fill=fill, width=width)
    ang = math.atan2(y1 - y0, x1 - x0)
    a1 = ang + math.pi * 0.82
    a2 = ang - math.pi * 0.82
    draw.polygon(
        [
            (x1, y1),
            (x1 + head * math.cos(a1), y1 + head * math.sin(a1)),
            (x1 + head * math.cos(a2), y1 + head * math.sin(a2)),
        ],
        fill=fill,
    )


def draw_text_pill(draw: ImageDraw.ImageDraw, x, y, txt, font, fg, bg, border=None, pad_x=10, pad_y=4):
    bb = draw.textbbox((0, 0), txt, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    box = [x, y, x + tw + 2 * pad_x, y + th + 2 * pad_y + 4]
    draw.rounded_rectangle(box, radius=8 * S, fill=bg, outline=border, width=S if border else 0)
    draw.text((x + pad_x, y + pad_y - S), txt, font=font, fill=fg)


def q1_waveform_fn(key: str, vin: np.ndarray) -> np.ndarray:
    if key == "a":
        return np.minimum(vin, 2.7)
    if key == "b":
        return np.minimum(vin, -1.3)
    if key == "c":
        return np.maximum(vin, 1.3)
    if key == "d":
        return np.maximum(vin, -2.7)
    if key == "e":
        return np.where(vin <= 1.3, vin + 0.7, 2.0)
    if key == "f":
        return np.where(vin <= -2.7, vin + 0.7, -2.0)
    if key == "g":
        return np.where(vin >= 2.7, vin - 0.7, 2.0)
    if key == "h":
        return np.where(vin >= -1.3, vin - 0.7, -2.0)
    if key == "i":
        return np.where(vin <= 1.3, vin - 1.3, 0.0)
    if key == "j":
        return np.where(vin <= -2.7, vin + 2.7, 0.0)
    if key == "k":
        return np.where(vin >= 2.7, vin - 2.7, 0.0)
    if key == "l":
        return np.where(vin >= -1.3, vin + 1.3, 0.0)
    raise ValueError(key)


Q1_META = {
    "a": ("(a) 並聯正截波", "ON (vI >= 2.7V): 2.7V | 範圍 [-5, 2.7] V", [2.7, -5.0]),
    "b": ("(b) 並聯正偏壓截波", "ON (vI >= -1.3V): -1.3V | 範圍 [-5, -1.3] V", [-1.3, -5.0]),
    "c": ("(c) 並聯負截波", "ON (vI <= 1.3V): 1.3V | 範圍 [1.3, 5] V", [5.0, 1.3]),
    "d": ("(d) 並聯負偏壓截波", "ON (vI <= -2.7V): -2.7V | 範圍 [-2.7, 5] V", [5.0, -2.7]),
    "e": ("(e) 串聯負波通過", "ON (vI <= 1.3V): vI+0.7 | 範圍 [-4.3, 2] V", [2.0, -4.3]),
    "f": ("(f) 串聯負波通+負偏", "ON (vI <= -2.7V): vI+0.7 | 範圍 [-4.3, -2] V", [-2.0, -4.3]),
    "g": ("(g) 串聯正波通+正偏", "ON (vI >= 2.7V): vI-0.7 | 範圍 [2, 4.3] V", [4.3, 2.0]),
    "h": ("(h) 串聯正波通+負偏", "ON (vI >= -1.3V): vI-0.7 | 範圍 [-2, 4.3] V", [4.3, -2.0]),
    "i": ("(i) 串電池-左極-2V", "ON (vI <= 1.3V): vI-1.3 | 範圍 [-6.3, 0] V", [0.0, -6.3]),
    "j": ("(j) 串電池-右極+2V", "ON (vI <= -2.7V): vI+2.7 | 範圍 [-2.3, 0] V", [0.0, -2.3]),
    "k": ("(k) 串電池-左極-2V", "ON (vI >= 2.7V): vI-2.7 | 範圍 [0, 2.3] V", [2.3, 0.0]),
    "l": ("(l) 串電池-右極+2V", "ON (vI >= -1.3V): vI+1.3 | 範圍 [0, 6.3] V", [6.3, 0.0]),
}


def render_q1_sheet(keys: list[str], filename: str, title_suffix: str) -> None:
    w, h = 1160, 1140
    im, draw = new_canvas(w, h)
    # Title banner
    draw.text((28 * S, 18 * S), f"Question 1 (24%) {title_suffix}｜vout(t) 輸出波形總覽（VD = 0.7 V，vI = ±5 V）", font=fnt(18, True, True), fill=TEXT)
    draw_text_pill(draw, 28 * S, 52 * S, "實線綠：vout(t) 輸出波形", fnt(12, True, True), PRIMARY_DARK, PRIMARY_SOFT, PRIMARY)
    draw_text_pill(draw, 240 * S, 52 * S, "虛線灰：vI(t) = 5 sin(ωt) 輸入參考", fnt(12, True, True), MUTED, PANEL_BG, BORDER)

    cols, rows = 2, 3
    pad_x, top_y = 26 * S, 96 * S
    gap_x, gap_y = 20 * S, 18 * S
    cw = (w * S - 2 * pad_x - gap_x) // cols
    ch = (h * S - top_y - 24 * S - 2 * gap_y) // rows

    t = np.linspace(0, 2 * math.pi, 420)
    vin = 5.0 * np.sin(t)

    for idx, k in enumerate(keys):
        r, c = divmod(idx, cols)
        x0 = pad_x + c * (cw + gap_x)
        y0 = top_y + r * (ch + gap_y)
        draw.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], radius=12 * S, fill=PANEL_BG, outline=BORDER, width=2)

        sub_title, cond_txt, key_vs = Q1_META[k]
        draw.text((x0 + 16 * S, y0 + 12 * S), sub_title, font=fnt(15, True, True), fill=TEXT)
        draw.text((x0 + 16 * S, y0 + 38 * S), cond_txt, font=fnt(12, False, True), fill=PRIMARY_DARK)

        # Plot box
        px0, py0 = x0 + 62 * S, y0 + 70 * S
        px1, py1 = x0 + cw - 24 * S, y0 + ch - 26 * S
        pw, ph = px1 - px0, py1 - py0
        ymin, ymax = -7.0, 7.0

        def map_x(val_t):
            return px0 + (val_t / (2 * math.pi)) * pw

        def map_y(val_v):
            return py1 - ((val_v - ymin) / (ymax - ymin)) * ph

        # Plot background
        draw.rectangle([px0, py0, px1, py1], fill=BG, outline=BORDER, width=1)
        # Key horizontal guides
        for gv in (-5.0, 0.0, 5.0):
            gy = map_y(gv)
            draw.line([(px0, gy), (px1, gy)], fill=AXIS if gv == 0 else GRID, width=2 if gv == 0 else 1)
            if gv != 0:
                draw.text((px0 - 38 * S, gy - 9 * S), f"{int(gv):+d}V", font=fnt(10, False, False), fill=MUTED)
        draw.text((px0 - 24 * S, map_y(0.0) - 9 * S), "0", font=fnt(10, False, False), fill=AXIS)

        # Vertical half-period lines (pi, 2pi)
        for gt, glabel in [(math.pi, "T/2"), (2 * math.pi, "T")]:
            gx = map_x(gt)
            draw.line([(gx, py0), (gx, py1)], fill=GRID, width=1)
            draw.text((gx - 12 * S, py1 + 4 * S), glabel, font=fnt(10, False, False), fill=MUTED)

        # Highlight key output clamp/peak levels
        vout = q1_waveform_fn(k, vin)
        for kv in key_vs:
            if abs(kv) > 0.05:
                ky = map_y(kv)
                draw_dashed_line(draw, [(px0, ky), (px1, ky)], AMBER, width=2, dash=8, gap=6)
                lbl = f"{kv:+.1f}V".replace(".0V", "V")
                draw.text((px1 - 46 * S, ky - (16 * S if kv >= 0 else -3 * S)), lbl, font=fnt(11, True, False), fill=AMBER)

        # Reference sine v_I(t) dashed
        ref_pts = [(map_x(tv), map_y(vv)) for tv, vv in zip(t, vin)]
        draw_dashed_line(draw, ref_pts, REF_GRAY, width=3, dash=9, gap=6)

        # Output v_out(t) solid thick
        out_pts = [(map_x(tv), map_y(vv)) for tv, vv in zip(t, vout)]
        draw.line(out_pts, fill=PRIMARY, width=5)

    save_webp(im, filename)


def render_q2_diagram() -> None:
    w, h = 1120, 740
    im, draw = new_canvas(w, h)
    draw.text((28 * S, 18 * S), "Question 2｜開路 PN 接面平衡特性（空間電荷 ρ(x)、電場 E(x)、電位 V(x)）", font=fnt(17, True, True), fill=TEXT)

    # Three stacked panels: rho(x), E(x), V(x)
    px0, px1 = 150 * S, 1020 * S
    x_xp = 440 * S
    x_0 = 560 * S
    x_xn = 820 * S

    # --- 1. rho(x) ---
    y_top, y_bot = 85 * S, 245 * S
    ym = 165 * S
    draw.rounded_rectangle([30 * S, 68 * S, (w - 30) * S, 265 * S], radius=10 * S, fill=PANEL_BG, outline=BORDER, width=2)
    draw.text((48 * S, 82 * S), "1. 空間電荷密度\n   ρ(x)", font=fnt(13, True, True), fill=TEXT)
    draw_arrow(draw, px0, ym, px1, ym, AXIS, 3, 10)
    draw_arrow(draw, x_0, y_bot, x_0, y_top, AXIS, 3, 10)
    # p-side negative (-q N_A) larger height, narrower xp; n-side positive (+q N_D) shorter, wider xn
    yp = ym + 56 * S
    yn = ym - 28 * S
    draw.rectangle([x_xp, ym, x_0, yp], fill=(254, 226, 226), outline=CORNER_RED, width=4)
    draw.rectangle([x_0, yn, x_xn, ym], fill=PRIMARY_SOFT, outline=PRIMARY, width=4)
    draw.text((x_xp - 18 * S, ym - 24 * S), "-xp", font=fnt(12, True, False), fill=TEXT)
    draw.text((x_xn - 10 * S, ym + 8 * S), "xn", font=fnt(12, True, False), fill=TEXT)
    draw.text((x_0 + 8 * S, ym + 6 * S), "0", font=fnt(12, True, False), fill=AXIS)
    draw.text((x_xp + 14 * S, yp + 6 * S), "-qNA  (|Q-| = qA xp NA)", font=fnt(11, True, False), fill=CORNER_RED)
    draw.text((x_0 + 28 * S, yn - 24 * S), "+qND  (|Q+| = qA xn ND = |Q-|)", font=fnt(11, True, False), fill=PRIMARY_DARK)

    # --- 2. E(x) ---
    y_top2, y_bot2 = 305 * S, 465 * S
    ym2 = 325 * S
    epk = 445 * S
    draw.rounded_rectangle([30 * S, 282 * S, (w - 30) * S, 480 * S], radius=10 * S, fill=PANEL_BG, outline=BORDER, width=2)
    draw.text((48 * S, 296 * S), "2. 內建電場\n   E(x)", font=fnt(13, True, True), fill=TEXT)
    draw_arrow(draw, px0, ym2, px1, ym2, AXIS, 3, 10)
    draw_arrow(draw, x_0, y_bot2, x_0, y_top2 - 15 * S, AXIS, 3, 10)
    draw.polygon([(x_xp, ym2), (x_0, epk), (x_xn, ym2)], fill=(239, 246, 255), outline=BLUE, width=4)
    draw.line([(x_xp, ym2), (x_0, epk), (x_xn, ym2)], fill=BLUE, width=5)
    draw_dashed_line(draw, [(x_xp, y_top), (x_xp, 650 * S)], GRID, 2, 8, 6)
    draw_dashed_line(draw, [(x_xn, y_top), (x_xn, 650 * S)], GRID, 2, 8, 6)
    draw.text((x_0 + 14 * S, epk - 14 * S), "-Emax (peak at x=0)", font=fnt(12, True, False), fill=BLUE)
    draw.text((x_xn + 20 * S, ym2 + 12 * S), "W = xp + xn (Total depletion width)", font=fnt(12, True, False), fill=TEXT)

    # --- 3. V(x) ---
    y_top3, y_bot3 = 525 * S, 675 * S
    y_vp = 640 * S
    y_vn = 540 * S
    draw.rounded_rectangle([30 * S, 496 * S, (w - 30) * S, 705 * S], radius=10 * S, fill=PANEL_BG, outline=BORDER, width=2)
    draw.text((48 * S, 510 * S), "3. 接面電位\n   V(x)", font=fnt(13, True, True), fill=TEXT)
    draw_arrow(draw, px0, y_vp, px1, y_vp, AXIS, 3, 10)
    draw_arrow(draw, x_0, y_bot3, x_0, y_top3 - 10 * S, AXIS, 3, 10)
    # Smooth S-curve from (x_xp, y_vp) through x_0 to (x_xn, y_vn)
    xs = np.linspace(px0, px1, 300)
    pts_v = []
    # junction voltage fraction at x=0: Vp/V0 = xp / W = (560-440)/(820-440) = 120/380
    v_junc_ratio = (x_0 - x_xp) / (x_xn - x_xp)
    for xv in xs:
        if xv <= x_xp:
            val = 0.0
        elif xv <= x_0:
            u = (xv - x_xp) / (x_0 - x_xp)
            val = v_junc_ratio * (u ** 2)
        elif xv <= x_xn:
            u = (x_xn - xv) / (x_xn - x_0)
            val = 1.0 - (1.0 - v_junc_ratio) * (u ** 2)
        else:
            val = 1.0
        pts_v.append((xv, y_vp - val * (y_vp - y_vn)))
    draw.line(pts_v, fill=PRIMARY, width=5)
    draw_dashed_line(draw, [(px0, y_vn), (x_xn, y_vn)], AMBER, 2, 8, 6)
    draw.text((x_0 + 12 * S, y_vn - 22 * S), "V0 = VT ln(NA ND / ni^2)", font=fnt(13, True, False), fill=AMBER)
    draw.text((x_xp - 55 * S, y_vp + 8 * S), "0 (p-side ref)", font=fnt(11, False, False), fill=MUTED)

    save_webp(im, "m1_q2_sol.webp")


def render_q3_diagram() -> None:
    w, h = 1040, 560
    im, draw = new_canvas(w, h)
    draw.text((28 * S, 18 * S), "Question 3｜Zener 並聯穩壓器解析總覽（理想模型 vs 含 Rz = 10 Ω 線性模型）", font=fnt(17, True, True), fill=TEXT)

    boxes = [
        (
            "(a) 理想穩壓操作（VZ = 5 V, RL = 1 kΩ）",
            PRIMARY_SOFT,
            PRIMARY,
            [
                "1. Zener 崩潰導通固定輸出：Vout = VZ = 5.00 V",
                "2. 電源總電流：IS = (30 - 5) / 1 kΩ = 25.00 mA",
                "3. 負載電流：IL = 5 / 1 kΩ = 5.000 mA",
                "4. Zener 電流：IZ = IS - IL = 25 - 5 = 20.00 mA",
            ],
        ),
        (
            "(b) 維持穩壓之臨界負載電阻 RL,min",
            (254, 246, 231),
            AMBER,
            [
                "• 臨界條件：IZ -> 0，且仍維持 Vout = VZ = 5 V",
                "• 分壓極限式：30 × RL,crit / (1 kΩ + RL,crit) = 5 V",
                "• 或電流全給負載：IL,max = IS = 25 mA",
                "• 解得臨界電阻：RL,crit = 5 V / 25 mA = 200.0 Ω （需 RL >= 200 Ω）",
            ],
        ),
        (
            "(c) 考量內阻 Rz = 10 Ω 時之輸出電壓 Vout",
            (239, 246, 255),
            BLUE,
            [
                "• 線性模型：Vout = VZ0 + IZ · Rz = 5 + 10·IZ  (題意 VZ0 = 5 V)",
                "• 節點 KCL：IZ = IS - IL = (30 - Vout)/1000 - Vout/1000 = (30 - 2 Vout)/1000",
                "• 代入化簡：Vout = 5 + 10(30 - 2 Vout)/1000  =>  1.02 Vout = 5.30 V",
                "• 精確解：Vout = 5.196 V （IZ = 19.61 mA > 0，若用近似 IZ ~= 20 mA 則為 5.20 V）",
            ],
        ),
    ]

    y = 72 * S
    for title, bg, bd, lines in boxes:
        draw.rounded_rectangle([28 * S, y, (w - 28) * S, y + 148 * S], radius=12 * S, fill=PANEL_BG, outline=BORDER, width=2)
        draw.rounded_rectangle([40 * S, y + 12 * S, 460 * S, y + 40 * S], radius=8 * S, fill=bg, outline=bd, width=2)
        draw.text((52 * S, y + 16 * S), title, font=fnt(13, True, True), fill=TEXT)
        ly = y + 48 * S
        for line in lines:
            draw.text((48 * S, ly), line, font=fnt(12, False, True), fill=TEXT)
            ly += 24 * S
        y += 162 * S

    save_webp(im, "m1_q3_sol.webp")


Q4_PLOTS = {
    "a": {
        "title": "(a) R1 // (D1+D2 同向向下)",
        "segs": [(-3.0, -3.0, 1.6, 1.6), (1.6, 1.6, 1.6, 3.2)],
        "corners": [(1.6, 1.6, "(1.6V, 1.6V/R1)")],
        "labels": [(-0.8, -1.6, "Slope = 1/R1"), (1.72, 2.35, "Vertical (D1,D2 ON)")],
    },
    "b": {
        "title": "(b) (R1+D1下) // D2下",
        "segs": [(-2.6, 0.0, 0.8, 0.0), (0.8, 0.0, 0.8, 3.0)],
        "corners": [(0.8, 0.0, "(0.8V, 0)")],
        "labels": [(-1.3, 0.35, "Iin = 0 (Slope = 0)"), (0.95, 1.7, "Vout = 0.8V (D2 ON)")],
    },
    "c": {
        "title": "(c) (R1+D1上) // D2下",
        "segs": [(-2.6, -1.8, -0.8, 0.0), (-0.8, 0.0, 0.8, 0.0), (0.8, 0.0, 0.8, 3.0)],
        "corners": [(-0.8, 0.0, "(-0.8V, 0)"), (0.8, 0.0, "(0.8V, 0)")],
        "labels": [(-2.55, -0.8, "Slope = 1/R1"), (-0.4, 0.35, "Slope = 0"), (0.95, 1.6, "Vertical (D2 ON)")],
    },
    "d": {
        "title": "(d) (R1+D1上) // D2上",
        "segs": [(-0.8, -3.0, -0.8, 0.0), (-0.8, 0.0, 2.6, 0.0)],
        "corners": [(-0.8, 0.0, "(-0.8V, 0)")],
        "labels": [(0.4, 0.35, "Iin = 0 (Slope = 0)"), (-0.65, -2.0, "Vout = -0.8V (D2 ON)")],
    },
    "e": {
        "title": "(e) (R1+D1下) // D2上",
        "segs": [(-0.8, -3.0, -0.8, 0.0), (-0.8, 0.0, 0.8, 0.0), (0.8, 0.0, 2.6, 1.8)],
        "corners": [(-0.8, 0.0, "(-0.8V, 0)"), (0.8, 0.0, "(0.8V, 0)")],
        "labels": [(-0.65, -2.0, "Vertical (D2 ON)"), (-0.4, 0.35, "Slope = 0"), (1.2, 1.35, "Slope = 1/R1")],
    },
    "f": {
        "title": "(f) D2下並源 + D1上串R1",
        "segs": [(-2.6, -2.6, 0.0, 0.0), (0.0, 0.0, 0.0, 3.0)],
        "corners": [(0.0, 0.0, "(0, 0)")],
        "labels": [(-2.45, -1.2, "Slope = 1/R1"), (0.2, 1.7, "Vout = 0 (D2 ON)")],
    },
    "g": {
        "title": "(g) D2上並源 + D1上串R1",
        "segs": [(0.0, -3.0, 0.0, 0.0)],
        "corners": [(0.0, 0.0, "(0, 0) end")],
        "labels": [(0.2, -1.7, "Vertical (D2 ON, Iin <= 0)"), (0.2, 1.1, "Iin > 0: no finite V")],
    },
    "h": {
        "title": "(h) D2上並源 + D1下串R1",
        "segs": [(0.0, -3.0, 0.0, 0.0), (0.0, 0.0, 2.6, 2.6)],
        "corners": [(0.0, 0.0, "(0, 0)")],
        "labels": [(0.2, -1.7, "Vout = 0 (D2 ON)"), (0.85, 1.8, "Slope = 1/R1")],
    },
}


def render_q4_sheet(keys: list[str], filename: str, title_suffix: str) -> None:
    w, h = 1160, 880
    im, draw = new_canvas(w, h)
    draw.text((28 * S, 18 * S), f"Question 4 (16%) {title_suffix}｜Iin (y軸) vs Vout (x軸) 轉移特性曲線（VD = 0.8 V）", font=fnt(17, True, True), fill=TEXT)
    draw_text_pill(draw, 28 * S, 50 * S, "注意座標軸：橫軸 X = Vout，縱軸 Y = Iin（斜率 = dIin / dVout）", fnt(12, True, True), PRIMARY_DARK, PRIMARY_SOFT, PRIMARY)
    draw_text_pill(draw, 540 * S, 50 * S, "紅點：轉折點 Corner Point(s)", fnt(12, True, True), CORNER_RED, (254, 238, 238), CORNER_RED)

    cols, rows = 2, 2
    pad_x, top_y = 26 * S, 92 * S
    gap_x, gap_y = 20 * S, 18 * S
    cw = (w * S - 2 * pad_x - gap_x) // cols
    ch = (h * S - top_y - 22 * S - gap_y) // rows

    xmin, xmax = -3.0, 3.0
    ymin, ymax = -3.4, 3.4

    for idx, k in enumerate(keys):
        r, c = divmod(idx, cols)
        x0 = pad_x + c * (cw + gap_x)
        y0 = top_y + r * (ch + gap_y)
        draw.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], radius=12 * S, fill=PANEL_BG, outline=BORDER, width=2)

        meta = Q4_PLOTS[k]
        draw.text((x0 + 16 * S, y0 + 10 * S), meta["title"], font=fnt(14, True, True), fill=TEXT)

        px0, py0 = x0 + 54 * S, y0 + 42 * S
        px1, py1 = x0 + cw - 24 * S, y0 + ch - 26 * S
        pw, ph = px1 - px0, py1 - py0

        def mx(vx):
            return px0 + ((vx - xmin) / (xmax - xmin)) * pw

        def my(vy):
            return py1 - ((vy - ymin) / (ymax - ymin)) * ph

        draw.rectangle([px0, py0, px1, py1], fill=BG, outline=BORDER, width=1)
        # Grid at 0.8 and 1.6 V
        for xv in (-1.6, -0.8, 0.8, 1.6):
            draw.line([(mx(xv), py0), (mx(xv), py1)], fill=GRID, width=1)
        # Axes
        draw_arrow(draw, px0, my(0), px1, my(0), AXIS, 2, 8)
        draw_arrow(draw, mx(0), py1, mx(0), py0, AXIS, 2, 8)
        draw.text((px1 - 44 * S, my(0) + 6 * S), "Vout", font=fnt(11, True, False), fill=AXIS)
        draw.text((mx(0) + 8 * S, py0 + 2 * S), "Iin", font=fnt(11, True, False), fill=AXIS)

        # Curve segments
        for sx0, sy0, sx1, sy1 in meta["segs"]:
            draw.line([(mx(sx0), my(sy0)), (mx(sx1), my(sy1))], fill=PRIMARY, width=6)

        # Corner points
        for cx, cy, clbl in meta["corners"]:
            px, py = mx(cx), my(cy)
            rr = 7 * S
            draw.ellipse([px - rr, py - rr, px + rr, py + rr], fill=CORNER_RED, outline=BG, width=2)
            off_y = 12 * S if cy <= 0 else -24 * S
            off_x = -112 * S if cx > 1.2 else 10 * S
            draw.text((px + off_x, py + off_y), clbl, font=fnt(11, True, False), fill=CORNER_RED)

        # Slope / region labels
        for lx, ly, ltxt in meta["labels"]:
            draw.text((mx(lx), my(ly)), ltxt, font=fnt(11, True, False), fill=PRIMARY_DARK)

    save_webp(im, filename)


def render_q5_diagram() -> None:
    w, h = 1040, 560
    im, draw = new_canvas(w, h)
    draw.text((28 * S, 18 * S), "Question 5｜雙 Zener 串接穩壓器：節點電壓、各支路電流與元件消耗功率", font=fnt(17, True, True), fill=TEXT)

    # Top card: Node voltages & Currents
    draw.rounded_rectangle([28 * S, 64 * S, (w - 28) * S, 275 * S], radius=12 * S, fill=PANEL_BG, outline=BORDER, width=2)
    draw_text_pill(draw, 44 * S, 78 * S, "1. 節點電壓與支路電流（雙 Zener 皆進入崩潰穩壓區）", fnt(13, True, True), PRIMARY_DARK, PRIMARY_SOFT, PRIMARY)
    lines1 = [
        "• 假設 D1 (VZ1 = 7 V) 與 D2 (VZ2 = 5 V) 皆反向崩潰導通（Rz1 = Rz2 = 0 Ω）：",
        "   - 中間節點 Vmid = VZ2 = 5.00 V",
        "   - 頂端輸出節點 Vout = VZ1 + VZ2 = 7 + 5 = 12.00 V（+ 在最上端、- 在最下端參考地）",
        "• 各支路電流：i1 = (15 - 12)/10 kΩ = 0.30 mA  |  i2 = 7/100 kΩ = 0.07 mA  |  i3 = 5/100 kΩ = 0.05 mA",
        "• Zener 逆向電流檢驗：IZ1 = i1 - i2 = 0.23 mA > 0  |  IZ2 = IZ1 + i2 - i3 = i1 - i3 = 0.25 mA > 0（假設成立！）",
    ]
    yy = 118 * S
    for ln in lines1:
        draw.text((46 * S, yy), ln, font=fnt(12, False, True), fill=TEXT)
        yy += 28 * S

    # Bottom card: Power table + Conservation check
    draw.rounded_rectangle([28 * S, 294 * S, (w - 28) * S, 526 * S], radius=12 * S, fill=PANEL_BG, outline=BORDER, width=2)
    draw_text_pill(draw, 44 * S, 308 * S, "2. 五個元件消耗功率計算（總電源輸出 Ps = 15 V × 0.30 mA = 4.50 mW）", fnt(13, True, True), AMBER, (254, 246, 231), AMBER)

    cards = [
        ("PZ1 (D1)", "7 V × 0.23 mA", "1.61 mW"),
        ("PZ2 (D2)", "5 V × 0.25 mA", "1.25 mW"),
        ("PR1 (10 kΩ)", "3 V × 0.30 mA", "0.90 mW"),
        ("PR2 (100 kΩ)", "7 V × 0.07 mA", "0.49 mW"),
        ("PR3 (100 kΩ)", "5 V × 0.05 mA", "0.25 mW"),
    ]
    cx = 44 * S
    cw = 182 * S
    for name, expr, val in cards:
        draw.rounded_rectangle([cx, 354 * S, cx + cw, 470 * S], radius=10 * S, fill=BG, outline=BORDER, width=2)
        draw.text((cx + 14 * S, 366 * S), name, font=fnt(13, True, True), fill=PRIMARY_DARK)
        draw.text((cx + 14 * S, 396 * S), expr, font=fnt(11, False, False), fill=MUTED)
        draw.text((cx + 14 * S, 428 * S), val, font=fnt(16, True, False), fill=TEXT)
        cx += cw + 11 * S

    draw.text((46 * S, 488 * S), "能量守恆驗算：1.61 + 1.25 + 0.90 + 0.49 + 0.25 = 4.50 mW = Vs × i1", font=fnt(13, True, True), fill=PRIMARY_DARK)
    save_webp(im, "m1_q5_sol.webp")


def render_q6_diagram() -> None:
    w, h = 1040, 560
    im, draw = new_canvas(w, h)
    draw.text((28 * S, 18 * S), "Question 6｜6 Vpp 零平均三角波經半波整流後之輸出波形與平均值積分", font=fnt(17, True, True), fill=TEXT)
    draw_text_pill(draw, 28 * S, 50 * S, "vs(t) in [-3 V, +3 V]（總峰對峰值 6 V）", fnt(12, True, True), MUTED, PANEL_BG, BORDER)
    draw_text_pill(draw, 330 * S, 50 * S, "vout(t) = max(vs - 0.7 V, 0)（峰值 2.3 V）", fnt(12, True, True), PRIMARY_DARK, PRIMARY_SOFT, PRIMARY)

    px0, py0, px1, py1 = 90 * S, 96 * S, 990 * S, 435 * S
    ymin, ymax = -3.8, 3.8
    pw, ph = px1 - px0, py1 - py0

    def mx(u):  # u in [0, 2] periods
        return px0 + (u / 2.0) * pw

    def my(v):
        return py1 - ((v - ymin) / (ymax - ymin)) * ph

    draw.rounded_rectangle([px0, py0, px1, py1], radius=8 * S, fill=PANEL_BG, outline=BORDER, width=2)
    for gv in (-3.0, 0.0, 0.7, 2.3, 3.0):
        gy = my(gv)
        col = AXIS if gv == 0 else (AMBER if gv in (0.7, 2.3) else GRID)
        if gv in (0.7, 2.3):
            draw_dashed_line(draw, [(px0, gy), (px1, gy)], AMBER, 2, 8, 6)
            draw.text((px0 - 52 * S, gy - 9 * S), f"+{gv:.1f}V", font=fnt(11, True, False), fill=AMBER)
        else:
            draw.line([(px0, gy), (px1, gy)], fill=col, width=2 if gv == 0 else 1)
            draw.text((px0 - 48 * S, gy - 9 * S), f"{gv:+.0f}V" if gv != 0 else " 0V", font=fnt(11, False, False), fill=AXIS)

    u = np.linspace(0.0, 2.0, 800)
    # Triangular wave from -3 to +3 centered cleanly: let each period start at 0 rising -> peak 3 at 0.25 -> -3 at 0.75 -> 0 at 1.0
    vs = 12.0 * np.abs(((u + 0.25) % 1.0) - 0.5) - 3.0
    vo = np.maximum(vs - 0.7, 0.0)

    # Shade conducted triangles under vo
    y_zero = my(0.0)
    for ui, voi in zip(u, vo):
        if voi > 0.01:
            draw.line([(mx(ui), y_zero), (mx(ui), my(voi))], fill=(208, 236, 224), width=2)

    # Dashed input triangle
    draw_dashed_line(draw, [(mx(ui), my(vsi)) for ui, vsi in zip(u, vs)], REF_GRAY, 3, 10, 6)
    # Solid output rectified triangles
    draw.line([(mx(ui), my(voi)) for ui, voi in zip(u, vo)], fill=PRIMARY, width=6)

    # Average line
    v_avg = 529.0 / 1200.0
    draw_dashed_line(draw, [(px0, my(v_avg)), (px1, my(v_avg))], CORNER_RED, 3, 12, 6)
    draw.text((px0 + 20 * S, my(v_avg) - 24 * S), "Vout,avg = 529/1200 = 0.4408 V", font=fnt(12, True, False), fill=CORNER_RED)

    # Summary strip at bottom
    draw.rounded_rectangle([28 * S, 456 * S, (w - 28) * S, 534 * S], radius=10 * S, fill=PRIMARY_SOFT, outline=PRIMARY, width=2)
    draw.text((46 * S, 468 * S), "幾何面積秒殺法（每個導通三角形相似比為 (3 - 0.7) / 6 = 2.3 / 6）：", font=fnt(13, True, True), fill=PRIMARY_DARK)
    draw.text((46 * S, 496 * S), "• 導通時間佔比 = 2.3 / 6，峰值 = 2.3 V  =>  Vout,avg = (1/2 × 底 × 高) / T = (1/2) × (2.3 / 6) × 2.3 = 529 / 1200 = 0.4408 V", font=fnt(12, False, True), fill=TEXT)
    save_webp(im, "m1_q6_sol.webp")


def render_q7_diagram() -> None:
    w, h = 1040, 500
    im, draw = new_canvas(w, h)
    draw.text((28 * S, 18 * S), "Question 7｜矽 PN 接面逆向飽和電流 IS 與 ±15% 摻雜變異極值計算", font=fnt(17, True, True), fill=TEXT)

    cards = [
        (
            "Step 1：少數載子擴散長度（Lp, Ln）",
            PANEL_BG,
            BORDER,
            [
                "• Lp = √(Dp · τp0) = √(10 × 8×10^-6) = 8.944 × 10^-3 cm",
                "• Ln = √(Dn · τn0) = √(20 × 8×10^-6) = 1.265 × 10^-2 cm",
            ],
        ),
        (
            "Step 2：(a) 計算標稱逆向飽和電流 IS  （使用 q = 1.602×10^-19 C，括號為 q = 1.60×10^-19 C）",
            PANEL_BG,
            BORDER,
            [
                "• IS = q · A · ni^2 · [ Dp / (Lp · ND) + Dn / (Ln · NA) ]",
                "• 電洞項 Dp/(Lp·ND) = 5.590×10^-13 cm^4/s   |   電子項 Dn/(Ln·NA) = 1.581×10^-13 cm^4/s",
                "• 合計 IS = (1.602×10^-19)(10^-3)(1.5×10^10)^2(7.171×10^-13) = 2.585 × 10^-14 A  （2.582 × 10^-14 A）",
            ],
        ),
        (
            "Step 3：(b) NA 與 ND 同時變動 ±15% 時的最大與最小逆向電流",
            PRIMARY_SOFT,
            PRIMARY,
            [
                "• 因 IS 與 NA, ND 成反比：",
                "   - 最大值 IS,max（NA, ND 同減 15% = 0.85×）：IS / 0.85 = 3.041 × 10^-14 A  （3.038 × 10^-14 A）",
                "   - 最小值 IS,min（NA, ND 同增 15% = 1.15×）：IS / 1.15 = 2.248 × 10^-14 A  （2.245 × 10^-14 A）",
            ],
        ),
    ]

    y = 66 * S
    for title, bg, bd, lines in cards:
        ch = 112 * S if len(lines) == 2 else 142 * S
        draw.rounded_rectangle([28 * S, y, (w - 28) * S, y + ch], radius=12 * S, fill=bg, outline=bd, width=2)
        draw.text((46 * S, y + 14 * S), title, font=fnt(13, True, True), fill=PRIMARY_DARK)
        ly = y + 46 * S
        for ln in lines:
            draw.text((46 * S, ly), ln, font=fnt(12, False, True), fill=TEXT)
            ly += 28 * S
        y += ch + 14 * S

    save_webp(im, "m1_q7_sol.webp")


def render_q1_single(key: str) -> None:
    w, h = 760, 440
    im, draw = new_canvas(w, h)
    sub_title, cond_txt, key_vs = Q1_META[key]
    draw.text(
        (26 * S, 16 * S),
        f"Fig. 1{sub_title}｜vout(t) 輸出波形（VD = 0.7 V，vI = 5 sin(ωt)）",
        font=fnt(16, True, True),
        fill=TEXT,
    )
    draw_text_pill(draw, 26 * S, 48 * S, "實線綠：vout(t) 輸出波形", fnt(11, True, True), PRIMARY_DARK, PRIMARY_SOFT, PRIMARY)
    draw_text_pill(draw, 224 * S, 48 * S, "虛線灰：vI(t) 輸入參考", fnt(11, True, True), MUTED, PANEL_BG, BORDER)
    draw_text_pill(draw, 412 * S, 48 * S, cond_txt, fnt(11, True, True), AMBER, (254, 246, 231), AMBER)

    px0, py0, px1, py1 = 84 * S, 96 * S, (w - 30) * S, (h - 38) * S
    pw, ph = px1 - px0, py1 - py0
    ymin, ymax = -7.0, 7.0

    def map_x(val_t):
        return px0 + (val_t / (2 * math.pi)) * pw

    def map_y(val_v):
        return py1 - ((val_v - ymin) / (ymax - ymin)) * ph

    draw.rounded_rectangle([px0, py0, px1, py1], radius=8 * S, fill=PANEL_BG, outline=BORDER, width=2)

    for gv in (-5.0, 0.0, 5.0):
        gy = map_y(gv)
        draw.line([(px0, gy), (px1, gy)], fill=AXIS if gv == 0 else GRID, width=2 if gv == 0 else 1)
        lbl = f"{int(gv):+d}V" if gv != 0 else " 0V"
        draw.text((px0 - 44 * S, gy - 9 * S), lbl, font=fnt(11, gv == 0, False), fill=AXIS if gv == 0 else MUTED)

    for gt, glabel in [(0.5 * math.pi, "T/4"), (math.pi, "T/2"), (1.5 * math.pi, "3T/4"), (2 * math.pi, "T")]:
        gx = map_x(gt)
        draw.line([(gx, py0), (gx, py1)], fill=GRID, width=1)
        draw.text((gx - 14 * S, py1 + 6 * S), glabel, font=fnt(11, False, False), fill=MUTED)

    t = np.linspace(0, 2 * math.pi, 500)
    vin = 5.0 * np.sin(t)
    vout = q1_waveform_fn(key, vin)

    # Key levels with non-overlapping label placement
    placed_ys: list[float] = []
    for kv in key_vs:
        if abs(kv) <= 0.05:
            continue
        ky = map_y(kv)
        draw_dashed_line(draw, [(px0, ky), (px1, ky)], AMBER, width=2, dash=8, gap=6)
        lbl = f"{kv:+.1f}V".replace(".0V", "V")
        ly = ky - 18 * S if kv >= 0 else ky + 4 * S
        for py_prev in placed_ys:
            if abs(ly - py_prev) < 18 * S:
                ly = ky + 5 * S if kv >= 0 else ky - 18 * S
        placed_ys.append(ly)
        draw.text((px1 - 52 * S, ly), lbl, font=fnt(12, True, False), fill=AMBER)

    ref_pts = [(map_x(tv), map_y(vv)) for tv, vv in zip(t, vin)]
    draw_dashed_line(draw, ref_pts, REF_GRAY, width=3, dash=10, gap=6)

    out_pts = [(map_x(tv), map_y(vv)) for tv, vv in zip(t, vout)]
    draw.line(out_pts, fill=PRIMARY, width=6)

    save_webp(im, f"m1_q1_sol_{key}.webp")


def render_q4_single(key: str) -> None:
    w, h = 760, 450
    im, draw = new_canvas(w, h)
    meta = Q4_PLOTS[key]
    draw.text(
        (26 * S, 16 * S),
        f"Fig. 4{meta['title']}｜Iin (y軸) vs Vout (x軸) 轉移曲線（VD = 0.8 V）",
        font=fnt(16, True, True),
        fill=TEXT,
    )
    corners_txt = ", ".join(lbl.replace(" end", "") for _, _, lbl in meta["corners"])
    draw_text_pill(draw, 26 * S, 48 * S, "X 軸 = Vout，Y 軸 = Iin（斜率 = dIin / dVout）", fnt(11, True, True), PRIMARY_DARK, PRIMARY_SOFT, PRIMARY)
    draw_text_pill(draw, 378 * S, 48 * S, f"轉折點：{corners_txt}", fnt(11, True, True), CORNER_RED, (254, 238, 238), CORNER_RED)

    px0, py0, px1, py1 = 68 * S, 96 * S, (w - 30) * S, (h - 40) * S
    pw, ph = px1 - px0, py1 - py0
    xmin, xmax = -3.0, 3.0
    ymin, ymax = -3.4, 3.4

    def mx(vx):
        return px0 + ((vx - xmin) / (xmax - xmin)) * pw

    def my(vy):
        return py1 - ((vy - ymin) / (ymax - ymin)) * ph

    draw.rounded_rectangle([px0, py0, px1, py1], radius=8 * S, fill=PANEL_BG, outline=BORDER, width=2)
    for xv, xlbl in [(-1.6, "-1.6V"), (-0.8, "-0.8V"), (0.8, "+0.8V"), (1.6, "+1.6V")]:
        gx = mx(xv)
        draw.line([(gx, py0), (gx, py1)], fill=GRID, width=2)
        draw.text((gx - 18 * S, py1 + 6 * S), xlbl, font=fnt(11, False, False), fill=MUTED)

    draw_arrow(draw, px0, my(0), px1, my(0), AXIS, 3, 10)
    draw_arrow(draw, mx(0), py1, mx(0), py0, AXIS, 3, 10)
    draw.text((px1 - 46 * S, my(0) + 8 * S), "Vout", font=fnt(12, True, False), fill=AXIS)
    draw.text((mx(0) + 10 * S, py0 + 4 * S), "Iin", font=fnt(12, True, False), fill=AXIS)

    for sx0, sy0, sx1, sy1 in meta["segs"]:
        draw.line([(mx(sx0), my(sy0)), (mx(sx1), my(sy1))], fill=PRIMARY, width=7)

    for cx, cy, clbl in meta["corners"]:
        px, py = mx(cx), my(cy)
        rr = 8 * S
        draw.ellipse([px - rr, py - rr, px + rr, py + rr], fill=CORNER_RED, outline=BG, width=3)
        off_y = 14 * S if cy <= 0 else -26 * S
        off_x = -125 * S if cx > 1.2 else (12 * S if cx >= 0 else -112 * S)
        draw.text((px + off_x, py + off_y), clbl, font=fnt(12, True, False), fill=CORNER_RED)

    for lx, ly, ltxt in meta["labels"]:
        draw.text((mx(lx), my(ly)), ltxt, font=fnt(12, True, False), fill=PRIMARY_DARK)

    save_webp(im, f"m1_q4_sol_{key}.webp")


def main() -> None:
    render_q1_sheet(["a", "b", "c", "d", "e", "f"], "m1_q1_sol_1.webp", "(a)–(f)")
    render_q1_sheet(["g", "h", "i", "j", "k", "l"], "m1_q1_sol_2.webp", "(g)–(l)")
    for k in Q1_META:
        render_q1_single(k)
    render_q2_diagram()
    render_q3_diagram()
    render_q4_sheet(["a", "b", "c", "d"], "m1_q4_sol_1.webp", "(a)–(d)")
    render_q4_sheet(["e", "f", "g", "h"], "m1_q4_sol_2.webp", "(e)–(h)")
    for k in Q4_PLOTS:
        render_q4_single(k)
    render_q5_diagram()
    render_q6_diagram()
    render_q7_diagram()
    print("Generated all 9 overview + 20 single-subpart Midterm 1 solution WebP plots.")


if __name__ == "__main__":
    main()
