"""Re-extract the 4 mis-cropped in-chapter reference figures (Fig. 6.24, 6.54, 6.56, 6.58)
from the Sedra/Smith 8th Ed. textbook PDF using verified exact page & bounding-box coordinates.
"""

from __future__ import annotations

from extract_electronics_ch6_all import (
    TB_PDF,
    crop_and_trim,
    render_cached_pages,
    save_webp,
)

# (fig_num, p_idx_0based, (x0_pt, y0_pt, x1_pt, y1_pt))
FIX_SPECS = [
    (24, 421, (44.0, 562.0, 566.0, 755.0)),
    (54, 473, (44.0, 70.0, 566.0, 305.0)),
    (56, 477, (44.0, 70.0, 566.0, 302.0)),
    (58, 481, (44.0, 70.0, 566.0, 560.0)),
]


def main() -> None:
    pages_needed = sorted({p_idx for _, p_idx, _ in FIX_SPECS})
    cache = render_cached_pages(TB_PDF, pages_needed, strip_markups=True)
    for fig_num, p_idx, bbox in FIX_SPECS:
        img_p, _, _ = cache[p_idx]
        cropped = crop_and_trim(img_p, bbox, pad_px=14)
        assert cropped is not None, f"Empty crop for Fig. 6.{fig_num}"
        fname = f"ref_fig_6_{fig_num}.webp"
        save_webp(cropped, fname)
        print(f"Saved {fname}: {cropped.size}")


if __name__ == "__main__":
    main()
