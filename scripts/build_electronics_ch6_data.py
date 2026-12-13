"""Merge scripts/ch6_manifest.json + scripts/ch6_content/batch_01..10.json + formulaSheet into electronics-ch6-data.js."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
APP_DIR = ROOT_DIR / "electronics-ch6"
MANIFEST_PATH = ROOT_DIR / "scripts" / "ch6_manifest.json"
CONTENT_DIR = ROOT_DIR / "scripts" / "ch6_content"
EN_TEXT_DIR = ROOT_DIR / "scripts" / "ch6_en_text"
MIDTERM1_PATH = ROOT_DIR / "scripts" / "midterm1_data.json"
OUT_JS_PATH = APP_DIR / "electronics-ch6-data.js"
EXAMPLE_DIAGRAM_FILES = {
    "ex6_3_prob_2.webp",
    "ex6_4_prob_2.webp",
    "ex6_5_prob_2.webp",
    "ex6_7_prob.webp",
    "ex6_10_prob_3.webp",
}

SECTIONS = [
    {"id": "6.1", "code": "6.1", "title": "Basic Principles", "zhTitle": "基本放大原理", "range": [1, 22]},
    {"id": "6.2", "code": "6.2", "title": "Small-Signal Operation and Models", "zhTitle": "小訊號操作與等效模型", "range": [23, 57]},
    {"id": "6.3", "code": "6.3", "title": "Basic Configurations", "zhTitle": "基本放大組態（CS/CE, CG/CB, Follower）", "range": [58, 90]},
    {"id": "6.4", "code": "6.4", "title": "Biasing", "zhTitle": "偏壓電路設計與穩定度", "range": [91, 115]},
    {"id": "6.5", "code": "6.5", "title": "Discrete-Circuit Amplifiers", "zhTitle": "離散元件放大器與頻寬概念", "range": [116, 137]},
]

FORMULA_SHEET = {
    "tabs": [
        {
            "id": "mos-params",
            "label": "MOSFET 小訊號參數",
            "note": "適用飽和區（Saturation）：v_DS ≥ v_GS − V_t = V_OV，預設 r_o = |V_A| / I_D = 1 / (λ I_D)",
            "cards": [
                {
                    "title": "轉導 g_m 三種等價寫法（必背）",
                    "rows": [
                        ["已知 W/L 與 V_OV", "g_m = k_n' (W/L) V_OV"],
                        ["已知 W/L 與 I_D", "g_m = √(2 k_n' (W/L) I_D)"],
                        ["已知 I_D 與 V_OV（最常用於比例與直覺判斷）", "g_m = 2 I_D / V_OV"],
                    ],
                },
                {
                    "title": "小訊號模型關鍵參數",
                    "rows": [
                        ["輸出電阻 r_o", "r_o = |V_A| / I_D = 1 / (λ I_D)"],
                        ["本質增益（Intrinsic Gain）A_0", "A_0 = g_m r_o = 2 |V_A| / V_OV"],
                        ["T 模型源極電阻", "1 / g_m（看入 Source 端，Gate 接地時）"],
                        ["R_in（從 Gate 看入）", "∞（低／中頻忽略寄生電容）"],
                    ],
                },
            ],
        },
        {
            "id": "bjt-params",
            "label": "BJT 小訊號參數",
            "note": "適用主動區（Active Mode）：室溫下通常取 V_T ≈ 25 mV，α = β / (β + 1)",
            "cards": [
                {
                    "title": "Hybrid-π 與 T 模型核心參數",
                    "rows": [
                        ["轉導 g_m", "g_m = I_C / V_T（例：I_C = 1 mA → g_m = 40 mA/V）"],
                        ["基極輸入電阻 r_π", "r_π = β / g_m = V_T / I_B"],
                        ["射極電阻 r_e", "r_e = V_T / I_E = α / g_m ≈ 1 / g_m"],
                        ["換算關係", "r_π = (β + 1) r_e ， g_m r_π = β"],
                        ["輸出電阻 r_o", "r_o = |V_A| / I_C"],
                        ["本質增益 A_0", "A_0 = g_m r_o = |V_A| / V_T"],
                    ],
                },
                {
                    "title": "射極含電阻 R_e 反射法則（Reflection Rule）",
                    "rows": [
                        ["從 Base 端看入總電阻", "R_ib = (β + 1)(r_e + R_e) = r_π + (β + 1) R_e"],
                        ["從 Emitter 端往 Base 看回", "R_ie = r_e + R_sig / (β + 1)"],
                    ],
                },
            ],
        },
        {
            "id": "mos-configs",
            "label": "MOSFET 四大組態總表 (Table 6.4)",
            "note": "符號約定：R_sig 為訊號源內阻，R_D 為汲極偏壓/負載電阻，R_L 為外接負載；總整體增益 G_v = [R_in / (R_in + R_sig)] · A_vo · [R_L / (R_L + R_o)]。",
            "table": {
                "headers": ["組態", "R_in", "無載增益 A_vo", "R_o（不含 R_L）", "整體增益 G_v（含 R_sig, R_L）"],
                "rows": [
                    ["Common-Source (CS)", "∞", "−g_m (R_D ∥ r_o)", "R_D ∥ r_o", "−g_m (R_D ∥ R_L ∥ r_o)"],
                    ["CS + R_s（源極退化，r_o→∞）", "∞", "−(g_m R_D) / (1 + g_m R_s)", "R_D", "−[g_m (R_D ∥ R_L)] / (1 + g_m R_s)"],
                    ["Common-Gate (CG，r_o→∞)", "1 / g_m", "g_m R_D", "R_D", "[1 / (1 + g_m R_sig)] · g_m (R_D ∥ R_L)"],
                    ["Source Follower (CD)", "∞", "r_o / (r_o + 1/g_m) ≈ 1", "(1 / g_m) ∥ r_o", "(R_L ∥ r_o) / [(R_L ∥ r_o) + 1/g_m]"],
                ],
            },
        },
        {
            "id": "bjt-configs",
            "label": "BJT 四大組態總表 (Table 6.5)",
            "note": "當有射極退化電阻 R_e 時，可用反射法則或 T 模型快速計算；若考慮 r_o 且有 R_e，輸出電阻約為 R_o ≈ R_C ∥ [r_o (1 + g_m (R_e ∥ r_π))]。",
            "table": {
                "headers": ["組態", "R_in", "無載增益 A_vo", "R_o（不含 R_L）", "關鍵特性"],
                "rows": [
                    ["Common-Emitter (CE)", "r_π", "−g_m (R_C ∥ r_o)", "R_C ∥ r_o", "高電壓增益、反相、中等 R_in"],
                    ["CE + R_e（射極退化，r_o→∞）", "(β + 1)(r_e + R_e)", "−(α R_C) / (r_e + R_e) ≈ −g_m R_C / (1 + g_m R_e)", "R_C", "R_in 放大 (β+1) 倍、線性度提升"],
                    ["Common-Base (CB，r_o→∞)", "r_e", "g_m R_C", "R_C", "極低 R_in (r_e)、同相高增益、高頻極佳"],
                    ["Emitter Follower (CC)", "(β + 1)(r_e + R_L ∥ r_o)", "R_L' / (R_L' + r_e) ≈ 1", "r_e + R_sig / (β + 1)", "高 R_in、極低 R_o、電壓緩衝器"],
                ],
            },
        },
        {
            "id": "bias-swing",
            "label": "偏壓與輸出擺幅公式",
            "note": "Section 6.1 & 6.4 考前最常考：最大增益、工作點擺幅與不失真條件。",
            "cards": [
                {
                    "title": "Section 6.1 基本放大器增益與擺幅",
                    "rows": [
                        ["MOSFET V_DS 飽和邊界 (點 B)", "v_DS ≥ v_GS − V_t = V_OV"],
                        ["MOSFET 基本 CS 電壓增益", "A_v = −k_n V_OV R_D = −2(V_DD − V_DS) / V_OV"],
                        ["MOSFET 最大小訊號輸入條件", "v̂_gs ≪ 2 V_OV（小訊號線性近似）"],
                        ["BJT 基本 CE 電壓增益", "A_v = −I_C R_C / V_T = −(V_CC − V_CE) / V_T"],
                        ["BJT 主動區邊界", "V_CE ≥ V_CE,sat ≈ 0.3 V"],
                        ["BJT 小訊號線性輸入條件", "v̂_be ≪ V_T（通常要求 ≤ 5 mV ~ 10 mV）"],
                    ],
                },
                {
                    "title": "Section 6.4 經典四電阻分壓偏壓設計準則",
                    "rows": [
                        ["BJT 射極穩定度法則", "V_E ≈ (1/3) V_CC ， V_CE ≈ (1/3) V_CC ， I_C R_C ≈ (1/3) V_CC"],
                        ["BJT 基極分壓電流條件", "R_B = R_1 ∥ R_2 ≪ (β + 1) R_E（通常取 I_div ≈ 0.1 I_E ~ I_E）"],
                        ["雙電源固定射極電流偏壓", "I_E = (V_EE − V_BE) / (R_E + R_B / (β + 1))"],
                    ],
                },
            ],
        },
        {
            "id": "midterm1-diode",
            "label": "期中一：二極體與 PN 接面",
            "note": "115-1 許恒銘老師第一次段考重點：定壓降二極體截波/整流、Zener 穩壓器、PN 接面空乏/擴散電容與逆向飽和電流。",
            "cards": [
                {
                    "title": "二極體定壓降模型、截波與 Zener 穩壓",
                    "rows": [
                        ["並聯/串聯截波導通判準", "先算截止端電壓：V_A − V_K ≥ V_D (0.7 V 或 0.8 V) 則導通並鉗住"],
                        ["半波整流零平均三角波（峰對峰 V_pp）", "V_p = V_pp / 2 ， V_out,avg = (V_p − V_D)^2 / (4 V_p) （6 Vpp 得 529/1200 V）"],
                        ["Zener 並聯穩壓操作條件", "I_Z = I_S − I_L > 0 ； 臨界負載 R_L,crit = V_Z / I_S （需 R_L ≥ R_L,crit）"],
                        ["Zener 含內阻 R_z 輸出電壓", "V_out = V_Z0 + I_Z R_z （聯立 KCL：I_Z = (V_S − V_out)/R_S − V_out/R_L）"],
                    ],
                },
                {
                    "title": "PN 接面物理、小訊號電容與逆向飽和電流",
                    "rows": [
                        ["愛因斯坦關係式（Einstein Relation）", "D_n / μ_n = D_p / μ_p = k_B T / q = V_T"],
                        ["接面內建電位（Built-in Voltage）", "V_o = V_T ln(N_A N_D / n_i^2)"],
                        ["空乏區兩側寬度與電荷", "x_p = W N_D/(N_A+N_D) ， x_n = W N_A/(N_A+N_D) ， |Q_J| = qAW N_A N_D/(N_A+N_D)"],
                        ["逆偏空乏電容與順偏擴散電容", "C_j = ε_s A / W(V_R) ， C_d = τ_T I_F / (n V_T) （n=1 時為 τ_T I_F / V_T）"],
                        ["逆向飽和電流（均勻摻雜）", "I_S = q A_pn n_i^2 [ D_p/(L_p N_D) + D_n/(L_n N_A) ] ， L_p = √(D_p τ_p0)"],
                    ],
                },
            ],
        },
    ]
}


def load_all_batches() -> dict[str, dict]:
    merged: dict[str, dict] = {}
    for p in sorted(CONTENT_DIR.glob("batch_*.json")):
        data = json.loads(p.read_text("utf-8"))
        for k, v in data.items():
            assert k not in merged, f"Duplicate item key {k} in {p.name}"
            merged[k] = v
    return merged


def load_all_en_texts() -> dict[str, str]:
    merged: dict[str, str] = {}
    for p in sorted(EN_TEXT_DIR.glob("batch_*.json")):
        raw = p.read_text("utf-8").strip()
        if raw.startswith("```"):
            raw = re.sub(r"^```(?:json)?\s*", "", raw)
            raw = re.sub(r"\s*```$", "", raw)
        data = json.loads(raw)
        for k, v in data.items():
            assert k not in merged, f"Duplicate enProblem key {k} in {p.name}"
            assert isinstance(v, str) and v.strip(), f"Empty enProblem for {k} in {p.name}"
            assert "$" not in v, f"Found '$' character in enProblem for {k} in {p.name}"
            merged[k] = v.strip()
    return merged


def split_problem_images(base: dict) -> tuple[list[dict], list[dict]]:
    diagram_images: list[dict] = []
    raw_problem_images: list[dict] = []
    for img in base["problemImages"]:
        fname = img["src"].split("/")[-1]
        is_diagram = fname.startswith("fig_p6_") or fname.startswith("ref_fig_6_") or (
            base["kind"] == "example" and fname in EXAMPLE_DIAGRAM_FILES
        )
        if is_diagram:
            diagram_images.append(img)
        else:
            raw_problem_images.append(img)
    return diagram_images, raw_problem_images


def merge_item(base: dict, authored: dict, en_problem: str) -> dict:
    # Verify all image paths exist and are non-empty
    for img in base["problemImages"] + base["solutionImages"]:
        rel = img["src"].lstrip("./")
        fpath = APP_DIR / rel
        assert fpath.exists() and fpath.stat().st_size > 0, f"Missing/empty image {fpath} for {base['id']}"

    zh_trans = authored["zhTranslation"].strip()
    zh_hint = authored["zhHint"].strip()
    en_clean = en_problem.strip()
    guide = authored["zhGuide"]
    assert zh_trans and zh_hint and en_clean
    assert guide["concept"].strip() and len(guide["steps"]) >= 1 and len(guide["pitfalls"]) >= 1 and guide["finalAnswer"].strip()

    # Check zero raw LaTeX '$' leakage
    serialized = json.dumps(authored, ensure_ascii=False)
    assert "$" not in serialized, f"Found '$' character in authored content for {base['id']}"
    assert "$" not in en_clean, f"Found '$' character in enProblem for {base['id']}"

    diagram_images, raw_problem_images = split_problem_images(base)

    out = {
        "id": base["id"],
        "kind": base["kind"],
        "number": base["number"],
        "section": base["section"],
        "ready": True,
        "essential": bool(base["essential"]),
        "design": bool(base["design"]),
        "difficulty": int(base["difficulty"]),
        "devices": authored["devices"],
        "topics": authored["topics"],
        "keywords": authored["keywords"],
        "enProblem": en_clean,
        "diagramImages": diagram_images,
        "rawProblemImages": raw_problem_images,
        "problemImages": base["problemImages"],
        "solutionImages": base["solutionImages"],
        "zhTranslation": zh_trans,
        "zhHint": zh_hint,
        "zhGuide": guide,
    }
    if base["kind"] == "example":
        out["displayTitle"] = base["displayTitle"]
        out["subtitle"] = base["subtitle"]
    return out


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text("utf-8"))
    authored_map = load_all_batches()
    en_text_map = load_all_en_texts()

    problems = []
    for base in manifest["problems"]:
        assert base["id"] in authored_map, f"Missing authored content for {base['id']}"
        assert base["id"] in en_text_map, f"Missing enProblem for {base['id']}"
        problems.append(merge_item(base, authored_map[base["id"]], en_text_map[base["id"]]))

    examples = []
    for base in manifest["examples"]:
        assert base["id"] in authored_map, f"Missing authored content for {base['id']}"
        assert base["id"] in en_text_map, f"Missing enProblem for {base['id']}"
        examples.append(merge_item(base, authored_map[base["id"]], en_text_map[base["id"]]))

    midterm1_items = []
    if MIDTERM1_PATH.exists():
        m1_raw = MIDTERM1_PATH.read_text("utf-8")
        assert "$" not in m1_raw, "Found '$' character in midterm1_data.json"
        midterm1_items = json.loads(m1_raw)
        for item in midterm1_items:
            all_imgs = list(item["problemImages"] + item["diagramImages"] + item["rawProblemImages"] + item["solutionImages"])
            for sub in item.get("subparts", []):
                all_imgs.extend(sub.get("diagramImages", []))
                all_imgs.extend(sub.get("solutionImages", []))
            for img in all_imgs:
                rel = img["src"].lstrip("./")
                fpath = APP_DIR / rel
                assert fpath.exists() and fpath.stat().st_size > 0, f"Missing/empty image {fpath} for {item['id']}"

    assert len(problems) == 137, f"Expected 137 problems, got {len(problems)}"
    assert len(examples) == 12, f"Expected 12 examples, got {len(examples)}"

    payload = {
        "meta": {
            "title": "電子學 Ch.6 期末複習｜Transistor Amplifiers",
            "textbook": "Sedra / Smith Microelectronic Circuits 8th Ed.",
            "prototype": False,
            "defaultId": "p6.1",
        },
        "sections": SECTIONS,
        "problems": problems,
        "examples": examples,
        "midterm1": midterm1_items,
        "formulaSheet": FORMULA_SHEET,
    }

    js_text = (
        "/* Sedra/Smith Microelectronic Circuits 8th Ed. — Chapter 6 & Midterm 1 Study Data */\n"
        "window.ELECTRONICS_CH6_DATA = "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n"
    )
    OUT_JS_PATH.write_text(js_text, encoding="utf-8")

    # Verify all referenced images in assets/electronics-ch6/
    referenced = set()
    for item in problems + examples + midterm1_items:
        for img in item["problemImages"] + item["diagramImages"] + item["rawProblemImages"] + item["solutionImages"]:
            referenced.add(img["src"].split("/")[-1])
        for sub in item.get("subparts", []):
            for img in sub.get("diagramImages", []) + sub.get("solutionImages", []):
                referenced.add(img["src"].split("/")[-1])
    total_bytes = sum((APP_DIR / "assets" / "electronics-ch6" / f).stat().st_size for f in referenced)
    print(
        f"Built {OUT_JS_PATH.name}: {len(problems)} problems + {len(examples)} examples + "
        f"{len(midterm1_items)} midterm1 = {len(problems) + len(examples) + len(midterm1_items)} items (all ready=true)."
    )
    print(f"Referenced images verified: {len(referenced)} files ({total_bytes / (1024 * 1024):.2f} MB).")


if __name__ == "__main__":
    main()
