# BÁO CÁO THỰC THI KIỂM THỬ VÒNG 1 (TEST EXECUTION REPORT)

| Thuộc tính | Giá trị |
|---|---|
| **Vòng kiểm thử** | `ROUND_01` (Initial Legacy Assessment) |
| **Build / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Bản tham chiếu** | `LocalTour_Project` @ `c3859d5` (`127.0.0.1:8090`, `db_localtour_ref_r1`) |
| **Môi trường** | `ENV-TRAIN-R1-LOCAL` — Windows 11 Pro, PHP 8.4.0, MariaDB 10.4.32 (port `3309`, `db_localtour_legacy_r1`), Node.js v22.11.0 |
| **Ngày thực thi** | `2026-12-02` |

## 1. Tổng hợp kết quả thực thi theo công cụ

| Run ID | Công cụ thực tế | Phạm vi | Pass | Fail | Blocked | Not Run | Tổng | Bằng chứng |
|---|---|---|---:|---:|---:|---:|---:|---|
| `RUN-R1-PHP-01` | PHP 8.4.0 (`php -l`) | Kiểm tra cú pháp 182 tệp PHP trong `src/` | 182 | 0 | 0 | 0 | 182 | `EV-R1-001` |
| `RUN-R1-PHP-02` | PHP Automated Suite (`tests/automated/run.php`) | Unit test VNPay, VietQR, định dạng giá | 8 | 0 | 0 | 1 | 9 | `EV-R1-002` |
| `RUN-R1-PM-01` | Postman CLI 1.96.0 | Baseline API Smoke Collection (10 requests) | 17 | 0 | 0 | 0 | 17 | `EV-R1-004`, `EV-R1-005` |
| `RUN-R1-PM-02` | Postman CLI 1.96.0 | Round 1 API Regression & Boundary (15 requests) | 20 | 9 | 0 | 0 | 29 | `EV-R1-007` (Ref: 29/29 `EV-R1-008`) |
| `RUN-R1-HTTP-01` | Node.js 22 HTTP/DB Runner (`round1_http_db_qa.mjs`) | Luồng nghiệp vụ E2E + đối chiếu MariaDB (2 worker 8088/8089) | 37 | 12 | 0 | 0 | 49 | `EV-R1-009` |
| `RUN-R1-SEL-01` | Selenium WebDriver 4.51.0 (Chrome Headless) | Smoke UI (`SEL-01`..`SEL-04`) | 4 | 0 | 0 | 0 | 4 | `EV-R1-010` |
| `RUN-R1-SEL-02` | Selenium WebDriver 4.51.0 (Chrome Desktop/360px, Edge) | Consolidated Browser QA (`TC-03,04,30,33,39,41,42,49`) | 10 | 2 | 1 | 0 | 13 | `EV-R1-011` |
| `RUN-R1-SEL-03` | Selenium WebDriver 4.51.0 (Chrome Headless) | Tái hiện lỗi UI có chủ đích + chụp 6 ảnh PNG thật | 1 | 5 | 0 | 0 | 6 | `EV-R1-012`..`EV-R1-018` |
| `RUN-R1-JM-01` | Apache JMeter 5.6.3 CLI | Kiểm thử tải 10 VU × 5 loops (150 mẫu) trên Legacy 8088 | 150 | 0 | 0 | 0 | 150 | `EV-R1-019`, `EV-R1-020` |
| `RUN-R1-SQ-01` | SonarQube 26.11 | Phân tích tĩnh & Quality Gate | 0 | 0 | 1 | 0 | 1 | Blocked (`SONARQUBE_ANALYSIS_REPORT.md`) |

## 2. Phân bổ trạng thái 49 System Test Case (`TC-01`–`TC-49`) trên bản Legacy V1.0

- **Tổng ca trong phạm vi:** `49` (`TC-01`–`TC-49`).
- **Pass:** `24` ca (`TC-01, 02, 06, 07, 13, 15, 16, 17, 18, 19, 21, 23, 24, 25, 26, 27, 32, 33, 35, 38, 39, 43, 46, 47` — không ghi nhận lỗi đặc thù Legacy trên các phần đã chạy).
- **Fail (có lỗi Legacy xác nhận):** `11` ca (`TC-03, 04, 05, 08, 14, 20, 29, 30, 31, 34, 36` / chuỗi `TC-37` + `TC-42` suy giảm hiệu năng N+1).
- **Blocked:** `2` ca (`TC-40` cần người dùng mục tiêu thực tế; `TC-41/49` phần Edge WebDriver bị lỗi môi trường, trong khi Chrome Desktop & 360px đạt).
- **Not Run / Partial (ngoài phạm vi môi trường cách ly cục bộ):** `12` ca (`TC-09`–`TC-12` VNPay sandbox/ngân hàng thật, `TC-22`, `TC-28` chi trả lịch đã kết thúc cần dữ liệu thời gian riêng, `TC-44, 45, 48` phục hồi/sao lưu đầy đủ).

## 3. Các sai lệch và giới hạn môi trường
- Không sử dụng hay sửa đổi CSDL trên cổng `3308` của máy chủ; toàn bộ kiểm thử chạy trên phiên bản MariaDB 10.4.32 cách ly tại cổng `3309` (`db_localtour_legacy_r1` và `db_localtour_ref_r1`).
- Không ghi `.env` vào hai kho mã nguồn chỉ đọc (`localtour_project_legacy` và `LocalTour_Project`); cấu hình được truyền qua biến môi trường phiên PHP.
- Quá trình thực thi phát hiện và loại bỏ thành công 1 lỗi mã hóa PowerShell (UTF-16/Windows-1252 mojibake) ở lượt chạy đầu của script Node trước khi chốt kết quả sạch tại `round1_http_db_qa_clean.tap` (`EV-R1-009`).
