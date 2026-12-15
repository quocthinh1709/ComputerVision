import json
import re
from pathlib import Path

MD_PATH = Path("Giao_trinh_Thi_giac_may_tinh_co_ban.md")
OUT_PATH = Path("data/textbook_data.js")


def parse_textbook(md_text: str):
    lines = md_text.splitlines()

    # Locate top-level markers
    chapters_raw = []
    appendix_a_start = None
    appendix_b_start = None

    part_map = {}
    current_part = "PHẦN I: CƠ SỞ TOÁN HỌC, BIỂU DIỄN VÀ XỬ LÝ ẢNH SỐ"

    for idx, line in enumerate(lines):
        if line.startswith("# PHẦN "):
            current_part = line[2:].strip()
        elif line.startswith("# CHƯƠNG "):
            chapters_raw.append((idx, line[2:].strip(), current_part))
        elif line.startswith("# PHỤ LỤC A"):
            appendix_a_start = idx
        elif line.startswith("# PHỤ LỤC B"):
            appendix_b_start = idx

    # Intro / Preface
    first_part_idx = next(i for i, l in enumerate(lines) if l.startswith("# PHẦN "))
    preface_md = "\n".join(lines[5:first_part_idx]).strip()

    # Parse Appendix A solutions by chapter number
    solutions_by_ch = {}
    if appendix_a_start is not None and appendix_b_start is not None:
        app_a_lines = lines[appendix_a_start + 1 : appendix_b_start]
        cur_ch = None
        buf = []
        for l in app_a_lines:
            m = re.match(r"^## A\.(\d+)\.", l)
            if m:
                if cur_ch is not None:
                    solutions_by_ch[cur_ch] = "\n".join(buf).strip()
                cur_ch = int(m.group(1))
                buf = [l]
            elif cur_ch is not None:
                buf.append(l)
        if cur_ch is not None:
            solutions_by_ch[cur_ch] = "\n".join(buf).strip()

    # Parse Appendix B
    appendix_b_md = ""
    if appendix_b_start is not None:
        appendix_b_md = "\n".join(lines[appendix_b_start + 1 :]).strip()

    # Parse each chapter
    chapters = []
    for c_idx, (start_line, title, part) in enumerate(chapters_raw):
        ch_num = c_idx + 1
        end_line = (
            chapters_raw[c_idx + 1][0]
            if c_idx + 1 < len(chapters_raw)
            else appendix_a_start
        )
        # Trim trailing "---" or "# PHẦN" lines
        ch_lines = lines[start_line + 1 : end_line]
        while ch_lines and (
            ch_lines[-1].strip() == "---"
            or ch_lines[-1].startswith("# PHẦN ")
            or ch_lines[-1].strip() == ""
        ):
            ch_lines.pop()

        # Split into intro (objectives) and ## sections
        intro_lines = []
        sections = []
        cur_sec_title = None
        cur_sec_lines = []

        for l in ch_lines:
            if l.startswith("## "):
                if cur_sec_title is not None:
                    sections.append(
                        {
                            "title": cur_sec_title,
                            "content": "\n".join(cur_sec_lines).strip(),
                        }
                    )
                cur_sec_title = l[3:].strip()
                cur_sec_lines = []
            else:
                if cur_sec_title is None:
                    intro_lines.append(l)
                else:
                    cur_sec_lines.append(l)

        if cur_sec_title is not None:
            sections.append(
                {
                    "title": cur_sec_title,
                    "content": "\n".join(cur_sec_lines).strip(),
                }
            )

        # Separate the last section if it's "Câu hỏi ôn tập và bài tập"
        exercises_md = ""
        learning_sections = []
        for idx_s, sec in enumerate(sections):
            if "Câu hỏi ôn tập" in sec["title"]:
                exercises_md = f"## {sec['title']}\n\n{sec['content']}"
            else:
                learning_sections.append(
                    {
                        "id": f"ch{ch_num}_sec{idx_s + 1}",
                        "title": sec["title"],
                        "content": sec["content"],
                    }
                )

        short_title = title.split(":", 1)[1].strip() if ":" in title else title
        chapters.append(
            {
                "id": ch_num,
                "part": part,
                "title": title,
                "shortTitle": short_title,
                "objectives": "\n".join(intro_lines).strip(),
                "sections": learning_sections,
                "exercisesMarkdown": exercises_md,
                "solutionsMarkdown": solutions_by_ch.get(ch_num, ""),
            }
        )

    return {
        "meta": {
            "title": "GIÁO TRÌNH THỊ GIÁC MÁY TÍNH CƠ BẢN",
            "institution": "ĐẠI HỌC QUỐC GIA TP. HỒ CHÍ MINH — TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN — KHOA ĐIỆN TỬ – VIỄN THÔNG",
            "preface": preface_md,
        },
        "chapters": chapters,
        "appendixB": appendix_b_md,
    }


def main():
    md_text = MD_PATH.read_text(encoding="utf-8")
    data = parse_textbook(md_text)
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    js_content = (
        "// Auto-generated from Giao_trinh_Thi_giac_may_tinh_co_ban.md\n"
        "window.TEXTBOOK_DATA = "
        + json.dumps(data, ensure_ascii=False, indent=2)
        + ";\n"
    )
    OUT_PATH.write_text(js_content, encoding="utf-8")
    print(f"Generated {OUT_PATH} ({len(js_content)} bytes), {len(data['chapters'])} chapters.")
    for ch in data["chapters"]:
        print(
            f"  Ch {ch['id']}: {len(ch['sections'])} sections, "
            f"ex={len(ch['exercisesMarkdown'])} chars, sol={len(ch['solutionsMarkdown'])} chars"
        )


if __name__ == "__main__":
    main()
