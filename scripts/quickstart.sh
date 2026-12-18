#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="182"
SKILL_SLUG="sls-telesales-script-compliance"
REPO_URL="https://github.com/vbc-official/sls-telesales-script-compliance.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Nguồn dữ liệu số điện thoại" "Lead đăng ký từ Form quảng cáo, khách hàng cũ mua lại, hay dữ liệu sự kiện/B2B công khai (kèm căn cứ đồng ý liên hệ)."
  printf '  - %s: %s\n' "Mục tiêu cuộc gọi" "Chốt đơn trực tiếp qua điện thoại (giá trị nhỏ/trung bình) hay chốt lịch hẹn gặp/Demo (giá trị cao)."
  printf '  - %s: %s\n' "Thông tin định danh & Khung giờ gọi" "Tên thương hiệu Voice Brandname đã đăng ký, khung giờ được phép gọi (tránh giờ nghỉ trưa 12h-13h30 và sau 21h)."
  printf '  - %s: %s\n' "Top câu từ chối qua điện thoại" "Các phản ứng hay gặp: 'Anh đang bận', 'Gửi thông tin qua Zalo đi', 'Không có nhu cầu'."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Kịch bản Telesales phân nhánh (Decision Tree Script) cho Warm Lead và Cold Lead."
  printf '%s\n' "2. [ ] Bộ câu trả lời nhanh cho 6 phản ứng từ chối phổ biến qua điện thoại."
  printf '%s\n' "3. [ ] Quy trình tuân thủ Nghị định 91/2020/NĐ-CP (Voice Brandname, khung giờ gọi, xử lý Opt-out)."
  printf '%s\n' "4. [ ] Bảng tiêu chí chấm điểm chất lượng cuộc gọi (Call QA Scorecard) cho Team Lead."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
