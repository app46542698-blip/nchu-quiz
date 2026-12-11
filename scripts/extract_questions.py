import json
import os
import re
from pathlib import Path
import pdfplumber

SOURCE_DIR = Path(r"c:\Users\acer\Desktop\營養與保健")
ROOT_DIR = Path(r"c:\Users\acer\Desktop\大二期末急救")
SCRIPTS_DIR = ROOT_DIR / "scripts"
WEEKS_DIR = SCRIPTS_DIR / "weeks"

WEEK_META = {
    3: {"file": "WEEK-3_QUIZ_AN_INTRODUCTION_TO_HEALTH.pdf", "titleEn": "An Introduction to Health", "titleZh": "健康導論"},
    4: {"file": "WEEK-4_QUIZ_AN_INTRODUCTION_TO_NUTRION.pdf", "titleEn": "An Introduction to Nutrition", "titleZh": "營養學導論"},
    5: {"file": "WEEK-5_QUIZ_NUTRITION_AND_HEALTH_CARE_REQUIREMENTS_FOR_PRE_AND_POST_PREGNANCY.pdf", "titleEn": "Pre- & Post-Pregnancy Nutrition", "titleZh": "孕前與孕後營養照護"},
    6: {"file": "WEEK-6_QUIZ-HEALTH_CARE_AND_NUTRITIONAL_REQUIREMENTS_FOR_NEONATAL_TO_SCHOOL_CHILDRENS.pdf", "titleEn": "Neonatal to School-Age Children", "titleZh": "新生兒至學齡兒童營養"},
    7: {"file": "WEEK-7_QUIZ_HEALTH_CARE_AND_NUTRITIONAL_REQUIREMETS_FOR_ELDERELY.pdf", "titleEn": "Nutrition & Health Care of Elderly", "titleZh": "高齡者營養與健康照護"},
    9: {"file": "WEEK-9_QUIZ_GUT_HEALTH.pdf", "titleEn": "Gut Health", "titleZh": "腸道健康與微生物菌相"},
    10: {"file": "WEEK-10_QUIZ_FOOD_ALLERGIES.pdf", "titleEn": "Food Allergies", "titleZh": "食物過敏"},
    11: {"file": "WEEK-11_QUIZ_FOOD_INTOLERENCES.pdf", "titleEn": "Food Intolerances", "titleZh": "食物不耐症"},
    12: {"file": "WEEK-12_QUIZ_DIET_AN_DNUTRITIONAL_INTERVENTIONS_FOR_HEALTHY_AGING.pdf", "titleEn": "Diet & Healthy Aging", "titleZh": "健康老化飲食與營養介入"},
    14: {"file": "WEEK-14_QUIZ_DIET_AND_NUTRITION_FOR_HEALTHY_HEART.pdf", "titleEn": "Diet & Nutrition for Healthy Heart", "titleZh": "護心飲食與心血管營養"},
}

FOOTER_EXACT = {
    "NCHU | Nutrition and Health Care",
    "Introduction to Nutrition – MCQ Set",
    "Week 7 • Nutrition and Health Care of Elderly",
    "Prepared from the complete 34-page lecture document, including the text and visual figures/infographics.",
}

HEADER_PREFIXES = (
    "NUTRITION AND HEALTH CARE",
    "HEALTH AND NUTRITION",
    "Nutrition and Health Care (0530)",
    "Fall 2026",
    "QUIZ-WEEK-",
    "WEEK-",
    "WEEK ",
    "Week 14:",
    "HEALTHY AGING",
    "REQUIREMENTS FOR PRE-",
    "CHILDHOOD",
)


def clean_line(text: str) -> str:
    text = text.replace("\u00a0", " ").replace("\u2011", "-")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def join_wrapped_lines(lines: list[str]) -> str:
    out = ""
    for raw in lines:
        part = clean_line(raw)
        if not part:
            continue
        if not out:
            out = part
        elif (out.endswith("-") and not out.endswith(" -")) or out.endswith("—"):
            # Keep hyphen or em-dash joined cleanly without inserting a wrap space
            out = out + part
        else:
            out = out + " " + part
    return out


def is_header_or_footer(line: str, is_first_page: bool, idx_on_page: int) -> bool:
    if line in FOOTER_EXACT:
        return True
    if is_first_page and idx_on_page < 5:
        for pref in HEADER_PREFIXES:
            if line.startswith(pref):
                return True
    return False


def parse_answer_key(week: int, key_text: str) -> tuple[dict[int, str], dict[int, str]]:
    answers: dict[int, str] = {}
    key_notes: dict[int, str] = {}

    if week == 9:
        # Format: "1 A — Oral cavity..." with wrapped continuation lines
        current_q = None
        note_buf = []
        for raw in key_text.splitlines():
            line = clean_line(raw)
            if not line or line.lower().startswith("answer key") or line.lower().startswith("question "):
                continue
            m = re.match(r"^(\d{1,2})\s+([A-D])\s*[—–-]\s*(.+)$", line)
            if m:
                if current_q is not None:
                    key_notes[current_q] = join_wrapped_lines(note_buf)
                current_q = int(m.group(1))
                answers[current_q] = m.group(2)
                note_buf = [m.group(3)]
            elif current_q is not None:
                note_buf.append(line)
        if current_q is not None:
            key_notes[current_q] = join_wrapped_lines(note_buf)
        return answers, key_notes

    if week == 4:
        # Format: 3-column table "1 B 10 B 19 – A"
        for m in re.finditer(r"(\d{1,2})\s*(?:[–-]\s*)?([A-D])(?=\s|$)", key_text):
            answers[int(m.group(1))] = m.group(2)
        return answers, key_notes

    if week == 14:
        # Format: "1 A" per line
        for raw in key_text.splitlines():
            line = clean_line(raw)
            m = re.match(r"^(\d{1,2})\s+([A-D])$", line)
            if m:
                answers[int(m.group(1))] = m.group(2)
        return answers, key_notes

    # Default format: "1. B 2. A ..."
    for m in re.finditer(r"(\d{1,2})\.\s*([A-D])(?=\s|$)", key_text):
        answers[int(m.group(1))] = m.group(2)
    return answers, key_notes


def parse_standard_week(week: int, pdf: pdfplumber.PDF) -> tuple[list[dict], dict[int, str], dict[int, str]]:
    body_lines: list[str] = []
    key_lines: list[str] = []
    in_key = False

    for p_idx, page in enumerate(pdf.pages):
        raw_lines = (page.extract_text() or "").splitlines()
        for l_idx, raw in enumerate(raw_lines):
            line = clean_line(raw)
            if not line:
                continue
            if re.match(r"(?i)^answer\s+key$", line):
                in_key = True
                key_lines.append(line)
                continue
            if in_key:
                if line in FOOTER_EXACT:
                    continue
                key_lines.append(line)
            else:
                if is_header_or_footer(line, p_idx == 0, l_idx):
                    continue
                body_lines.append(line)

    questions = []
    cur_q = None
    cur_opt = None

    def flush_q():
        if cur_q is None:
            return
        questions.append({
            "num": cur_q["num"],
            "question": join_wrapped_lines(cur_q["q_lines"]),
            "options": {k: join_wrapped_lines(v) for k, v in cur_q["opts"].items()},
        })

    for line in body_lines:
        qm = re.match(r"^(\d{1,2})\.\s+(.+)$", line)
        if qm:
            flush_q()
            cur_q = {"num": int(qm.group(1)), "q_lines": [qm.group(2)], "opts": {"A": [], "B": [], "C": [], "D": []}}
            cur_opt = None
            continue
        om = re.match(r"^([A-D])\.\s+(.+)$", line)
        if om and cur_q is not None:
            cur_opt = om.group(1)
            cur_q["opts"][cur_opt].append(om.group(2))
            continue
        if cur_q is not None:
            if cur_opt is not None:
                cur_q["opts"][cur_opt].append(line)
            else:
                cur_q["q_lines"].append(line)

    flush_q()
    answers, key_notes = parse_answer_key(week, "\n".join(key_lines))
    return questions, answers, key_notes


def group_chars_into_lines(chars: list[dict]) -> list[dict]:
    # Group characters by vertical 'top' coordinate within 3pt tolerance
    sorted_chars = sorted(chars, key=lambda c: (round(c["top"], 1), c["x0"]))
    lines = []
    for ch in sorted_chars:
        if not lines or abs(ch["top"] - lines[-1]["top"]) > 3.0:
            lines.append({"top": ch["top"], "chars": [ch]})
        else:
            lines[-1]["chars"].append(ch)
    result = []
    for ln in lines:
        chs = sorted(ln["chars"], key=lambda c: c["x0"])
        text_parts = []
        prev_x1 = None
        for c in chs:
            if prev_x1 is not None and (c["x0"] - prev_x1) > 1.8:
                text_parts.append(" ")
            text_parts.append(c["text"])
            prev_x1 = c["x1"]
        text = clean_line("".join(text_parts))
        if not text:
            continue
        bold_chars = sum(1 for c in chs if "Bold" in c.get("fontname", "") and c["text"].strip())
        total_chars = sum(1 for c in chs if c["text"].strip())
        is_bold = total_chars > 0 and (bold_chars / total_chars) > 0.7
        result.append({"top": ln["top"], "text": text, "is_bold": is_bold})
    return result


def parse_week7(pdf: pdfplumber.PDF) -> tuple[list[dict], dict[int, str], dict[int, str]]:
    # Week 7 options lack A./B./C./D. prefixes; use bold question lines + option line spacing.
    all_lines = []
    key_lines = []
    in_key = False

    for p_idx, page in enumerate(pdf.pages):
        raw_text_lines = (page.extract_text() or "").splitlines()
        if any(re.match(r"(?i)^answer\s+key$", clean_line(l)) for l in raw_text_lines):
            in_key = True
            for raw in raw_text_lines:
                line = clean_line(raw)
                if line and line not in FOOTER_EXACT:
                    key_lines.append(line)
            continue

        geom_lines = group_chars_into_lines(page.chars)
        for l_idx, gl in enumerate(geom_lines):
            txt = gl["text"]
            if txt in FOOTER_EXACT:
                continue
            if p_idx == 0 and (txt.startswith("NUTRITION AND HEALTH CARE") or txt.startswith("WEEK-7:")):
                continue
            all_lines.append({"page": p_idx, "top": gl["top"], "text": txt, "is_bold": gl["is_bold"]})

    # Group into questions by bold numbered start
    raw_qs = []
    cur = None
    for gl in all_lines:
        qm = re.match(r"^(\d{1,2})\.\s+(.+)$", gl["text"])
        if qm and gl["is_bold"]:
            if cur is not None:
                raw_qs.append(cur)
            cur = {"num": int(qm.group(1)), "q_lines": [qm.group(2)], "opt_lines": []}
        elif cur is not None:
            if gl["is_bold"] and not cur["opt_lines"]:
                cur["q_lines"].append(gl["text"])
            else:
                cur["opt_lines"].append(gl)
    if cur is not None:
        raw_qs.append(cur)

    questions = []
    for rq in raw_qs:
        ol = rq["opt_lines"]
        # Determine option blocks: if len == 4, one line each; if > 4, split on gaps or larger top deltas.
        if len(ol) == 4:
            blocks = [[x["text"]] for x in ol]
        else:
            # Compute vertical gaps between consecutive option lines on the same page
            gaps = []
            for i in range(1, len(ol)):
                if ol[i]["page"] != ol[i - 1]["page"]:
                    gaps.append((999.0, i))
                else:
                    gaps.append((ol[i]["top"] - ol[i - 1]["top"], i))
            # Pick the 3 largest gaps to split into 4 blocks, OR check standard single-line vs wrapped gap
            # Let's check actual deltas: single-line option spacing vs wrapped-line spacing
            same_page_deltas = sorted(g for g, _ in gaps if g < 500)
            # In Week 7, wrapped line spacing is smaller (~13-14pt) vs option-to-option spacing (~16-18pt)
            # Splitting at the 3 largest gaps guarantees exact 4 blocks if no single-line option wraps weirdly
            # Wait: what if a 2-line option wraps across a page break? Check page break!
            top3_indices = sorted([idx for _, idx in sorted(gaps, key=lambda x: (-x[0], x[1]))[:3]])
            blocks = []
            prev = 0
            for idx in top3_indices:
                blocks.append([x["text"] for x in ol[prev:idx]])
                prev = idx
            blocks.append([x["text"] for x in ol[prev:]])

        if len(blocks) != 4:
            raise ValueError(f"Week 7 Q{rq['num']} produced {len(blocks)} option blocks: {blocks}")

        questions.append({
            "num": rq["num"],
            "question": join_wrapped_lines(rq["q_lines"]),
            "options": {
                "A": join_wrapped_lines(blocks[0]),
                "B": join_wrapped_lines(blocks[1]),
                "C": join_wrapped_lines(blocks[2]),
                "D": join_wrapped_lines(blocks[3]),
            },
        })

    answers, key_notes = parse_answer_key(7, "\n".join(key_lines))
    return questions, answers, key_notes


def main():
    SCRIPTS_DIR.mkdir(parents=True, exist_ok=True)
    WEEKS_DIR.mkdir(parents=True, exist_ok=True)

    all_questions = []
    for week in sorted(WEEK_META.keys()):
        meta = WEEK_META[week]
        pdf_path = SOURCE_DIR / meta["file"]
        with pdfplumber.open(pdf_path) as pdf:
            if week == 7:
                qs, answers, key_notes = parse_week7(pdf)
            else:
                qs, answers, key_notes = parse_standard_week(week, pdf)

        assert len(qs) == 25, f"Week {week} expected 25 questions, got {len(qs)}"
        assert len(answers) == 25, f"Week {week} expected 25 answers, got {len(answers)}"

        week_items = []
        for q in qs:
            num = q["num"]
            ans = answers.get(num)
            assert ans in {"A", "B", "C", "D"}, f"Week {week} Q{num} invalid answer: {ans}"
            assert q["question"], f"Week {week} Q{num} empty question"
            for opt_k in ("A", "B", "C", "D"):
                val = q["options"][opt_k]
                assert val, f"Week {week} Q{num} empty option {opt_k}"
                assert "\ufffd" not in val, f"Week {week} Q{num} replacement char in {opt_k}"
                assert not re.search(r"\b[A-D]\.\s+", val), f"Week {week} Q{num} opt {opt_k} leaked next opt: {val}"

            # Cross-check Week 9 key notes against chosen option text
            if week == 9 and num in key_notes:
                opt_text = q["options"][ans].lower()
                note_prefix = key_notes[num][:18].lower()
                assert note_prefix in opt_text or opt_text[:18] in key_notes[num].lower(), (
                    f"Week 9 Q{num} answer text mismatch: key='{key_notes[num]}' vs opt {ans}='{q['options'][ans]}'"
                )

            item = {
                "id": f"w{week:02d}_q{num:02d}",
                "week": week,
                "num": num,
                "weekTitleEn": meta["titleEn"],
                "weekTitleZh": meta["titleZh"],
                "question": q["question"],
                "options": q["options"],
                "answer": ans,
            }
            all_questions.append(item)
            week_items.append(item)

        with open(WEEKS_DIR / f"week_{week:02d}.json", "w", encoding="utf-8") as wf:
            json.dump(week_items, wf, ensure_ascii=False, indent=2)
        print(f"OK Week {week:02d}: 25 questions, 25 answers verified ({meta['titleEn']})")

    assert len(all_questions) == 250, f"Expected 250 questions, got {len(all_questions)}"
    with open(SCRIPTS_DIR / "raw_questions.json", "w", encoding="utf-8") as f:
        json.dump(all_questions, f, ensure_ascii=False, indent=2)
    print("\nSUCCESS: Extracted and verified 250 questions -> scripts/raw_questions.json")


if __name__ == "__main__":
    main()
