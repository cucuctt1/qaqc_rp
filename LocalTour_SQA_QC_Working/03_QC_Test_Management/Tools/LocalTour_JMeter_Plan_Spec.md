# ĐẶC TẢ KẾ HOẠCH KIỂM THỬ TẢI JMETER (CHƯA THỰC THI — CHỜ MÔI TRƯỜNG ĐƯỢC PHÉP)

- **Trạng thái:** Chuẩn bị sẵn tham số (KHÔNG chạy tải lên shared hosting `localtour.alwaysdata.net` khi chưa được cấp phép; tạm dừng trước bước công cụ cần ảnh chụp).
- **Kịch bản đề xuất (chạy trên máy chủ local/staging độc lập):**
  1. `GET /api/tours` (Read-heavy catalog): 10 → 25 → 50 virtual users, ramp-up 30s, duration 120s.
  2. `GET /api/tours/{id}` (Tour detail): 10 → 25 virtual users, ramp-up 30s, duration 120s.
  3. `GET /api/schedules/{id}/availability?people=2`: 20 virtual users, ramp-up 20s, duration 60s.
- **Ngưỡng mục tiêu đối chiếu:** p95 ≤ 3.000 ms (NFR-03), tỷ lệ lỗi HTTP 5xx < 1%, điều kiện dừng khẩn khi lỗi > 10% liên tục trong 15s.
