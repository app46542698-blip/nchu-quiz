"""Crop individual clean sub-circuit schematics for Midterm 1 Q1 (a)-(l) and Q4 (a)-(h)."""

from __future__ import annotations

from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = Path(__file__).resolve().parent.parent
ASSET_DIR = ROOT_DIR / "electronics-ch6" / "assets" / "electronics-ch6"
SCRATCH_DIR = Path(
    r"C:\Users\acer\.gemini\antigravity\brain\73d30133-86a1-48a1-88cf-13627981bf57\scratch\midterm1"
)
FLAT_P1 = SCRATCH_DIR / "flat_p1.png"


def tight_crop_and_pad(arr: np.ndarray, ink_thresh: int = 230, pad: int = 22) -> Image.Image:
    """Tightly crop to non-white ink pixels and add clean white padding."""
    ys, xs = np.where(arr < ink_thresh)
    if len(ys) == 0:
        return Image.fromarray(arr, mode="L").convert("RGB")
    y0, y1 = int(ys.min()), int(ys.max()) + 1
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    cropped = arr[y0:y1, x0:x1]
    h, w = cropped.shape
    canvas = np.full((h + 2 * pad, w + 2 * pad), 255, dtype=np.uint8)
    canvas[pad : pad + h, pad : pad + w] = cropped
    return Image.fromarray(canvas, mode="L").convert("RGB")


def remove_large_border_components(arr: np.ndarray, mode: str) -> np.ndarray:
    """Use 8-connected components on dark pixels to remove slanted page border lines cleanly."""
    from collections import deque

    out = arr.copy()
    h, w = out.shape
    mask = out < 210
    visited = np.zeros_like(mask, dtype=bool)
    dirs = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]

    ys, xs = np.where(mask)
    for sy, sx in zip(ys.tolist(), xs.tolist()):
        if visited[sy, sx]:
            continue
        q = deque([(sy, sx)])
        visited[sy, sx] = True
        pts = [(sy, sx)]
        min_y = max_y = sy
        min_x = max_x = sx
        while q:
            cy, cx = q.popleft()
            for dy, dx in dirs:
                ny, nx = cy + dy, cx + dx
                if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not visited[ny, nx]:
                    visited[ny, nx] = True
                    q.append((ny, nx))
                    pts.append((ny, nx))
                    if ny < min_y: min_y = ny
                    if ny > max_y: max_y = ny
                    if nx < min_x: min_x = nx
                    if nx > max_x: max_x = nx

        comp_h = max_y - min_y + 1
        comp_w = max_x - min_x + 1
        if mode == "left_border":
            # Vertical/slanted page border line along left edge spans tall height (> 45% of strip)
            if min_x < 45 and comp_h > 0.45 * h and comp_w < 45:
                for py, px in pts:
                    out[py, px] = 255
                # Also soften 1px halo left/right of border pixels
                for py, px in pts:
                    for nx in range(max(0, px - 2), min(w, px + 3)):
                        if out[py, nx] > 120:
                            out[py, nx] = 255
        elif mode == "bottom_border":
            # Bottom page frame line at bottom edge has wide width (> 100px) and sits in bottom 30%
            if min_y > 0.65 * h and comp_w > 90 and comp_h < 35:
                for py, px in pts:
                    out[py, px] = 255
                for py, px in pts:
                    for ny in range(max(0, py - 2), min(h, py + 3)):
                        if out[ny, px] > 120:
                            out[ny, px] = 255
    return out


def crop_q1() -> list[tuple[str, Path]]:
    q1 = np.array(Image.open(ASSET_DIR / "m1_q1_fig.webp").convert("L"))
    # Mask Fig.1 label box at top-right so it doesn't enter (b)
    q1[:115, 1125:] = 255

    rows = [
        ("a", "b", 20, 240),
        ("c", "d", 240, 465),
        ("e", "f", 465, 685),
        ("g", "h", 685, 920),
        ("i", "j", 920, 1185),
        ("k", "l", 1215, 1425),
    ]
    left_x = (0, 560)
    right_x = (575, 1145)

    saved: list[tuple[str, Path]] = []
    flat_arr = np.array(Image.open(FLAT_P1).convert("L")) if FLAT_P1.exists() else None

    for k_left, k_right, y0, y1 in rows:
        # Left column
        sub_l = q1[y0:y1, left_x[0] : left_x[1]].copy()
        if k_left == "k":
            sub_l = remove_large_border_components(sub_l, "bottom_border")
        im_l = tight_crop_and_pad(sub_l, ink_thresh=228, pad=22)
        p_l = ASSET_DIR / f"m1_q1_{k_left}.webp"
        im_l.save(p_l, "WEBP", quality=92)
        saved.append((k_left, p_l))

        # Right column
        if k_right == "l" and flat_arr is not None:
            # Crop (l) cleanly from flat_p1.png (where -5 V at the bottom is unclipped!)
            sub_r = flat_arr[1580:1855, 690:1295].copy()
            # Normalize background similarly to m1_q1_fig: brighten light paper gray >= 205 -> 255
            sub_r = np.where(sub_r >= 205, 255, sub_r).astype(np.uint8)
            sub_r = remove_large_border_components(sub_r, "bottom_border")
        else:
            sub_r = q1[y0:y1, right_x[0] : right_x[1]]

        im_r = tight_crop_and_pad(sub_r, ink_thresh=225, pad=22)
        p_r = ASSET_DIR / f"m1_q1_{k_right}.webp"
        im_r.save(p_r, "WEBP", quality=92)
        saved.append((k_right, p_r))

    saved.sort(key=lambda t: t[0])
    return saved


def crop_q4() -> list[tuple[str, Path]]:
    q4 = np.array(Image.open(ASSET_DIR / "m1_q4_fig.webp").convert("L"))
    # Mask Fig.4 label box at bottom-right
    q4[480:, 1060:] = 255

    specs = [
        ("a", 8, 402, 10, 222, True),
        ("b", 402, 798, 10, 222, False),
        ("c", 798, 1210, 8, 218, False),
        ("d", 8, 402, 222, 458, True),
        ("e", 402, 798, 220, 458, False),
        ("f", 798, 1210, 218, 458, False),
        ("g", 220, 608, 470, 707, False),
        ("h", 615, 1020, 470, 707, False),
    ]

    saved: list[tuple[str, Path]] = []
    for k, x0, x1, y0, y1, clean_left in specs:
        sub = q4[y0:y1, x0:x1].copy()
        if k == "a":
            # Fit slanted border line in q4[10:222, 8:402] using rows outside I_in (y_rel 40..75 and 130..195)
            xs_fit, ys_fit = [], []
            for yr in list(range(35, 78)) + list(range(130, 195)):
                dark = np.where(sub[yr, :30] < 160)[0]
                if len(dark) > 0:
                    xs_fit.append(float(np.mean(dark)))
                    ys_fit.append(float(yr))
            if len(xs_fit) >= 10:
                slope, intercept = np.polyfit(ys_fit, xs_fit, 1)
                for yr in range(sub.shape[0]):
                    x_cut = int(round(slope * yr + intercept + 3.2))
                    sub[yr, : max(0, min(sub.shape[1], x_cut))] = 255
        elif clean_left:
            sub = remove_large_border_components(sub, "left_border")
            sub[:, :8] = 255
        # Clean stray top/bottom border dust if tiny 1-2px speck near top of (c)
        if k == "c":
            sub[:10, :] = 255
        im = tight_crop_and_pad(sub, ink_thresh=220, pad=22)
        p = ASSET_DIR / f"m1_q4_{k}.webp"
        im.save(p, "WEBP", quality=92)
        saved.append((k, p))
    return saved


def make_contact_sheet(items: list[tuple[str, Path]], cols: int, out_path: Path, title: str) -> None:
    cell_w, cell_h = 340, 220
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell_w + 20, rows * cell_h + 50), (245, 247, 246))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 18)
    draw.text((14, 12), title, font=font, fill=(20, 40, 30))

    for idx, (k, path) in enumerate(items):
        r, c = divmod(idx, cols)
        x0 = 10 + c * cell_w
        y0 = 42 + r * cell_h
        draw.rectangle([x0 + 4, y0 + 4, x0 + cell_w - 4, y0 + cell_h - 4], fill=(255, 255, 255), outline=(180, 195, 188), width=2)
        im = Image.open(path)
        im.thumbnail((cell_w - 28, cell_h - 42), Image.Resampling.LANCZOS)
        ix = x0 + (cell_w - im.width) // 2
        iy = y0 + 28 + (cell_h - 36 - im.height) // 2
        sheet.paste(im, (ix, iy))
        draw.text((x0 + 12, y0 + 8), f"({k}) {im.width}x{im.height}", font=font, fill=(30, 107, 82))

    sheet.save(out_path)


def main() -> None:
    SCRATCH_DIR.mkdir(parents=True, exist_ok=True)
    q1_items = crop_q1()
    q4_items = crop_q4()
    make_contact_sheet(q1_items, 3, SCRATCH_DIR / "q1_crops_qa.png", "Q1 Sub-circuits (a)-(l) Crop QA")
    make_contact_sheet(q4_items, 3, SCRATCH_DIR / "q4_crops_qa.png", "Q4 Sub-circuits (a)-(h) Crop QA")
    print(f"Cropped {len(q1_items)} Q1 schematics and {len(q4_items)} Q4 schematics.")


if __name__ == "__main__":
    main()
