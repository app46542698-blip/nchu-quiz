import json
from pathlib import Path

ROOT_DIR = Path(r"c:\Users\acer\Desktop\大二期末急救")
SCRIPTS_DIR = ROOT_DIR / "scripts"

SUBJECT_CONFIGS = [
    {
        "id": "nutrition",
        "nameZh": "營養與保健",
        "nameEn": "Nutrition & Health Care (0530)",
        "rawFile": SCRIPTS_DIR / "raw_questions.json",
        "transDir": SCRIPTS_DIR / "translations",
        "weekOrder": [3, 4, 5, 6, 7, 9, 10, 11, 12, 14, 15],
        "expectedCount": 275,
    },
    {
        "id": "indian",
        "nameZh": "印度傳統保健法",
        "nameEn": "Indian Traditional Knowledge of Health and Healing (0517)",
        "rawFile": SCRIPTS_DIR / "raw_indian.json",
        "transDir": SCRIPTS_DIR / "translations_indian",
        "weekOrder": [2, 3, 4, 6, 7, 9, 10, 12, 14, 15],
        "expectedCount": 250,
    },
]


def build_subject(cfg: dict) -> dict:
    with open(cfg["rawFile"], "r", encoding="utf-8") as f:
        raw_questions = json.load(f)

    translations = {}
    for w in cfg["weekOrder"]:
        tpath = cfg["transDir"] / f"week_{w:02d}.json"
        if not tpath.exists():
            raise FileNotFoundError(f"Missing translation file: {tpath}")
        with open(tpath, "r", encoding="utf-8") as tf:
            tdata = json.load(tf)
        translations.update(tdata)

    merged = []
    weeks_meta_map = {}

    for q in raw_questions:
        qid = q["id"]
        if qid not in translations:
            raise KeyError(f"Missing translation for {qid}")
        tr = translations[qid]
        q_zh = (tr.get("questionZh") or "").strip()
        opts_zh = tr.get("optionsZh") or {}
        if not q_zh:
            raise ValueError(f"Empty questionZh for {qid}")
        for k in ("A", "B", "C", "D"):
            if not (opts_zh.get(k) or "").strip():
                raise ValueError(f"Empty optionsZh[{k}] for {qid}")

        item = {
            "id": qid,
            "week": q["week"],
            "num": q["num"],
            "weekTitleEn": q["weekTitleEn"],
            "weekTitleZh": q["weekTitleZh"],
            "question": q["question"],
            "questionZh": q_zh,
            "options": q["options"],
            "optionsZh": {k: opts_zh[k].strip() for k in ("A", "B", "C", "D")},
            "answer": q["answer"],
        }
        merged.append(item)

        w = q["week"]
        if w not in weeks_meta_map:
            weeks_meta_map[w] = {
                "week": w,
                "titleEn": q["weekTitleEn"],
                "titleZh": q["weekTitleZh"],
                "count": 0,
            }
        weeks_meta_map[w]["count"] += 1

    assert len(merged) == cfg["expectedCount"], (
        f"{cfg['id']} expected {cfg['expectedCount']} questions, got {len(merged)}"
    )

    return {
        "id": cfg["id"],
        "nameZh": cfg["nameZh"],
        "nameEn": cfg["nameEn"],
        "totalQuestions": len(merged),
        "quizSize": 50,
        "weeks": [weeks_meta_map[w] for w in cfg["weekOrder"]],
        "questions": merged,
    }


def main():
    subjects = {}
    order = []
    for cfg in SUBJECT_CONFIGS:
        subj = build_subject(cfg)
        subjects[cfg["id"]] = subj
        order.append(cfg["id"])
        print(f"OK {cfg['id']} ({cfg['nameZh']}): {subj['totalQuestions']} questions across {len(subj['weeks'])} weeks")

    payload = {
        "order": order,
        "subjects": subjects,
    }
    out_path = ROOT_DIR / "kumar" / "questions.js"
    js_content = (
        "// Auto-generated from scripts/raw_*.json and scripts/translations*/week_*.json\n"
        f"window.QUIZ_SUBJECTS = {json.dumps(payload, ensure_ascii=False, indent=2)};\n"
    )
    out_path.write_text(js_content, encoding="utf-8")
    total = sum(s["totalQuestions"] for s in subjects.values())
    print(f"\nSUCCESS: Built {out_path} with {len(order)} subjects and {total} total questions.")


if __name__ == "__main__":
    main()
