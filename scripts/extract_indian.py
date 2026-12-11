import json
import re
from pathlib import Path
import pdfplumber

SOURCE_DIR = Path(r"C:\Users\acer\Desktop\印度傳統保健法")
ROOT_DIR = Path(r"c:\Users\acer\Desktop\大二期末急救")
SCRIPTS_DIR = ROOT_DIR / "scripts"
WEEKS_DIR = SCRIPTS_DIR / "weeks_indian"

WEEK_META = {
    2: {"file": "WEEK-2_QUIZZ_AN_OVERVIEW_OF_INDIAN_MEDICAL_SYSTEM.pdf", "titleEn": "An Overview of Indian Medical System", "titleZh": "印度醫學體系概論"},
    3: {"file": "WEEK-3_QUIZ_AYURVEDA-I.pdf", "titleEn": "An Introduction to Ayurveda (Part I)", "titleZh": "阿育吠陀導論（一）"},
    4: {"file": "WEEK-4_QUIZ-AN_INTRODUCTION_TO_AYURVEDA-II.pdf", "titleEn": "An Introduction to Ayurveda (Part II)", "titleZh": "阿育吠陀導論（二）"},
    6: {"file": "WEEK-6_QUIZ-AN_INTRODUCTION_TO_AYURVEDA-III.pdf", "titleEn": "An Introduction to Ayurveda (Part III)", "titleZh": "阿育吠陀導論（三）"},
    7: {"file": "WEEK-7_QUIZ-AN_INTRODUCTION_TO_SIDDHA-I.pdf", "titleEn": "An Introduction to Siddha (Part I)", "titleZh": "悉達醫學導論（一）"},
    9: {"file": "WEEK-9_QUIZ_AN_INTRODUCTION_TO_SIDDHA-II.pdf", "titleEn": "An Introduction to Siddha (Part II)", "titleZh": "悉達醫學導論（二）"},
    10: {"file": "WEEK-10_QUIZ_AN_INTRODUCTION_TO_UNNANI-I.pdf", "titleEn": "An Introduction to Unani (Part I)", "titleZh": "尤那尼醫學導論（一）"},
    12: {"file": "WEEK-12_QUIZ_UNANI-II.pdf", "titleEn": "An Introduction to Unani (Part II)", "titleZh": "尤那尼醫學導論（二）"},
    14: {"file": "WEEK-14_QUIZ-AN_INTRODUCTION_TO_HOMEOPATHY-I.pdf", "titleEn": "An Introduction to Homeopathy (Part I)", "titleZh": "順勢療法導論（一）"},
}

FOOTER_EXACT = {
    "National Chung Hsing University • Teaching material",
    "Week 5 – Introduction to Ayurveda (Part-II)",
    "Introduction to Ayurveda – Part III | MCQ Assessment",
    "Prepared from the attached course document.",
}

HEADER_PREFIXES = (
    "INDIAN TRADITIONAL KNOWLEDGE OF HEALTH AND",
    "HEALING",
    "Indian Traditional Knowledge of Health and Healing",
    "印度傳統保健法",
    "QUIZZ-PRACTICE",
    "WEEK-",
    "WEEK ",
)


def clean_line(text: str) -> str:
    text = text.replace("\u00a0", " ").replace("\u2011", "-")
    return re.sub(r"\s+", " ", text).strip()


def join_wrapped_lines(lines: list[str]) -> str:
    out = ""
    for raw in lines:
        part = clean_line(raw)
        if not part:
            continue
        if not out:
            out = part
        elif (out.endswith("-") and not out.endswith(" -")) or out.endswith("—"):
            out = out + part
        else:
            out = out + " " + part
    return out


def is_header_or_footer(line: str, is_first_page: bool, idx_on_page: int) -> bool:
    if line in FOOTER_EXACT:
        return True
    if is_first_page and idx_on_page < 6:
        for pref in HEADER_PREFIXES:
            if line.startswith(pref):
                return True
    return False


def parse_answer_key(week: int, key_text: str) -> tuple[dict[int, str], dict[int, str]]:
    answers: dict[int, str] = {}
    key_notes: dict[int, str] = {}

    if week == 2:
        for raw in key_text.splitlines():
            line = clean_line(raw)
            m = re.match(r"^(\d{1,2})\.\s*([A-D])\s*[–—-]\s*(.+)$", line)
            if m:
                q_num = int(m.group(1))
                answers[q_num] = m.group(2)
                key_notes[q_num] = m.group(3).strip()
        return answers, key_notes

    if week in (3, 4):
        # 3-column tables: "1 A 10 D 19 / A" or "1 B 10 B 19. B"
        for m in re.finditer(r"(\d{1,2})\.?\s*(?:/\s*)?([A-D])(?=\s|$)", key_text):
            answers[int(m.group(1))] = m.group(2)
        return answers, key_notes

    if week == 6:
        # Table: "1 A. Doctor, medicine, nurse, 4" with wrapped lines
        for raw in key_text.splitlines():
            line = clean_line(raw)
            m = re.match(r"^(\d{1,2})\s+([A-D])\.\s+(.+)$", line)
            if m:
                q_num = int(m.group(1))
                answers[q_num] = m.group(2)
                # strip trailing slide page reference like "4" or "10–12"
                note = re.sub(r"\s+\d+(?:[–-]\d+)?$", "", m.group(3)).strip()
                key_notes[q_num] = note
        return answers, key_notes

    if week == 9:
        # "01 | A 06 | C ..."
        for m in re.finditer(r"(\d{1,2})\s*\|\s*([A-D])(?=\s|$)", key_text):
            answers[int(m.group(1))] = m.group(2)
        return answers, key_notes

    # Default (Week 7, 10, 12, 14): "1. B 2. B ..."
    for m in re.finditer(r"(\d{1,2})\.\s*([A-D])(?=\s|$)", key_text):
        answers[int(m.group(1))] = m.group(2)
    return answers, key_notes


def parse_week_pdf(week: int, pdf: pdfplumber.PDF) -> tuple[list[dict], dict[int, str], dict[int, str]]:
    body_lines: list[str] = []
    key_lines: list[str] = []
    in_key = False

    for p_idx, page in enumerate(pdf.pages):
        raw_lines = (page.extract_text() or "").splitlines()
        for l_idx, raw in enumerate(raw_lines):
            line = clean_line(raw)
            if not line:
                continue
            if re.match(r"(?i)^(?:answer\s+key|correct\s+answers)$", line):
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


def main():
    SCRIPTS_DIR.mkdir(parents=True, exist_ok=True)
    WEEKS_DIR.mkdir(parents=True, exist_ok=True)

    all_questions = []
    for week in sorted(WEEK_META.keys()):
        meta = WEEK_META[week]
        pdf_path = SOURCE_DIR / meta["file"]
        with pdfplumber.open(pdf_path) as pdf:
            qs, answers, key_notes = parse_week_pdf(week, pdf)

        assert len(qs) == 25, f"Week {week} expected 25 questions, got {len(qs)}"
        assert len(answers) == 25, f"Week {week} expected 25 answers, got {len(answers)} -> {answers}"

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
                assert not re.search(r"(?:^|\s)[A-D]\.\s+", val), f"Week {week} Q{num} opt {opt_k} leaked next opt: {val}"

            # Cross-check Week 2 and Week 6 key notes against chosen option text
            if num in key_notes and key_notes[num]:
                opt_text = q["options"][ans].lower()
                note_prefix = key_notes[num][:14].lower()
                assert note_prefix in opt_text or opt_text[:14] in key_notes[num].lower(), (
                    f"Week {week} Q{num} answer text mismatch: key='{key_notes[num]}' vs opt {ans}='{q['options'][ans]}'"
                )

            item = {
                "id": f"ind_w{week:02d}_q{num:02d}",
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
        print(f"OK Indian Week {week:02d}: 25 questions, 25 answers verified ({meta['titleEn']})")

    assert len(all_questions) == 225, f"Expected 225 questions, got {len(all_questions)}"
    with open(SCRIPTS_DIR / "raw_indian.json", "w", encoding="utf-8") as f:
        json.dump(all_questions, f, ensure_ascii=False, indent=2)
    print("\nSUCCESS: Extracted and verified 225 questions -> scripts/raw_indian.json")


if __name__ == "__main__":
    main()
