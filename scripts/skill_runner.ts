import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
