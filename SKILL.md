---
name: sls-telesales-script-compliance
description: >-
  Kích hoạt khi: Đội Telesales gặp tình trạng khách hàng cúp máy ngay trong 10 giây đầu tiên do cách chào mang tính đọc vẹt, làm phiền. Thiết kế kịch bản gọi điện bán hàng (Telesales Script) từ 15 giây mở đầu đến chốt đơn, tuân thủ NĐ 91/2020/NĐ-CP, Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP. Đầu ra: Kịch bản Telesales phân nhánh (Decision Tree Script) cho Warm Lead và Cold Lead.
---

# Xây dựng Kịch bản Telesales chuẩn và tuân thủ quy định chống cuộc gọi rác

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Repository:** `vbc-official/sls-telesales-script-compliance`

## 1. Khi nào kích hoạt
- Đội Telesales gặp tình trạng khách hàng cúp máy ngay trong 10 giây đầu tiên do cách chào mang tính đọc vẹt, làm phiền.
- Doanh nghiệp cần chuẩn hóa kịch bản gọi ra cho nguồn Lead nóng (để lại số từ Form) và Lead lạnh (Data đối tác/sự kiện).
- Cần rà soát quy trình gọi điện, lưu trữ ghi âm và sử dụng Voice Brandname để tránh bị phạt vi phạm quy định chống cuộc gọi rác.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Nghị định 91/2020/NĐ-CP về chống tin nhắn rác, thư điện tử rác, cuộc gọi rác (quy định khung giờ gọi quảng cáo, danh sách không quảng cáo DNC, định danh người gọi).
- Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & Nghị định 356/2025/NĐ-CP (nguồn gốc dữ liệu số điện thoại hợp pháp, quyền rút lại sự đồng ý của chủ thể dữ liệu).
- Cấu trúc cuộc gọi Telesales 4 phần: 15s Mở đầu tạo kết nối - Khai thác nhanh - Trình bày giá trị cốt lõi - Chốt hành động tiếp theo.

## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Nguồn dữ liệu số điện thoại** | Lead đăng ký từ Form quảng cáo, khách hàng cũ mua lại, hay dữ liệu sự kiện/B2B công khai (kèm căn cứ đồng ý liên hệ). |
| **Mục tiêu cuộc gọi** | Chốt đơn trực tiếp qua điện thoại (giá trị nhỏ/trung bình) hay chốt lịch hẹn gặp/Demo (giá trị cao). |
| **Thông tin định danh & Khung giờ gọi** | Tên thương hiệu Voice Brandname đã đăng ký, khung giờ được phép gọi (tránh giờ nghỉ trưa 12h-13h30 và sau 21h). |
| **Top câu từ chối qua điện thoại** | Các phản ứng hay gặp: 'Anh đang bận', 'Gửi thông tin qua Zalo đi', 'Không có nhu cầu'. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Kiểm tra tuân thủ pháp lý và lọc danh sách gọi
  - Xác minh nguồn số điện thoại có sự đồng ý nhận thông tin hoặc thuộc thông tin liên hệ công việc hợp pháp; đối chiếu loại bỏ các số thuộc danh sách DNC quốc gia.
  - Thiết lập đầu số Voice Brandname hiển thị tên doanh nghiệp và quy định khung giờ gọi chuẩn (08:30-11:30 và 13:30-17:30 hoặc theo quy định hiện hành).

### Bước 2: Thiết kế 15 giây mở đầu (Pattern Interrupt & Hook)
  - Nói rõ danh tính, tên công ty và lý do gọi gắn trực tiếp với hành động của khách hàng (ví dụ: 'Em thấy anh vừa quan tâm tài liệu X...') hoặc một vấn đề cụ thể của ngành.
  - Sử dụng câu xin phép lịch sự trong 30 giây thay vì hỏi câu sáo rỗng 'Anh/chị có rảnh không ạ?'.

### Bước 3: Xây dựng phần Khai thác nhanh và Trình bày giá trị
  - Chuẩn bị 2-3 câu hỏi đóng/mở ngắn gọn để xác nhận đúng đối tượng và mức độ quan tâm.
  - Nêu 1-2 lợi ích nổi bật nhất giải quyết đúng điểm khách vừa chia sẻ, tránh đọc thuộc lòng toàn bộ danh sách tính năng.

### Bước 4: Soạn nhánh xử lý phản ứng nhanh qua điện thoại
  - Xử lý tình huống 'Anh đang bận': Xin phép đặt lịch gọi lại vào khung giờ cụ thể ('Chiều nay 15h30 hay sáng mai 9h30 tiện cho anh ạ?').
  - Xử lý tình huống 'Gửi qua Zalo/Email đi': Hỏi nhanh 1 tiêu chí khách quan tâm nhất để gửi đúng tài liệu và hẹn giờ gọi xác nhận đã nhận tin.

### Bước 5: Chốt cuộc gọi và cập nhật trạng thái CRM
  - Tóm tắt lại thỏa thuận (lịch hẹn, đơn hàng hoặc gửi tài liệu), cảm ơn và chào lịch sự.
  - Ghi nhận kết quả cuộc gọi (Connected, No Answer, Busy, Opt-out/Không làm phiền lại) vào CRM; nếu khách từ chối nhận cuộc gọi quảng cáo, gắn cờ chặn gọi lại ngay.

## 5. Công thức & Quy tắc kiểm soát
- Quy tắc Opt-out tuyệt đối: Ngay khi khách hàng yêu cầu không gọi lại nữa, nhân viên phải xin lỗi lịch sự, dừng cuộc gọi và gắn thẻ Do-Not-Call vĩnh viễn trên hệ thống.
- Tỷ lệ chuyển đổi Telesales tham chiếu (Warm Lead): Tỷ lệ bắt máy >= 65%, Thời lượng cuộc gọi chất lượng >= 90 giây, Tỷ lệ chốt lịch hẹn/đơn >= 15-25%.
- Chuẩn âm lượng và tốc độ nói: Tốc độ vừa phải (130-150 từ/phút), giọng tươi tỉnh, mỉm cười khi nói và tránh âm thanh ồn ào xung quanh.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Đọc kịch bản như máy, giọng đều đều thiếu cảm xúc khiến khách nhận ra ngay là cuộc gọi tiếp thị và cúp máy sau 5 giây.
- [!] Cố gắng nài nỉ hoặc gọi đi gọi lại nhiều lần trong ngày khi khách đã nói không có nhu cầu, gây phản cảm và rủi ro bị báo cáo cuộc gọi rác.
- [!] Gọi vào giờ nghỉ trưa (12h-13h) hoặc tối muộn làm giảm mạnh tỷ lệ bắt máy và tăng tỷ lệ khiếu nại.

### Checklist đầu ra bắt buộc
- [ ] Kịch bản Telesales phân nhánh (Decision Tree Script) cho Warm Lead và Cold Lead.
- [ ] Bộ câu trả lời nhanh cho 6 phản ứng từ chối phổ biến qua điện thoại.
- [ ] Quy trình tuân thủ Nghị định 91/2020/NĐ-CP (Voice Brandname, khung giờ gọi, xử lý Opt-out).
- [ ] Bảng tiêu chí chấm điểm chất lượng cuộc gọi (Call QA Scorecard) cho Team Lead.
