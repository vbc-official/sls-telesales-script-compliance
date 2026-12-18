#!/usr/bin/env python3
"""Python runner and input validator for sls-telesales-script-compliance."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "182",
  "slug": "sls-telesales-script-compliance",
  "title": "Xây dựng Kịch bản Telesales chuẩn và tuân thủ quy định chống cuộc gọi rác",
  "description": "Thiết kế kịch bản gọi điện bán hàng (Telesales Script) từ 15 giây mở đầu đến chốt đơn, tuân thủ NĐ 91/2020/NĐ-CP, Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP.",
  "category": "Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Nguồn dữ liệu số điện thoại",
      "detail": "Lead đăng ký từ Form quảng cáo, khách hàng cũ mua lại, hay dữ liệu sự kiện/B2B công khai (kèm căn cứ đồng ý liên hệ)."
    },
    {
      "field": "Mục tiêu cuộc gọi",
      "detail": "Chốt đơn trực tiếp qua điện thoại (giá trị nhỏ/trung bình) hay chốt lịch hẹn gặp/Demo (giá trị cao)."
    },
    {
      "field": "Thông tin định danh & Khung giờ gọi",
      "detail": "Tên thương hiệu Voice Brandname đã đăng ký, khung giờ được phép gọi (tránh giờ nghỉ trưa 12h-13h30 và sau 21h)."
    },
    {
      "field": "Top câu từ chối qua điện thoại",
      "detail": "Các phản ứng hay gặp: 'Anh đang bận', 'Gửi thông tin qua Zalo đi', 'Không có nhu cầu'."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra tuân thủ pháp lý và lọc danh sách gọi",
      "actions": [
        "Xác minh nguồn số điện thoại có sự đồng ý nhận thông tin hoặc thuộc thông tin liên hệ công việc hợp pháp; đối chiếu loại bỏ các số thuộc danh sách DNC quốc gia.",
        "Thiết lập đầu số Voice Brandname hiển thị tên doanh nghiệp và quy định khung giờ gọi chuẩn (08:30-11:30 và 13:30-17:30 hoặc theo quy định hiện hành)."
      ]
    },
    {
      "stepTitle": "Thiết kế 15 giây mở đầu (Pattern Interrupt & Hook)",
      "actions": [
        "Nói rõ danh tính, tên công ty và lý do gọi gắn trực tiếp với hành động của khách hàng (ví dụ: 'Em thấy anh vừa quan tâm tài liệu X...') hoặc một vấn đề cụ thể của ngành.",
        "Sử dụng câu xin phép lịch sự trong 30 giây thay vì hỏi câu sáo rỗng 'Anh/chị có rảnh không ạ?'."
      ]
    },
    {
      "stepTitle": "Xây dựng phần Khai thác nhanh và Trình bày giá trị",
      "actions": [
        "Chuẩn bị 2-3 câu hỏi đóng/mở ngắn gọn để xác nhận đúng đối tượng và mức độ quan tâm.",
        "Nêu 1-2 lợi ích nổi bật nhất giải quyết đúng điểm khách vừa chia sẻ, tránh đọc thuộc lòng toàn bộ danh sách tính năng."
      ]
    },
    {
      "stepTitle": "Soạn nhánh xử lý phản ứng nhanh qua điện thoại",
      "actions": [
        "Xử lý tình huống 'Anh đang bận': Xin phép đặt lịch gọi lại vào khung giờ cụ thể ('Chiều nay 15h30 hay sáng mai 9h30 tiện cho anh ạ?').",
        "Xử lý tình huống 'Gửi qua Zalo/Email đi': Hỏi nhanh 1 tiêu chí khách quan tâm nhất để gửi đúng tài liệu và hẹn giờ gọi xác nhận đã nhận tin."
      ]
    },
    {
      "stepTitle": "Chốt cuộc gọi và cập nhật trạng thái CRM",
      "actions": [
        "Tóm tắt lại thỏa thuận (lịch hẹn, đơn hàng hoặc gửi tài liệu), cảm ơn và chào lịch sự.",
        "Ghi nhận kết quả cuộc gọi (Connected, No Answer, Busy, Opt-out/Không làm phiền lại) vào CRM; nếu khách từ chối nhận cuộc gọi quảng cáo, gắn cờ chặn gọi lại ngay."
      ]
    }
  ],
  "rules": [
    "Quy tắc Opt-out tuyệt đối: Ngay khi khách hàng yêu cầu không gọi lại nữa, nhân viên phải xin lỗi lịch sự, dừng cuộc gọi và gắn thẻ Do-Not-Call vĩnh viễn trên hệ thống.",
    "Tỷ lệ chuyển đổi Telesales tham chiếu (Warm Lead): Tỷ lệ bắt máy >= 65%, Thời lượng cuộc gọi chất lượng >= 90 giây, Tỷ lệ chốt lịch hẹn/đơn >= 15-25%.",
    "Chuẩn âm lượng và tốc độ nói: Tốc độ vừa phải (130-150 từ/phút), giọng tươi tỉnh, mỉm cười khi nói và tránh âm thanh ồn ào xung quanh."
  ],
  "pitfalls": [
    "Đọc kịch bản như máy, giọng đều đều thiếu cảm xúc khiến khách nhận ra ngay là cuộc gọi tiếp thị và cúp máy sau 5 giây.",
    "Cố gắng nài nỉ hoặc gọi đi gọi lại nhiều lần trong ngày khi khách đã nói không có nhu cầu, gây phản cảm và rủi ro bị báo cáo cuộc gọi rác.",
    "Gọi vào giờ nghỉ trưa (12h-13h) hoặc tối muộn làm giảm mạnh tỷ lệ bắt máy và tăng tỷ lệ khiếu nại."
  ],
  "checklist": [
    "Kịch bản Telesales phân nhánh (Decision Tree Script) cho Warm Lead và Cold Lead.",
    "Bộ câu trả lời nhanh cho 6 phản ứng từ chối phổ biến qua điện thoại.",
    "Quy trình tuân thủ Nghị định 91/2020/NĐ-CP (Voice Brandname, khung giờ gọi, xử lý Opt-out).",
    "Bảng tiêu chí chấm điểm chất lượng cuộc gọi (Call QA Scorecard) cho Team Lead."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
