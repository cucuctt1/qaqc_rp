# BÁO CÁO ĐÁNH GIÁ CHẤT LƯỢNG SẢN PHẨM (QUALITY EVALUATION REPORT)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Truy vết.** Đã liên kết 36/36 FR, 39/39 US và 10/10 NFR ở mức thiết kế. Tách 49 ca nền và 20 ca bổ sung. API-10 đối chiếu FR-14 và TC-08, giữ nhãn FR-05 trong collection gốc.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 61 và Bảng 4.16, tr. 59.

**PCG • 19/11.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và Phụ lục B.

**Bảo mật.** Rà soát tĩnh ghi nhận 78/78 POST có CSRF, không phát hiện SQL trực tiếp hoặc bí mật hardcode trong phạm vi rà soát. Chưa có kiểm thử xâm nhập động toàn diện.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62.

**Tải cục bộ.** JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms. Tốc độ 51,04 yêu cầu/giây theo khoảng 9,796 giây. Chưa đo lại trên hosting.  
Nguồn trong gói LocalTour V7, Bảng 4.16, tr. 59 và Evidence/Run6/load.jtl.

**SonarQube.** Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.  
Nguồn trong gói LocalTour V7, Bảng 4.15, tr. 58 và Evidence/RC2/gate.json.

**Sprint 4.** Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.  
Nguồn trong gói LocalTour V7, Bảng 5.3–5.4, tr. 63 và Effort.md.

---


| Thuộc tính | Giá trị |
| --- | --- |
| Sản phẩm đánh giá | LocalTour (Sprint 6 / CR2, baseline `c3859d5` / `c2156e9`, hồ sơ đối soát `test_1` @ `b41e86e`, bản Recovery `5fb5ba6`) |
| Ngày cập nhật | 2026-12-03 (đồng bộ Handoff v1.5 & gói đóng kỹ thuật v1.4) |
| Mô hình chất lượng | ISO/IEC 25010 (chỉ đánh giá các đặc tính có dữ liệu kiểm chứng; không chấm điểm tổng hợp tùy ý) |

## Đánh giá theo từng đặc tính chất lượng

| Đặc tính | Bằng chứng hiện có (cập nhật 03/12/2026) | Kết luận | Mức độ tin cậy | Giới hạn chính |
| --- | --- | --- | --- | --- |
| **Functional Suitability** | 39/39 US đã triển khai; RTM thiết kế 36/36 FR & 10/10 NFR; Baseline 49 ca: **49 Pass / 0 Một phần / 0 Chưa xác lập** (`TC-09/10/12` đã Pass trên VNPAY Sandbox & VietQR; `TC-40` Pass theo phiên UAT của PCG 19/11). Chu kỳ Recovery: 12/12 QA defect Verified, 0 hồi quy. PCG lịch sử 19/11: 28 Đạt, 32 Một phần, 2 Fail, 2 Blocked. | Triển khai và kiểm chứng nội bộ/sandbox đạt cao, nhưng **chưa hoàn tất nghiệm thu độc lập của PCG**. | Cao (nội bộ & sandbox Return URL), Thấp (nghiệm thu PCG) | Còn 36 ca PCG chờ chạy lại (`BLK-06` IPN VNPAY và `TC-40` đã đóng 03/12). |
| **Security** | 78/78 web POST có CSRF; 0 SQL trực tiếp; 0 bí mật hardcode; VNPAY HMAC-SHA512 & callback (`55/55` cục bộ + live sandbox); SonarQube Recovery `QG = OK`, đã triage 8/8 finding (`0` lỗ hổng thực tế trên HTTPS; `php:S2092` đã xác minh `secure => self::isHttps()`). | **Tốt** ở mức kiến trúc, phân tích tĩnh và kiểm thử chức năng/callback. | Cao (tĩnh & callback), Trung bình (động) | Chưa pentest động toàn diện (`BLK-06` VNPAY IPN đã đóng 03/12). |
| **Reliability & Data Integrity** | 40 bảng / 184 SP khớp; `TC-069` DB integration Pass (`10/10` runner `--db`); tranh chỗ cuối (`TC-08`) và hết hạn giữ chỗ (`TC-13`) giữ bất biến số chỗ; chống đặt trùng bằng `request_token`; `TC-45`/`TC-48` kiểm tra lỗi ghi và nhật ký. | **Đạt yêu cầu** trong phạm vi kiểm chứng cục bộ và sandbox. | Trung bình – Cao | Chưa kiểm thử ngắt kết nối đột ngột ở mọi giao dịch trên hạ tầng production. |
| **Performance Efficiency** | **`TC-42` / `QO-04` (5 mẫu tắt cache/trang, Edge `158.0.4370.45`):** 20/20 mẫu đạt `< 3,000 ms` (`/` avg 660.5 ms, `/tours` avg 367.2 ms, `/tours/:id` avg 730.4 ms, `/compare` avg 269.8 ms, max 1,757.1 ms). **JMeter hỗn hợp 500 mẫu (20 VU × 5 vòng × 5 tuyến):** `0%` lỗi, avg `280.15 ms`, p95 `486 ms`, p99 `700 ms`, max `808 ms`, `42.09 req/s`. | **Đạt NFR-03 & QO-04** trên môi trường cục bộ với tải đại diện 20 VU. | Cao (cục bộ), Trung bình (staging) | Số liệu đo tải chạy trên PHP built-in server + MariaDB cục bộ; tải thật trên Alwaysdata phụ thuộc hạ tầng hosting chia sẻ. |
| **Installability** | Cài đặt sạch Máy #1 (03/12/2026) trên thư mục cô lập + MariaDB `3309` đạt `check_install.php`: **14 OK, 4 cảnh báo tùy chọn, 0 lỗi** (`40` bảng, `184` SP, `242` lịch, `32` ảnh) — **đạt `QO-06`**. Máy #3 (03/12/2026, Windows 10, XAMPP 8.2.12, bản `c54de06`) chạy đủ B01–B19 của S6-05: **18 Đạt, 0 Không đạt, 1 Bỏ qua** (B18 tùy chọn), `check_install.php` **18 OK, 2 cảnh báo, 0 lỗi**. | **Đạt QO-06**; S6-05 có **Máy #3 đủ B01–B19**, **chưa đủ 3/3 máy**. | Trung bình | S6-05 còn Máy #2 và bảng B01–B19 của Máy #1. |
| **Maintainability & Testability** | 182/182 tệp PHP sạch cú pháp; SonarQube `QG = OK` (`0` PHP Bugs, `0` PHP Code Smells sau sửa `php:S1764`, trùng lặp `0.7%`, xếp hạng `A`); đã triage đủ 8/8 finding và lập hồ sơ ngoại lệ hash `EXC-HASH-001` cho `DEV-EV-R1-008`. | **Tốt**, khả năng hồi quy tự động và bảo trì rõ ràng. | Cao | Chưa có báo cáo độ phủ dòng mã (line coverage); cần lưu điều kiện Gate cụ thể khi phát hành chính thức. |

## Kết luận tổng thể
- **Trạng thái nghiệm thu sản phẩm:** **Chưa đủ điều kiện nghiệm thu** (vì còn 36 ca PCG chờ chạy lại + ký mục 8–9 `S6-04`, và các máy còn lại của `S6-05`).
- **Trạng thái sẵn sàng viết báo cáo môn SQA/QC:** **Ready for Final Word Assembly** — toàn bộ hạng mục kỹ thuật khả thi ở máy cục bộ (49/49 baseline Pass, 8/8 SonarQube triage, ngoại lệ `DEV-EV-R1-008`, `QO-04` 5 mẫu tắt cache, JMeter 500 mẫu hỗn hợp, `S6-05` Máy #1 và Máy #3) đã có bằng chứng thô đối chiếu đầy đủ. Xem chi tiết tại [V14_Closure_Triage_and_NFR_2026-12-03.md](../06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md).
