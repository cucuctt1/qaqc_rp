# BÁO CÁO ĐÁNH GIÁ CHẤT LƯỢNG SẢN PHẨM (QUALITY EVALUATION REPORT)

| Thuộc tính | Giá trị |
| --- | --- |
| Sản phẩm đánh giá | LocalTour (Sprint 6 / CR2, baseline `c3859d5` / `c2156e9`, hồ sơ đối soát `test_1` @ `b41e86e`, bản Recovery `5fb5ba6`) |
| Ngày cập nhật | 2026-12-03 (đồng bộ Handoff v1.5 & gói đóng kỹ thuật v1.4) |
| Mô hình chất lượng | ISO/IEC 25010 (chỉ đánh giá các đặc tính có dữ liệu kiểm chứng; không chấm điểm tổng hợp tùy ý) |

## Đánh giá theo từng đặc tính chất lượng

| Đặc tính | Bằng chứng hiện có (cập nhật 03/12/2026) | Kết luận | Mức độ tin cậy | Giới hạn chính |
| --- | --- | --- | --- | --- |
| **Functional Suitability** | 39/39 US đã triển khai; RTM thiết kế 36/36 FR & 10/10 NFR; Baseline 49 ca: **48 Pass / 0 Một phần / 1 Chưa xác lập** (`TC-09/10/12` đã Pass trên VNPAY Sandbox & VietQR; chỉ còn `TC-40`). Chu kỳ Recovery: 12/12 QA defect Verified, 0 hồi quy. PCG lịch sử 19/11: 28 Đạt, 32 Một phần, 2 Fail, 2 Blocked. | Triển khai và kiểm chứng nội bộ/sandbox đạt cao, nhưng **chưa hoàn tất nghiệm thu độc lập của PCG**. | Cao (nội bộ & sandbox Return URL), Thấp (nghiệm thu PCG) | Còn 36 ca PCG chờ chạy lại, `BLK-06` (IPN VNPAY chưa cấu hình trên merchant sandbox) và `TC-40`. |
| **Security** | 78/78 web POST có CSRF; 0 SQL trực tiếp; 0 bí mật hardcode; VNPAY HMAC-SHA512 & callback (`55/55` cục bộ + live sandbox); SonarQube Recovery `QG = OK`, đã triage 8/8 finding (`0` lỗ hổng thực tế trên HTTPS; `php:S2092` đã xác minh `secure => self::isHttps()`). | **Tốt** ở mức kiến trúc, phân tích tĩnh và kiểm thử chức năng/callback. | Cao (tĩnh & callback), Trung bình (động) | Chưa pentest động toàn diện; còn `BLK-06` cho VNPAY IPN. |
| **Reliability & Data Integrity** | 40 bảng / 184 SP khớp; `TC-069` DB integration Pass (`10/10` runner `--db`); tranh chỗ cuối (`TC-08`) và hết hạn giữ chỗ (`TC-13`) giữ bất biến số chỗ; chống đặt trùng bằng `request_token`; `TC-45`/`TC-48` kiểm tra lỗi ghi và nhật ký. | **Đạt yêu cầu** trong phạm vi kiểm chứng cục bộ và sandbox. | Trung bình – Cao | Chưa kiểm thử ngắt kết nối đột ngột ở mọi giao dịch trên hạ tầng production. |
| **Performance Efficiency** | **`TC-42` / `QO-04` (5 mẫu tắt cache/trang, Edge `158.0.4370.45`):** 20/20 mẫu đạt `< 3,000 ms` (`/` avg 660.5 ms, `/tours` avg 367.2 ms, `/tours/:id` avg 730.4 ms, `/compare` avg 269.8 ms, max 1,757.1 ms). **JMeter hỗn hợp 500 mẫu (20 VU × 5 vòng × 5 tuyến):** `0%` lỗi, avg `280.15 ms`, p95 `486 ms`, p99 `700 ms`, max `808 ms`, `42.09 req/s`. | **Đạt NFR-03 & QO-04** trên môi trường cục bộ với tải đại diện 20 VU. | Cao (cục bộ), Trung bình (staging) | Số liệu đo tải chạy trên PHP built-in server + MariaDB cục bộ; tải thật trên Alwaysdata phụ thuộc hạ tầng hosting chia sẻ. |
| **Installability** | Cài đặt sạch Máy #1 (03/12/2026) trên thư mục cô lập + MariaDB `3309` đạt `check_install.php`: **14 OK, 4 cảnh báo tùy chọn, 0 lỗi** (`40` bảng, `184` SP, `242` lịch, `32` ảnh) — **đạt `QO-06`**. | **Đạt QO-06 (1/1 máy tối thiểu)**, nhưng **chưa đủ 3/3 máy S6-05**. | Trung bình | S6-05 còn trống Máy #2 và Máy #3 (cần 2 máy vật lý độc lập). |
| **Maintainability & Testability** | 182/182 tệp PHP sạch cú pháp; SonarQube `QG = OK` (`0` PHP Bugs, `0` PHP Code Smells sau sửa `php:S1764`, trùng lặp `0.7%`, xếp hạng `A`); đã triage đủ 8/8 finding và lập hồ sơ ngoại lệ hash `EXC-HASH-001` cho `DEV-EV-R1-008`. | **Tốt**, khả năng hồi quy tự động và bảo trì rõ ràng. | Cao | Chưa có báo cáo độ phủ dòng mã (line coverage); cần lưu điều kiện Gate cụ thể khi phát hành chính thức. |

## Kết luận tổng thể
- **Trạng thái nghiệm thu sản phẩm:** **Chưa đủ điều kiện nghiệm thu** (vì còn 36 ca PCG chờ chạy lại + ký mục 8–9 `S6-04`, `TC-40` người dùng mục tiêu, `BLK-06` cấu hình IPN VNPAY trên merchant sandbox, và 2 máy còn lại của `S6-05`).
- **Trạng thái sẵn sàng viết báo cáo môn SQA/QC:** **Ready for Final Word Assembly** — toàn bộ hạng mục kỹ thuật khả thi ở máy cục bộ (48/49 baseline Pass, 8/8 SonarQube triage, ngoại lệ `DEV-EV-R1-008`, `QO-04` 5 mẫu tắt cache, JMeter 500 mẫu hỗn hợp, `S6-05` Máy #1) đã có bằng chứng thô đối chiếu đầy đủ. Xem chi tiết tại [V14_Closure_Triage_and_NFR_2026-12-03.md](../06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md).
