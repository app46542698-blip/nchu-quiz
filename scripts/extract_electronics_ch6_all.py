"""Extract all 137 End-of-Chapter Problems (6.1-6.137) and 12 Worked Examples (Ex 6.1-6.12)
from Sedra/Smith 8th Ed. Chapter 6 Textbook and Solution Manual PDFs.

- Losslessly strips handwritten path strokes and overlaid pasted screenshots from the
  scanned textbook PDF at the PDF object level (`strip_textbook_markups`).
- NEVER strips vector paths on the Solution Manual PDF (schematics are vector paths).
- Uses pypdfium2 charbox coordinates exclusively (top-down y = page_height - top).
- Saves crisp 220 DPI WebP crops in assets/electronics-ch6/ and outputs scripts/ch6_manifest.json.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
import numpy as np
from PIL import Image
import pypdfium2 as pdfium
import pypdfium2.raw as pdfium_c

TB_PDF = Path(r"C:\Users\acer\Desktop\電子學\電子學第八版.pdf")
SOL_PDF = Path(r"C:\Users\acer\Desktop\電子學\8thSmith microelectronics solution.pdf")

ROOT_DIR = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT_DIR / "electronics-ch6" / "assets" / "electronics-ch6"
OUT_DIR.mkdir(parents=True, exist_ok=True)
MANIFEST_PATH = ROOT_DIR / "scripts" / "ch6_manifest.json"

DPI = 220
SCALE = DPI / 72.0


def strip_textbook_markups(page: pdfium.PdfPage) -> int:
    """Losslessly remove handwritten path strokes and overlaid pasted screenshots from textbook pages."""
    raw_page = page.raw
    count = pdfium_c.FPDFPage_CountObjects(raw_page)
    first_text_idx = None
    to_remove = []

    for i in range(count):
        obj = pdfium_c.FPDFPage_GetObject(raw_page, i)
        otype = pdfium_c.FPDFPageObj_GetType(obj)
        if otype == 1 and first_text_idx is None:
            first_text_idx = i
        elif otype == 2 or (first_text_idx is not None and i > first_text_idx and otype == 3):
            to_remove.append(obj)

    for obj in reversed(to_remove):
        if pdfium_c.FPDFPage_RemoveObject(raw_page, obj):
            pdfium_c.FPDFPageObj_Destroy(obj)

    return len(to_remove)


def render_cached_pages(
    pdf_path: Path, page_indices: list[int], strip_markups: bool
) -> dict[int, tuple[Image.Image, float, float]]:
    """Render requested 0-based page indices once and cache RGB PIL Images + page dimensions."""
    cache: dict[int, tuple[Image.Image, float, float]] = {}
    doc = pdfium.PdfDocument(str(pdf_path))
    for p_idx in sorted(set(page_indices)):
        page = doc[p_idx]
        w_pt, h_pt = page.get_width(), page.get_height()
        if strip_markups:
            strip_textbook_markups(page)
        bitmap = page.render(scale=SCALE)
        pil_img = bitmap.to_pil().convert("RGB")
        page.close()
        cache[p_idx] = (pil_img, w_pt, h_pt)
    doc.close()
    return cache


def crop_and_trim(
    page_img: Image.Image,
    bbox_pt: tuple[float, float, float, float],
    pad_px: int = 14,
    bg_threshold: int = 247,
    min_nonwhite_pixels: int = 40,
) -> Image.Image | None:
    """Crop bbox (pt) from rendered page image, trim outer whitespace, return None if blank."""
    x0, y0, x1, y1 = [int(round(v * SCALE)) for v in bbox_pt]
    x0 = max(0, x0)
    y0 = max(0, y0)
    x1 = min(page_img.width, x1)
    y1 = min(page_img.height, y1)
    if x1 - x0 < 20 or y1 - y0 < 12:
        return None

    cropped = page_img.crop((x0, y0, x1, y1))
    arr = np.asarray(cropped)
    mask = np.any(arr < bg_threshold, axis=2)
    ys, xs = np.where(mask)
    if len(xs) < min_nonwhite_pixels or len(ys) == 0:
        return None

    tx0 = max(0, int(xs.min()))
    ty0 = max(0, int(ys.min()))
    tx1 = min(cropped.width, int(xs.max()) + 1)
    ty1 = min(cropped.height, int(ys.max()) + 1)
    if tx1 - tx0 < 10 or ty1 - ty0 < 8:
        return None

    tight = cropped.crop((tx0, ty0, tx1, ty1))
    canvas = Image.new(
        "RGB",
        (tight.width + pad_px * 2, tight.height + pad_px * 2),
        (255, 255, 255),
    )
    canvas.paste(tight, (pad_px, pad_px))
    return canvas


def save_webp(img: Image.Image, filename: str) -> str:
    out_path = OUT_DIR / filename
    img.save(out_path, "WEBP", quality=88, method=6)
    return f"./assets/electronics-ch6/{filename}"


def detect_green_number(page_img: Image.Image, x_pt: float, y_pt: float) -> bool:
    """Check if the problem number region around (x_pt, y_pt) is printed in Sedra/Smith green."""
    cx0 = max(0, int(round((x_pt - 4) * SCALE)))
    cy0 = max(0, int(round((y_pt - 4) * SCALE)))
    cx1 = min(page_img.width, int(round((x_pt + 28) * SCALE)))
    cy1 = min(page_img.height, int(round((y_pt + 16) * SCALE)))
    if cx1 <= cx0 or cy1 <= cy0:
        return False
    patch = np.asarray(page_img.crop((cx0, cy0, cx1, cy1)), dtype=np.int16)
    green_mask = (patch[:, :, 1] - patch[:, :, 0] > 18) & (patch[:, :, 1] - patch[:, :, 2] > 8)
    return int(green_mask.sum()) >= 18


def section_for_problem(n: int) -> str:
    if n <= 22:
        return "6.1"
    if n <= 57:
        return "6.2"
    if n <= 90:
        return "6.3"
    if n <= 115:
        return "6.4"
    return "6.5"


def tb_col_bounds(p_idx: int, col: int) -> tuple[float, float]:
    """Return horizontal crop bounds (x0, x1) in pt for Textbook Problems pages."""
    is_odd = ((p_idx + 1) % 2 == 1)
    if is_odd:
        return (44.0, 309.5) if col == 0 else (313.5, 566.0)
    return (30.0, 293.5) if col == 0 else (297.5, 550.0)


def extract_textbook_problems(tb_cache: dict[int, tuple[Image.Image, float, float]]) -> tuple[dict[int, dict], dict[int, list[dict]]]:
    """Locate and crop all 137 End-of-Chapter Problems + Figure P6.x + referenced Fig. 6.x."""
    doc = pdfium.PdfDocument(str(TB_PDF))

    cands = []
    page_texts: dict[int, str] = {}
    fig_p_captions: dict[int, list[dict]] = {}  # p_idx -> list of caption info

    for p_idx in range(489, 512):
        page = doc[p_idx]
        h = page.get_height()
        tp = page.get_textpage()
        txt = tp.get_text_range()
        page_texts[p_idx] = txt
        is_odd = ((p_idx + 1) % 2 == 1)
        c0_rng = (55, 115) if is_odd else (38, 100)
        c1_rng = (305, 368) if is_odd else (288, 352)

        for m in re.finditer(r"6[ ]*\.[ ]*(\d(?:[ ]*\d){0,2})\b", txt):
            num = int(re.sub(r"[ ]+", "", m.group(1)))
            if not (1 <= num <= 137):
                continue
            pre = txt[max(0, m.start() - 24) : m.start()]
            if re.search(r"(?:Fig(?:ure)?\.?[ ]*P?|Section|Table|Eq\.?[ ]*\(?)[ ]*$", pre, re.IGNORECASE):
                continue
            try:
                l, b, r, t = tp.get_charbox(m.start())
            except Exception:
                continue
            y = h - t
            if not (64 <= y <= 758):
                continue
            col = None
            if c0_rng[0] <= l <= c0_rng[1]:
                col = 0
            elif c1_rng[0] <= l <= c1_rng[1]:
                col = 1
            if col is not None:
                # Inspect prefix on same line immediately before 6.N for D and * / •
                line_start = txt.rfind("\n", 0, m.start()) + 1
                same_line_pre = txt[line_start : m.start()][-20:]
                cands.append((p_idx, col, y, num, l, same_line_pre, m.start()))

        # Detect genuine Figure P6.x captions (green/standalone caption line below a figure)
        fig_p_captions[p_idx] = []
        for fm in re.finditer(r"Figure[ ]+P[ ]*6[ ]*\.[ ]*(\d(?:[ ]*\d){0,2})\b", txt):
            # Check text right after match on same line: reject prose sentences like "Figure P6.9 shows..."
            after_line = txt[fm.end() : txt.find("\n", fm.end()) if "\n" in txt[fm.end():] else len(txt)].strip()
            if re.match(r"^(?:shows|is|are|with|for|of|in|illustrates|depicts|presents|gives|circuitry)\b", after_line, re.IGNORECASE):
                continue
            try:
                fl, fb, fr, ft = tp.get_charbox(fm.start())
            except Exception:
                continue
            fy = h - ft
            if not (66 <= fy <= 765):
                continue
            raw_num = int(re.sub(r"[ ]+", "", fm.group(1)))
            # Fix known OCR truncation in captions
            if p_idx == 493 and raw_num == 2:
                raw_num = 22
            elif p_idx == 505 and raw_num == 11:
                raw_num = 115
            # Verify green/teal caption pixel color or left-column alignment
            img_p = tb_cache[p_idx][0]
            if detect_green_number(img_p, fl, fy) or not after_line:
                col_mid = 308.0 if is_odd else 292.0
                fcol = 0 if fl < col_mid else 1
                fig_p_captions[p_idx].append({"num": raw_num, "col": fcol, "x": fl, "y": fy, "bot": h - fb})

        tp.close()
        page.close()

    # Build strict monotonic sequence 1..137
    cands.sort(key=lambda x: (x[0], x[1], x[2]))
    ordered = []
    last_n = 0
    for c in cands:
        if c[3] == last_n + 1:
            ordered.append(c)
            last_n = c[3]
    assert len(ordered) == 137, f"Expected 137 textbook problems, got {len(ordered)} (last={last_n})"

    # Group starts by (p_idx, col) and find Section headers & bottom legends on pages to clamp bounds cleanly
    section_headers: dict[tuple[int, int], list[float]] = {}
    page_bottom_limits: dict[int, float] = {}
    for p_idx in range(489, 512):
        page = doc[p_idx]
        h = page.get_height()
        tp = page.get_textpage()
        txt = page_texts[p_idx]
        is_odd = ((p_idx + 1) % 2 == 1)
        col_mid = 308.0 if is_odd else 292.0
        for sm in re.finditer(r"Section[ ]+6\.\d", txt):
            sl, sb, sr, st = tp.get_charbox(sm.start())
            scol = 0 if sl < col_mid else 1
            section_headers.setdefault((p_idx, scol), []).append(h - st)
        for lm in re.finditer(r"problems\s+with\s+green\s+numbers", txt, re.IGNORECASE):
            ll, lb, lr, lt = tp.get_charbox(lm.start())
            ly = h - lt
            if ly > 680:
                page_bottom_limits[p_idx] = min(page_bottom_limits.get(p_idx, 756.0), ly - 6.0)
        tp.close()
        page.close()

    # Determine exact Figure P6.x boxes (sitting above caption, below previous problem/figure)
    fig_p_crops: dict[int, list[dict]] = {}
    for p_idx in range(489, 512):
        caps = sorted(fig_p_captions[p_idx], key=lambda d: (d["col"], d["y"]))
        # Find all problem start Ys per column on this page
        prob_ys_by_col = {0: [], 1: []}
        for c in ordered:
            if c[0] == p_idx:
                prob_ys_by_col[c[1]].append(c[2])
        # Group side-by-side captions (e.g. Figure P6.32 and Figure P6.34 at same y on p.496)
        for cap in caps:
            col = cap["col"]
            # Top of figure: below any problem start OR earlier figure caption in same column that is above cap["y"]
            # Wait: Figure P6.x belongs to the problem whose text is ABOVE the figure, or sits right above the next problem!
            # So the figure is between the bottom of the text above it and cap["bot"]+4!
            # We detect whitespace gap above the figure in the rendered image!
            img_p = tb_cache[p_idx][0]
            x0, x1 = tb_col_bounds(p_idx, col)
            # Check if two captions share nearly the same y across columns (side-by-side diagrams)
            same_y_other = [o for o in caps if o is not cap and abs(o["y"] - cap["y"]) < 10]
            if same_y_other:
                # Tightly keep each column's own x bounds
                pass
            # Search upward from cap["y"] - 10 to find where figure ends (gap >= 14pt of pure white, or page top 66)
            y_bot = min(755.0, cap["bot"] + 5.0)
            # Lower bound on top: cannot go above previous caption bottom OR any problem start above this caption
            prev_caps = [o["bot"] + 6.0 for o in caps if o["col"] == col and o["y"] < cap["y"] - 12]
            prev_probs = [py + 16.0 for py in prob_ys_by_col[col] if py < cap["y"] - 18.0]
            min_top = max([66.0] + prev_caps + prev_probs)
            # Walk up in pixels looking for blank horizontal gap >= 8.5pt above the schematic
            px0, px1 = int(round((x0 + 6) * SCALE)), int(round((x1 - 6) * SCALE))
            arr = np.asarray(img_p)
            row_ink = np.any(arr[:, px0:px1, :] < 240, axis=(1, 2))
            cap_top_px = int(round((cap["y"] - 2) * SCALE))
            cur = cap_top_px
            min_top_px = int(round(min_top * SCALE))
            while cur > min_top_px and not row_ink[cur]:
                cur -= 1
            y_top = min_top
            blank_run = 0
            gap_req = int(round(6.5 * SCALE))
            for y_px in range(cur, min_top_px - 1, -1):
                if not row_ink[y_px]:
                    blank_run += 1
                    if blank_run >= gap_req:
                        y_top = (y_px + blank_run) / SCALE - 3.0
                        break
                else:
                    blank_run = 0

            # Also ensure y_top is not higher than any problem start ABOVE a different problem? Wait: sometimes Figure P6.6 is at top of col 1 while Problem 6.6 is at bottom of col 0!
            # So y_top can be near page top (66) — that's totally fine!
            fig_img = crop_and_trim(img_p, (x0, max(66.0, y_top), x1, y_bot), pad_px=14)
            if fig_img is not None:
                # Suffix if multiple figures for same number (e.g. 6.9a/b)
                existing_cnt = len(fig_p_crops.get(cap["num"], []))
                suffix = f"_{existing_cnt + 1}" if existing_cnt > 0 else ""
                fname = f"fig_p6_{cap['num']}{suffix}.webp"
                src = save_webp(fig_img, fname)
                fig_p_crops.setdefault(cap["num"], []).append({
                    "src": src,
                    "caption": f"原題電路圖 Figure P6.{cap['num']}",
                    "p_idx": p_idx,
                    "col": col,
                    "y0": max(66.0, y_top),
                    "y1": y_bot,
                })

    # Extract referenced in-chapter figures (Fig. 6.X)
    in_ch_targets = [2, 3, 4, 6, 10, 21, 24, 25, 26, 27, 35, 48, 50, 52, 53, 54, 55, 56, 57, 58]
    ref_fig_crops: dict[int, dict] = {}
    in_ch_pages_needed = set()
    fig_cap_locs: dict[int, tuple[int, float, float, float]] = {}
    for p_idx in range(385, 490):
        page = doc[p_idx]
        h = page.get_height()
        tp = page.get_textpage()
        txt = tp.get_text_range()
        for t_num in in_ch_targets:
            if t_num in fig_cap_locs:
                continue
            pat = rf"Figure[ ]+6[ ]*\.[ ]*{r'[ ]*'.join(str(t_num))}(?!\d)"
            for m in re.finditer(pat, txt):
                pre = txt[max(0, m.start() - 18) : m.start()]
                post = txt[m.end() : min(len(txt), m.end() + 28)]
                # Skip inline prose citations such as "in Figure 6.54", "Figure 6.54(a) shows", "Figure 6.24 also"
                if re.search(r"(?:in|of|to|see|from|and|with)\s+$", pre, re.IGNORECASE):
                    continue
                if re.match(r"^\s*\([a-z]\)", post, re.IGNORECASE):
                    continue
                if re.match(r"^\s+(?:also|shows|illustrates|depicts|gives|is|are|presents|compares|can)\b", post, re.IGNORECASE):
                    continue
                l, b, r, t = tp.get_charbox(m.start())
                fig_cap_locs[t_num] = (p_idx, l, h - t, h - b)
                in_ch_pages_needed.add(p_idx)
                break
        tp.close()
        page.close()

    in_ch_cache = render_cached_pages(TB_PDF, sorted(in_ch_pages_needed), strip_markups=True)
    for t_num, (p_idx, fl, fy, fbot) in fig_cap_locs.items():
        img_p, w_pt, h_pt = in_ch_cache[p_idx]
        # Sedra/Smith in-chapter figures are inside light-tinted figure bands or centered full-width (x=45..565)
        # Find top of figure using blank gap above caption (or header bottom y=64)
        arr = np.asarray(img_p)
        px0, px1 = int(round(55 * SCALE)), int(round(555 * SCALE))
        row_ink = np.any(arr[:, px0:px1, :] < 242, axis=(1, 2))
        cur = int(round((fy - 2) * SCALE))
        min_top_px = int(round(62 * SCALE))
        while cur > min_top_px and not row_ink[cur]:
            cur -= 1
        blank_run = 0
        gap_req = int(round(14 * SCALE))
        y_top = 62.0
        for y_px in range(cur, min_top_px - 1, -1):
            if not row_ink[y_px]:
                blank_run += 1
                if blank_run >= gap_req:
                    y_top = (y_px + blank_run) / SCALE - 3.0
                    break
            else:
                blank_run = 0
        # Caption text can wrap 2-3 lines below fy; include up to next blank gap >= 11pt below fy
        y_bot = min(755.0, fbot + 38.0)
        cap_px = int(round((fbot + 2) * SCALE))
        blank_run = 0
        for y_px in range(cap_px, min(img_p.height - 1, int(round(755 * SCALE)))):
            if not row_ink[y_px]:
                blank_run += 1
                if blank_run >= int(round(11 * SCALE)):
                    y_bot = (y_px - blank_run) / SCALE + 3.0
                    break
            else:
                blank_run = 0
        fimg = crop_and_trim(img_p, (44.0, max(62.0, y_top), 566.0, min(755.0, y_bot)), pad_px=14)
        if fimg is not None:
            src = save_webp(fimg, f"ref_fig_6_{t_num}.webp")
            ref_fig_crops[t_num] = {"src": src, "caption": f"參考課本原圖 Figure 6.{t_num}"}

    # Build slot list (p_idx, col) in reading order for cropping each Problem 6.1..6.137
    slots = []
    for p_idx in range(489, 512):
        slots.append((p_idx, 0))
        slots.append((p_idx, 1))
    slot_index = {s: idx for idx, s in enumerate(slots)}

    problems: dict[int, dict] = {}
    for idx_o, item in enumerate(ordered):
        p_idx, col, y_start, num, l_x, pre_str, char_pos = item
        if idx_o + 1 < len(ordered):
            np_idx, ncol, ny_start, _, _, _, nchar_pos = ordered[idx_o + 1]
        else:
            np_idx, ncol, ny_start, nchar_pos = 511, 1, 755.0, len(page_texts[511])

        s0 = slot_index[(p_idx, col)]
        s1 = slot_index[(np_idx, ncol)]

        # Extract OCR text snippet for search & metadata
        if p_idx == np_idx and nchar_pos > char_pos:
            raw_ocr = page_texts[p_idx][char_pos:nchar_pos]
        else:
            raw_ocr = page_texts[p_idx][char_pos:]
            if np_idx > p_idx:
                raw_ocr += "\n" + page_texts[np_idx][:nchar_pos]
        raw_ocr_clean = re.sub(r"\s+", " ", raw_ocr).strip()[:900]

        # Metadata flags
        img_start_page = tb_cache[p_idx][0]
        essential = detect_green_number(img_start_page, l_x, y_start)
        design = bool(re.search(r"\bD\s*(?:[*•]{0,3}\s*)$", pre_str)) or ("D" in pre_str and not re.search(r"[a-z]{2,}D$", pre_str))
        diff_stars = len(re.findall(r"[*•]", pre_str))
        difficulty = min(3, diff_stars)

        # Crop sequential text segments across slots s0..s1, subtracting any Figure P6.x bands inside those slots
        prob_imgs = []
        part_num = 1
        for si in range(s0, s1 + 1):
            sp_idx, scol = slots[si]
            p_max_y = page_bottom_limits.get(sp_idx, 756.0)
            y0 = (y_start - 4.0) if si == s0 else 65.0
            y1 = min(p_max_y, (ny_start - 5.0) if si == s1 else p_max_y)
            if y1 - y0 < 10.0:
                continue

            # Subtract any section header sitting right at y1 (e.g. "Section 6.2: ...")
            for sh_y in section_headers.get((sp_idx, scol), []):
                if y0 + 10 < sh_y <= y1 + 4:
                    y1 = min(y1, sh_y - 4.0)

            # Subtract Figure P6.x regions inside (sp_idx, scol)
            # Collect all fig bands in this slot
            bands = []
            for flist in fig_p_crops.values():
                for fobj in flist:
                    if fobj["p_idx"] == sp_idx and fobj["col"] == scol:
                        bands.append((fobj["y0"], fobj["y1"]))
            bands.sort()

            sub_ranges = [(y0, y1)]
            for fy0, fy1 in bands:
                next_ranges = []
                for ra, rb in sub_ranges:
                    if fy1 <= ra or fy0 >= rb:
                        next_ranges.append((ra, rb))
                    else:
                        if fy0 - ra >= 10.0:
                            next_ranges.append((ra, fy0 - 3.0))
                        if rb - fy1 >= 10.0:
                            next_ranges.append((fy1 + 3.0, rb))
                sub_ranges = next_ranges

            x0, x1 = tb_col_bounds(sp_idx, scol)
            img_p = tb_cache[sp_idx][0]
            for ra, rb in sub_ranges:
                crop = crop_and_trim(img_p, (x0, ra, x1, rb), pad_px=14)
                if crop is not None:
                    fname = f"p6_{num}_prob_{part_num}.webp" if part_num > 1 else f"p6_{num}_prob.webp"
                    src = save_webp(crop, fname)
                    cap_txt = f"課本原題 Problem 6.{num}" + (f"（續 {part_num}）" if part_num > 1 else "")
                    prob_imgs.append({"src": src, "caption": cap_txt})
                    part_num += 1

        # Attach Figure P6.X belonging to this problem (or referenced as Fig. P6.X)
        attached_srcs = set()
        for fobj in fig_p_crops.get(num, []):
            if fobj["src"] not in attached_srcs:
                prob_imgs.append({"src": fobj["src"], "caption": fobj["caption"]})
                attached_srcs.add(fobj["src"])
        for pm in re.finditer(r"Fig(?:ure)?\.?[ ]*P[ ]*6[ ]*\.[ ]*(\d{1,3})\b", raw_ocr_clean):
            pnum = int(pm.group(1))
            for fobj in fig_p_crops.get(pnum, []):
                if fobj["src"] not in attached_srcs:
                    prob_imgs.append({"src": fobj["src"], "caption": fobj["caption"]})
                    attached_srcs.add(fobj["src"])

        # Attach referenced in-chapter Fig. 6.X
        for fm in re.finditer(r"Fig(?:ure)?\.?[ ]+6[ ]*\.[ ]*(\d{1,2})\b", raw_ocr_clean):
            fnum = int(fm.group(1))
            if fnum in ref_fig_crops and ref_fig_crops[fnum]["src"] not in attached_srcs:
                prob_imgs.append(ref_fig_crops[fnum])
                attached_srcs.add(ref_fig_crops[fnum]["src"])

        problems[num] = {
            "id": f"p6.{num}",
            "kind": "problem",
            "number": f"6.{num}",
            "section": section_for_problem(num),
            "essential": essential,
            "design": design,
            "difficulty": difficulty,
            "problemImages": prob_imgs,
            "ocrExcerpt": raw_ocr_clean,
        }

    doc.close()
    return problems, fig_p_crops


def extract_solution_manual(sol_cache: dict[int, tuple[Image.Image, float, float]]) -> dict[int, list[dict]]:
    """Locate and crop all 137 Solutions + 20 floating figures from Solution Manual PDF."""
    doc = pdfium.PdfDocument(str(SOL_PDF))

    starts = []
    floating_figs: dict[int, list[dict]] = {}  # p_idx -> [{prob_num, y_top, y_bot}]

    for p_idx in range(206, 260):
        page = doc[p_idx]
        h = page.get_height()
        tp = page.get_textpage()
        txt = tp.get_text_range()

        for m in re.finditer(r"(?:^|\n)[ ]*6\.(\d{1,3})(?=$|\(|[A-Za-z \r])", txt):
            num = int(m.group(1))
            if not (1 <= num <= 137):
                continue
            pos = m.start() + (1 if txt[m.start()] == "\n" else 0)
            while pos < len(txt) and txt[pos] == " ":
                pos += 1
            l, b, r, t = tp.get_charbox(pos)
            y = h - t
            if not (55 <= y <= 750):
                continue
            if 100 <= l <= 122:
                starts.append((p_idx, 0, y, num))
            elif 312 <= l <= 335:
                starts.append((p_idx, 1, y, num))

        # Detect floating figures: "This figure belongs to Problem 6.x." (can be at TOP y~67 or BOTTOM/MIDDLE y>300)
        page_figs = []
        for fm in re.finditer(r"This\s*figure\s*belongs\s*to\s*Problem\s*6\.(\d{1,3})", txt, re.IGNORECASE):
            fnum = int(fm.group(1))
            fl, fb, fr, ft = tp.get_charbox(fm.start())
            page_figs.append({"prob_num": fnum, "y_top": h - ft})
        page_figs.sort(key=lambda d: d["y_top"])
        if page_figs:
            # Find whitespace gaps on rendered image to bound top-of-page floating figures accurately
            arr_sol = np.asarray(sol_cache[p_idx][0])
            px0_s, px1_s = int(round(90 * SCALE)), int(round(535 * SCALE))
            row_ink_s = np.any(arr_sol[:, px0_s:px1_s, :] < 245, axis=(1, 2))
            for fi, fitem in enumerate(page_figs):
                if fitem["y_top"] < 200.0:
                    # Top-of-page floating figure: ends at largest blank gap >= 12pt in y=140..335 (or >=7pt in 190..240 for p.213)
                    search_end = min(
                        int(round(340 * SCALE)),
                        int(round((page_figs[fi + 1]["y_top"] - 4) * SCALE)) if fi + 1 < len(page_figs) else int(round(340 * SCALE)),
                    )
                    gaps_here = []
                    run = 0
                    for yp in range(int(round(135 * SCALE)), search_end):
                        if not row_ink_s[yp]:
                            run += 1
                        else:
                            if run >= int(round(7.0 * SCALE)):
                                gaps_here.append((run / SCALE, (yp - run / 2.0) / SCALE))
                            run = 0
                    if run >= int(round(7.0 * SCALE)):
                        gaps_here.append((run / SCALE, (search_end - run / 2.0) / SCALE))
                    big_gaps = [g for g in gaps_here if g[0] >= 12.0]
                    chosen = max(big_gaps, key=lambda g: g[0]) if big_gaps else (max(gaps_here, key=lambda g: g[0]) if gaps_here else (0, 220.0))
                    # On p.230 (idx 229), check if there's prose between 190 and 329 — actually largest gap is 316..329.5 (13.5pt) which cleanly frames it!
                    fitem["y_bot"] = chosen[1]
                else:
                    fitem["y_bot"] = (page_figs[fi + 1]["y_top"] - 6.0) if fi + 1 < len(page_figs) else 754.0
            floating_figs[p_idx] = page_figs

        tp.close()
        page.close()

    doc.close()

    starts.sort(key=lambda x: (x[0], x[1], x[2]))
    ordered = []
    last_n = 0
    for s in starts:
        if s[3] == last_n + 1:
            ordered.append(s)
            last_n = s[3]
    assert len(ordered) == 137, f"Expected 137 solution starts, got {len(ordered)} (last={last_n})"

    # Save all 20 floating figures cleanly
    floating_by_prob: dict[int, list[dict]] = {}
    for p_idx, flist in floating_figs.items():
        img_p = sol_cache[p_idx][0]
        for fitem in flist:
            crop = crop_and_trim(img_p, (88.0, fitem["y_top"] - 5.0, 535.0, fitem["y_bot"]), pad_px=14)
            if crop is not None:
                pnum = fitem["prob_num"]
                idx_f = len(floating_by_prob.get(pnum, [])) + 1
                fname = f"p6_{pnum}_sol_fig.webp" if idx_f == 1 else f"p6_{pnum}_sol_fig_{idx_f}.webp"
                src = save_webp(crop, fname)
                floating_by_prob.setdefault(pnum, []).append({
                    "src": src,
                    "caption": f"官方解答附圖（Problem 6.{pnum}）",
                })

    slots = []
    for p_idx in range(206, 260):
        slots.append((p_idx, 0))
        slots.append((p_idx, 1))
    slot_index = {s: idx for idx, s in enumerate(slots)}

    sol_images: dict[int, list[dict]] = {}
    for idx_o, (p_idx, col, y_start, num) in enumerate(ordered):
        if idx_o + 1 < len(ordered):
            np_idx, ncol, ny_start, _ = ordered[idx_o + 1]
        else:
            np_idx, ncol, ny_start = 259, 1, 754.0

        s0 = slot_index[(p_idx, col)]
        s1 = slot_index[(np_idx, ncol)]

        imgs = []
        part_num = 1
        for si in range(s0, s1 + 1):
            sp_idx, scol = slots[si]
            y0 = (y_start - 4.0) if si == s0 else 53.0
            y1 = (ny_start - 5.0) if si == s1 else 754.0
            if y1 - y0 < 10.0:
                continue

            # Subtract any floating figures (top, middle, or bottom) on this page
            sub_ranges = [(y0, y1)]
            for fitem in floating_figs.get(sp_idx, []):
                fy0, fy1 = fitem["y_top"] - 5.0, fitem["y_bot"]
                next_ranges = []
                for ra, rb in sub_ranges:
                    if fy1 <= ra or fy0 >= rb:
                        next_ranges.append((ra, rb))
                    else:
                        if fy0 - ra >= 10.0:
                            next_ranges.append((ra, fy0 - 2.0))
                        if rb - fy1 >= 10.0:
                            next_ranges.append((fy1 + 2.0, rb))
                sub_ranges = next_ranges

            x0, x1 = (94.0, 313.0) if scol == 0 else (313.0, 542.0)
            for ra, rb in sub_ranges:
                crop = crop_and_trim(sol_cache[sp_idx][0], (x0, ra, x1, rb), pad_px=14)
                if crop is not None:
                    fname = f"p6_{num}_sol_{part_num}.webp" if part_num > 1 else f"p6_{num}_sol.webp"
                    src = save_webp(crop, fname)
                    cap_txt = f"官方解答手冊 6.{num}" + (f"（續 {part_num}）" if part_num > 1 else "")
                    imgs.append({"src": src, "caption": cap_txt})
                    part_num += 1

        # Append any floating bottom figures belonging to this problem
        for fobj in floating_by_prob.get(num, []):
            imgs.append(fobj)

        sol_images[num] = imgs

    return sol_images


def extract_worked_examples() -> list[dict]:
    """Extract all 12 Worked Examples (Example 6.1 - 6.12) splitting Problem vs Solution."""
    # Exact verified page/y-bounds (0-indexed PDF pages) from textbook inspection
    # Format: (num, section, title, prob_segments[(p_idx, y0, y1)], sol_segments[(p_idx, y0, y1)], extra_ref_figs)
    example_specs = [
        (1, "6.1", "MOSFET Amplifier VTC & Bias Point",
         [(391, 442, 548)], [(391, 548, 745), (392, 65, 745), (393, 95, 425)], [4]),
        (2, "6.1", "BJT Amplifier Gain & Swing",
         [(395, 168, 315)], [(395, 315, 745), (396, 65, 375)], [6]),
        (3, "6.2", "MOSFET Small-Signal Analysis",
         [(406, 622, 745), (407, 102, 725)], [(408, 114, 745), (409, 102, 745)], []),
        (4, "6.2", "BJT Small-Signal Hybrid-π Analysis",
         [(412, 324, 495), (412, 495, 725)], [(413, 102, 495)], []),
        (5, "6.3", "Common-Source (CS) Amplifier",
         [(425, 345, 730), (426, 102, 380)], [(426, 385, 745), (427, 102, 495)], []),
        (6, "6.3", "CS Amplifier with Source Resistance",
         [(427, 534, 745)], [(428, 102, 745), (429, 102, 735)], []),
        (7, "6.3", "Common-Base (CB) Amplifier",
         [(430, 86, 735)], [(431, 102, 745)], []),
        (8, "6.3", "Common-Emitter (CE) Amplifier",
         [(442, 84, 200)], [(442, 200, 745), (443, 102, 325)], []),
        (9, "6.3", "CE Amplifier with Emitter Resistance",
         [(450, 156, 250)], [(450, 250, 745), (451, 102, 270)], []),
        (10, "6.3", "Emitter Follower (CC) Amplifier",
         [(460, 635, 745), (461, 102, 195), (461, 195, 515)], [(461, 515, 745), (462, 102, 595)], []),
        (11, "6.4", "MOSFET Voltage-Divider Bias Design",
         [(468, 540, 665)], [(469, 102, 745), (470, 95, 535)], []),
        (12, "6.4", "BJT Voltage-Divider Bias Design",
         [(474, 232, 360)], [(474, 360, 745), (475, 102, 480)], []),
    ]

    # Refine split points using actual OCR "Solution" and end-of-example markers on each page
    doc = pdfium.PdfDocument(str(TB_PDF))
    needed_pages = set()
    for spec in example_specs:
        for seg in spec[3] + spec[4]:
            needed_pages.add(seg[0])

    # Auto-refine Solution Y and end-of-example Y where present in OCR
    refined_specs = []
    for num, sec, title, prob_segs, sol_segs, ref_figs in example_specs:
        # Check if first page of solution has explicit "Solution" heading
        first_sol_p = sol_segs[0][0]
        page = doc[first_sol_p]
        h = page.get_height()
        tp = page.get_textpage()
        txt = tp.get_text_range()
        sol_y = None
        for m in re.finditer(r"(?:^|\n)[ ]*Sol[ ]*ution\b", txt):
            pos = m.start() + (1 if txt[m.start()] == "\n" else 0)
            while pos < len(txt) and txt[pos] == " ":
                pos += 1
            l, b, r, t = tp.get_charbox(pos)
            if 60 <= l <= 150:
                sol_y = h - t
                break
        tp.close()
        page.close()

        # If Solution heading is on the same page as prob_segs[-1], split cleanly at sol_y!
        if sol_y is not None and prob_segs[-1][0] == first_sol_p and prob_segs[-1][1] < sol_y < 730:
            prob_segs = list(prob_segs)
            sol_segs = list(sol_segs)
            prob_segs[-1] = (first_sol_p, prob_segs[-1][1], sol_y - 4.0)
            sol_segs[0] = (first_sol_p, sol_y - 2.0, sol_segs[0][2])

        # Also check last page of sol_segs for next Exercise / Section / ■ marker
        last_sol_p, ls_y0, ls_y1 = sol_segs[-1]
        page = doc[last_sol_p]
        h = page.get_height()
        tp = page.get_textpage()
        txt = tp.get_text_range()
        stop_y = ls_y1
        for m in re.finditer(r"(?:^|\n)[ ]*(?:EXERCISES?|Section\s+6\.|6\.\d+\.\d+|D?\s*6\.\d+\s+[A-Z])", txt):
            pos = m.start() + (1 if txt[m.start()] == "\n" else 0)
            while pos < len(txt) and txt[pos] == " ":
                pos += 1
            l, b, r, t = tp.get_charbox(pos)
            cy = h - t
            if cy > ls_y0 + 25 and cy < stop_y:
                stop_y = cy - 8.0
        tp.close()
        page.close()
        sol_segs = list(sol_segs)
        sol_segs[-1] = (last_sol_p, ls_y0, stop_y)

        refined_specs.append((num, sec, title, prob_segs, sol_segs, ref_figs))

    # Extract OCR text of each example and render pages with strip_textbook_markups=True
    ex_cache = render_cached_pages(TB_PDF, sorted(needed_pages), strip_markups=True)

    examples = []
    for num, sec, title, prob_segs, sol_segs, ref_figs in refined_specs:
        prob_imgs = []
        for idx_p, (p_idx, y0, y1) in enumerate(prob_segs, 1):
            crop = crop_and_trim(ex_cache[p_idx][0], (46.0, y0, 566.0, y1), pad_px=14)
            if crop is not None:
                fname = f"ex6_{num}_prob_{idx_p}.webp" if idx_p > 1 else f"ex6_{num}_prob.webp"
                src = save_webp(crop, fname)
                cap = f"課本例題 Example 6.{num}" + (f"（續 {idx_p}）" if idx_p > 1 else "")
                prob_imgs.append({"src": src, "caption": cap})

        for rf in ref_figs:
            rf_path = OUT_DIR / f"ref_fig_6_{rf}.webp"
            if rf_path.exists():
                prob_imgs.append({"src": f"./assets/electronics-ch6/ref_fig_6_{rf}.webp", "caption": f"參考課本原圖 Figure 6.{rf}"})

        sol_imgs = []
        for idx_s, (p_idx, y0, y1) in enumerate(sol_segs, 1):
            crop = crop_and_trim(ex_cache[p_idx][0], (46.0, y0, 566.0, y1), pad_px=14)
            if crop is not None:
                fname = f"ex6_{num}_sol_{idx_s}.webp" if idx_s > 1 else f"ex6_{num}_sol.webp"
                src = save_webp(crop, fname)
                cap = f"課本例題解答 Example 6.{num}" + (f"（第 {idx_s} 頁）" if len(sol_segs) > 1 else "")
                sol_imgs.append({"src": src, "caption": cap})

        # Gather OCR text across involved pages for content authoring context
        ocr_parts = []
        for p_idx in sorted(set([s[0] for s in prob_segs + sol_segs])):
            tp = doc[p_idx].get_textpage()
            ocr_parts.append(tp.get_text_range())
            tp.close()

        examples.append({
            "id": f"ex6.{num}",
            "kind": "example",
            "number": f"6.{num}",
            "displayTitle": f"Example 6.{num}",
            "subtitle": title,
            "section": sec,
            "essential": True,
            "design": num in (1, 10, 11, 12),
            "difficulty": 0,
            "problemImages": prob_imgs,
            "solutionImages": sol_imgs,
            "ocrExcerpt": re.sub(r"\s+", " ", "\n".join(ocr_parts)).strip()[:2400],
        })

    doc.close()
    return examples


def main() -> None:
    print("Rendering Textbook p.490-512 with lossless markup removal...")
    tb_cache = render_cached_pages(TB_PDF, list(range(489, 512)), strip_markups=True)
    problems_map, fig_p_crops = extract_textbook_problems(tb_cache)
    print(f"Extracted {len(problems_map)} textbook problems and {sum(len(v) for v in fig_p_crops.values())} Figure P6.x crops.")

    print("Rendering Solution Manual p.207-260 (keeping vector schematics)...")
    sol_cache = render_cached_pages(SOL_PDF, list(range(206, 260)), strip_markups=False)
    sol_map = extract_solution_manual(sol_cache)
    print(f"Extracted {len(sol_map)} solution manual entries.")

    problems_list = []
    prob_errors = []
    for n in range(1, 138):
        p = problems_map[n]
        p["solutionImages"] = sol_map[n]
        if len(p["problemImages"]) == 0 or len(p["solutionImages"]) == 0:
            prob_errors.append((n, len(p["problemImages"]), len(p["solutionImages"])))
        problems_list.append(p)
    assert not prob_errors, f"Problems missing images (num, prob_cnt, sol_cnt): {prob_errors}"

    print("Extracting 12 Worked Examples (Example 6.1 - 6.12)...")
    examples_list = extract_worked_examples()
    ex_errors = []
    for ex in examples_list:
        if len(ex["problemImages"]) == 0 or len(ex["solutionImages"]) == 0:
            ex_errors.append((ex["id"], len(ex["problemImages"]), len(ex["solutionImages"])))
    assert not ex_errors, f"Examples missing images: {ex_errors}"

    manifest = {
        "problems": problems_list,
        "examples": examples_list,
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    all_imgs = list(OUT_DIR.glob("*.webp"))
    total_mb = sum(f.stat().st_size for f in all_imgs) / (1024 * 1024)
    print(f"Done! Wrote {MANIFEST_PATH} ({len(problems_list)} problems + {len(examples_list)} examples).")
    print(f"Total WebP files in {OUT_DIR}: {len(all_imgs)} ({total_mb:.2f} MB)")


if __name__ == "__main__":
    main()
