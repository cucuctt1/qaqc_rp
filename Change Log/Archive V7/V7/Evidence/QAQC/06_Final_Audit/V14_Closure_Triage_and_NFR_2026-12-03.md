# Hồ sơ Đóng các Hạng mục Kỹ thuật tồn đọng từ Handoff v1.4 (Ngày 03/12/2026)

> Bản V7 dùng đường dẫn tương đối cho tệp trong gói. Các liên kết GitHub dẫn tới tài liệu lịch sử và cần kết nối mạng.

- **Ngày thực hiện:** `2026-12-03` (UTC+7)
- **Cập nhật 17/12/2026:** đối chiếu với RC-2 `ddfab9f` ở các dòng ghi “Cập nhật 17/12/2026”; phần còn lại giữ nội dung ngày 03/12.
- **Nhánh / Commit căn cứ:** `test_1` @ `b41e86e` (sau [Handoff v1.5](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/handoff/HANDOFF_LocalTour_SQA_QC_v1.5.md) và [Handoff v1.4](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/handoff/HANDOFF_LocalTour_SQA_QC_v1.4.md))
- **Nguyên tắc bảo toàn:** Không sửa mã nguồn gốc (`LocalTour_Project`, `localtour_project_legacy`, `localtour_project_recovery`), không chạm MySQL cổng `3308`, không chụp screenshot tự động (`screenshotsCaptured = 0`), không giả lập các hạng mục cần con người/bên ngoài.

---

## 1. Triage chính thức 8 Finding SonarQube (`localtour-recovery-r2`)

Căn cứ: [localtour-recovery-r2_issues.json](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02_gate4_fix/sonarqube/localtour-recovery-r2_issues.json) và đọc trực tiếp mã nguồn tại `localtour_project_recovery/src`.

| # | Loại / Mức độ | Rule | Vị trí (`src/...`) | Phân tích mã nguồn thực tế | Phân loại & Quyết định (Disposition) | Người phụ trách |
|---|---|---|---|---|---|---|
| 1 | `BUG` / `MAJOR` | `Web:InputWithoutLabelCheck` | `app/views/account/settings.php:169` | `<select ... <?= $attributes ?>>` nằm ngay dưới `<label for="<?= e($id) ?>">` (dòng 165); thuộc tính `id` được PHP xuất động qua `$attributes`. | **False Positive** (parser HTML tĩnh không đánh giá biến PHP). Không cần sửa. | QA / Dev FE |
| 2 | `BUG` / `MAJOR` | `Web:InputWithoutLabelCheck` | `app/views/account/settings.php:175` | `<input type="date" <?= $attributes ?>>` có `<label for="<?= e($id) ?>">` ở dòng 165 và `id` xuất động qua `$attributes`. | **False Positive**. Không cần sửa. | QA / Dev FE |
| 3 | `BUG` / `MAJOR` | `Web:InputWithoutLabelCheck` | `app/views/account/settings.php:178` | `<input type="<?= e($field['type']) ?>" <?= $attributes ?>>` có `<label for="<?= e($id) ?>">` ở dòng 165 và `id` xuất động qua `$attributes`. | **False Positive**. Không cần sửa. | QA / Dev FE |
| 4 | `BUG` / `MAJOR` | `Web:InputWithoutLabelCheck` | `app/views/account/partials/…:118` (form tài khoản) | `<input class="sr-only" type="email" name="username" autocomplete="username" tabindex="-1" aria-hidden="true" readonly>` — trường ẩn hỗ trợ Password Manager của trình duyệt, đã ẩn khỏi screen reader và bàn phím. | **Intentional / Won't Fix** (theo khuyến nghị Chromium Password Manager). | Dev FE |
| 5 | `BUG` / `MAJOR` | `Web:InputWithoutLabelCheck` | `app/views/account/settings.php:218` | Tương tự mục 4: `<input class="sr-only" ... name="username" tabindex="-1" aria-hidden="true" readonly>` trong form đổi mật khẩu. | **Intentional / Won't Fix**. | Dev FE |
| 6 | `CODE_SMELL` / `MAJOR` | `Web:S6845` | `app/views/tours/compare.php:72` | `<div class="lt-cmp-scroll" role="region" aria-label="Bảng so sánh tour..." tabindex="0">` — vùng cuộn ngang có `tabindex="0"` giúp người dùng bàn phím cuộn bảng so sánh. | **Intentional A11y / False Positive** (đúng WCAG 2.1 SC 2.1.1 cho scrollable region). | Dev FE |
| 7 | `CODE_SMELL` / `MAJOR` | `Web:S6825` | `app/views/tours/compare.php:127` | `<td class="lt-cmp-cell lt-cmp-cell--empty" aria-hidden="true"></td>` — ô trống trang trí, `<td>` không có `tabindex` nên không focus được. | **Minor / Defer** (rủi ro thấp; bỏ `aria-hidden="true"` ở đợt bảo trì sau nếu muốn sạch 100%). | Dev FE |
| 8 | `VULNERABILITY` / `MINOR` | `php:S2092` | `core/Auth.php:29` | `session_set_cookie_params(['secure' => self::isHttps(), 'httponly' => true, 'samesite' => 'Lax'])` kèm `session.use_strict_mode = 1`. Tự bật `Secure=true` trên HTTPS (`localtour.alwaysdata.net`) và chỉ `false` ở HTTP cục bộ. | **False Positive / Environment-Aware** (an toàn trên HTTPS; không phải lỗ hổng phát hành). | Dev BE |

- **Kết luận Triage (8/8 đã xử lý):** **0 lỗi PHP thực tế**, **0 lỗ hổng bảo mật trên HTTPS**, **0 lỗi chặn phát hành** (`4 False Positive`, `3 Intentional A11y/UX`, `1 Minor Defer`).
- **Khuyến nghị cấu hình Quality Gate khi phát hành chính thức:** Đặt điều kiện rõ ràng (thay vì `conditions: []` mặc định của bản Community): `New Bugs = 0`, `New Vulnerabilities = 0`, `New Security Hotspots Reviewed = 100%`, `Duplicated Lines on New Code <= 3%`.

---

## 2. Hồ sơ Ngoại lệ Hash `DEV-EV-R1-008` (`before_jmeter_console.log`)

- **Tệp đối tượng:** `LocalTour_SQA_QC_Working/05_Evidence/training/round_01/dev_run_01/jmeter/before_jmeter_console.log`
- **Chỉ mục ghi nhận (`EVIDENCE_INDEX.csv` dòng 9):** `569` bytes, `SHA-256 = 632468135e4ade658aafe2ca77f463124dbe4f9fa22051dacd9de92d499d5f44` (`2026-12-02T23:15:41+07:00`).
- **Kết quả kiểm tra pháp y (03/12/2026):**
  - Kích thước thực tế: `569` bytes (khớp kích thước).
  - `RAW_SHA256`: `95345c9102ceba8093917ae78a9bebbf07a92b0c621803ca47548f6a19552170`
  - `LF_SHA256`: `e1f8b024490952f0f3fa230027a5c4f2f37809cbdcb939340feebcbff7a342a0`
  - `CRLF_SHA256`: `1e5e248c68a01ca60c2c9d692525d416a4956c0cd75fdce714d30b9e5862bd61`
  - Nội dung thực tế của tệp (6 dòng): log lỗi CLI JMeter do sai cú pháp tham số (`An error occurred: Unknown arg: .0.0.1` / `errorlevel=1`), **không chứa số liệu đo hiệu năng**.
- **Quyết định ngoại lệ (Evidence Exception Disposition):**
  - Ghi nhận **Ngoại lệ Hash chính thức (`EXC-HASH-001`)** do không còn bản sao lưu gốc trước commit `e13a206`.
  - **Tác động tới kết luận hiệu năng:** **Không ảnh hưởng** — toàn bộ bằng chứng JMeter thực tế (`.jtl` trước/sau sửa và 46/46 tệp QA + 24/25 tệp Dev) đều khớp 100% SHA-256.
  - **Cập nhật 17/12/2026:** tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm; chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc. Số đo ngày 17/12 dùng load.jtl của RC-2.

---

## 3. Hồ sơ CR2 & Ma trận Phạm vi Tích hợp Ngoài

### 3.1. Trạng thái CR2 (`NC-01`)
- **Triển khai kỹ thuật:** Đã triển khai đầy đủ trong các tệp `src/database/33_migration_cr2_NTK.sql` → `42_…_NTK.sql` và kiểm chứng chức năng đạt (`TC-30`–`TC-39` đều **Pass** trong đối soát ngày 03/12).
- **Minh chứng phê duyệt:** Trong repo và thư mục `Nhóm01_Quản Lí Dự Án CNTT` **chưa lưu biên bản/chữ ký phê duyệt CR2 chính thức**. Do đó giữ nguyên lưu ý `NC-01`: tách biệt giữa *kết quả triển khai/kiểm thử (Đạt)* và *trạng thái phê duyệt quản trị thay đổi (Chờ đính kèm biên bản ký)*.
- **Cập nhật 17/12/2026:** [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Minh Anh (PCG) là người duyệt. Ngày duyệt là 13/11/2026. Nhóm chuẩn hóa phiếu vào ngày 17/12/2026. Hồ sơ ngày 14/11 (SRS v1.1, rủi ro R36, vấn đề I16) vẫn ghi CR2 chờ duyệt. NC-01 còn mở. Ngày 17/12, nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. CAPA-05 đề xuất đối chiếu phạm vi với hồ sơ lưu tại thời điểm duyệt trước khi đóng NC-01.

### 3.2. Ma trận Phạm vi Tích hợp Ngoài (Cập nhật theo v1.5)

| Tích hợp ngoài | Phạm vi đối với nghiệm thu | Mức kiểm chứng hiện có | Bằng chứng & Giới hạn |
|---|---|---|---|
| **VNPAY Sandbox — Return URL** | Trong phạm vi UAT Sprint 6 (`S6-04`) | **Chạy thật trên Sandbox** (`localtour.alwaysdata.net`) | `PAY-L1` (thẻ thử NCB thành công, cấp 1 voucher), `PAY-L3` (hủy mã `24`), `PAY-L2` (sai chữ ký), `PAY-LOCAL` (`55/55`). Đã **Pass** `TC-09/10/12`. |
| **VNPAY Sandbox — IPN** | Ngoài phạm vi `S6-04`; thuộc tích hợp `TC-09/10/12` | **Đã đóng (`BLK-06`, 03/12)** trên live: VNPAY gửi IPN tới site lúc 18:19, HTTP 200 (PAY-L9) | IPN URL `https://localtour.alwaysdata.net/payments/vnpay/ipn` đã khai báo trên cổng merchant sandbox. |
| **VietQR & Đối chiếu thủ công** | Trong phạm vi `TC-09/11/12` | **Chạy thật luồng đối chiếu** trên site + cục bộ | `PAY-L5` (thiếu tiền → Không khớp), `PAY-L6` (đủ tiền → Đã nhận tiền, chặn duyệt lần 2), `TC-11` Pass. |
| **Các chức năng ngoài phạm vi chính thức** | Ngoài phạm vi nghiệm thu bắt buộc cục bộ | **Fixture / Cấu hình tắt an toàn** | Không có khóa/tài khoản staging ngoài trong repo; hệ thống hiển thị trạng thái tạm ngưng an toàn theo `check_install.php`. |

---

## 4. Xác minh NFR-03 (`QO-04` 5 mẫu tắt cache) & Tải đại diện JMeter

Môi trường cô lập: `LocalTour_Project` (`c2156e9` / upstream `c3859d5`), PHP `8.4.0` trên `http://127.0.0.1:8088`, MariaDB `10.4.32` cổng `3309` (`db_localtour_v14_closure`, 42 tệp SQL, `32` tour, `242` lịch khởi hành). `screenshotsCaptured = 0`.

### 4.1. `TC-42` / `QO-04` — Đo 5 mẫu liên tiếp tắt cache trình duyệt (Microsoft Edge `158.0.4370.45` CDP `Network.setCacheDisabled=true`)

Bằng chứng thô: [tc42_5sample_cold_cache.json](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/tc42_5sample_cold_cache.json)

| Trang đo | Số mẫu (tắt cache) | Load Min (ms) | Load Avg (ms) | Load p95 (ms) | Load Max (ms) | Ngưỡng `QO-04` | Kết quả |
|---|---:|---:|---:|---:|---:|---:|---|
| `/` (Trang chủ) | 5 | 453.0 | 660.5 | 1,023.6 | 1,023.6 | `< 3,000 ms` | **PASS (5/5)** |
| `/tours` (Danh mục tour) | 5 | 315.3 | 367.2 | 409.2 | 409.2 | `< 3,000 ms` | **PASS (5/5)** |
| `/tours/c0000000-...-0001` (Chi tiết tour) | 5 | 301.3 | 730.4 | 1,757.1 | 1,757.1 | `< 3,000 ms` | **PASS (5/5)** |
| `/compare` (So sánh tour) | 5 | 208.0 | 269.8 | 446.2 | 446.2 | `< 3,000 ms` | **PASS (5/5)** |
| **Tổng cộng** | **20** | **208.0** | — | — | **1,757.1** | **`< 3,000 ms`** | **PASS (20/20)** |

### 4.2. Tải đại diện hỗn hợp JMeter (`Apache JMeter 5.6.3`)

**Cập nhật 17/12/2026 (RC-2 `ddfab9f`, Evidence/Run6/load.json):** JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms; 51,04 yêu cầu/giây trong 9,796 giây. Lượt này chạy trên cấu hình khác lượt ngày 03/12 dưới đây; không so sánh p95 giữa các lần đo. Chưa đo lại trên hosting.

Workload: **20 người dùng ảo đồng thời × 5 vòng × 5 tuyến (HTML + API JSON) = 500 mẫu**, ramp-up `5s`, thời lượng `11.88 s`, thông lượng **`42.09 req/s`**.
Bằng chứng thô: [representative_mixed_workload.jmx](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/representative_mixed_workload.jmx) · [representative_mixed_workload.jtl](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/representative_mixed_workload.jtl) · [representative_jmeter_summary.json](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/representative_jmeter_summary.json)

| Tuyến đo | Mẫu | Lỗi | Tỷ lệ lỗi | Avg (ms) | p50 (ms) | p95 (ms) | p99 (ms) | Max (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `GET /` (Home HTML) | 100 | 0 | 0.00% | 282.69 | 286 | 486 | 613 | 782 |
| `GET /tours` (Catalog HTML) | 100 | 0 | 0.00% | 280.52 | 271 | 488 | 674 | 724 |
| `GET /api/tours` (Catalog JSON) | 100 | 0 | 0.00% | 278.28 | 278 | 447 | 663 | 700 |
| `GET /api/tours/:id` (Detail JSON) | 100 | 0 | 0.00% | 288.69 | 274 | 493 | 752 | 808 |
| `GET /compare` (Compare HTML) | 100 | 0 | 0.00% | 270.57 | 272 | 475 | 613 | 772 |
| **Tổng hợp toàn tải** | **500** | **0** | **0.00%** | **280.15** | **278** | **486** | **700** | **808** |

> *Ghi chú phạm vi:* Kết quả trên chứng minh độ ổn định và độ trễ dưới ngưỡng `3,000 ms` ở tải hỗn hợp cục bộ 20 VU trên PHP built-in server + MariaDB 10.4.32. Tải sản xuất trên Alwaysdata phụ thuộc hạ tầng hosting chia sẻ.

---

## 5. Kiểm chứng Cài đặt Sạch S6-05 (Máy #1 / 3 — Đáp ứng `QO-06`)

Bằng chứng thô: [s605_machine1_check_install.log](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/s605_machine1_check_install.log)

- **Máy #1:** Windows 11 Pro 24H2 x64, PHP `8.4.0`, MariaDB `10.4.32` (cô lập cổng `3309`), cài đặt sạch vào thư mục tạm hoàn toàn mới kèm `.env` sạch và nạp đủ 42 tệp SQL.
- **Kết quả `scripts/check_install.php`:** **`14 OK, 4 cảnh báo, 0 lỗi` (`ExitCode = 0`)** — xác nhận đủ `40` bảng, `184` stored procedure, `242` lịch khởi hành, `32` ảnh tour, quyền ghi `storage/logs`, `uploads`, session và đầy đủ router/Apache config. (4 cảnh báo chỉ là tùy chọn khóa VNPAY/VietQR, lưu ý `APP_URL` và lệnh `create_admin.php --email=... --generate`).
- **Đối chiếu tiêu chí:** **Đạt `QO-06`** (yêu cầu ≥ 1 máy độc lập có log cài đặt đầy đủ); **S6-05:** Máy #2 và Máy #3 đều đã chạy đủ B01–B19 ngày 03/12 (mỗi máy `18 Đạt, 0 Không đạt, 1 Bỏ qua`, `18 OK, 2 cảnh báo, 0 lỗi`); chỉ còn điền bảng B01–B19 của Máy #1.
- **Cập nhật 17/12/2026:** Máy #1 là một lần kiểm tra trên máy QA, cùng hồ sơ người dùng với Máy #2, nên không tính là máy độc lập. Máy #1: check_install 0 lỗi; bước create_admin lỗi. `QO-06` vẫn đạt nhờ hai máy độc lập Máy #2 và Máy #3.

---

## 6. Danh sách Hạng mục Bắt buộc Chờ Con người / Bên ngoài (Không giả lập)

1. **`TC-40` (NFR-01):** Đã đóng ngày 03/12 theo phiên UAT độc lập của PCG 19/11 ([TC40_Observation_Sheet.md](TC40_Observation_Sheet.md), Handoff v1.9).
2. **PCG UAT Rerun (36 ca chờ) & S6-04 §8–9:** Cần PCG độc lập chạy lại và ký quyết định nghiệm thu.
   - *Cập nhật 17/12/2026:* Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11 (64 ca: 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn); QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở. Regression.html đối chiếu 36 mã chưa đạt trọn vẹn; 25 ca một phần thiếu ghi chú chi tiết. Log nội bộ không thay thế xác nhận của PCG.
3. **`BLK-06` (VNPAY IPN URL): đã đóng 03/12.** Khôi đã khai báo IPN URL trên merchant sandbox; VNPAY gửi IPN tới site lúc 18:19 ([PAY-L9](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md)).
4. **S6-05 Máy #2: đã đóng 03/12.** Máy #2 ([kết quả](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may2/RESULTS.md)) và Máy #3 ([kết quả](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may3/RESULTS.md)) đều đã chạy đủ B01–B19 (`18 Đạt, 0 Không đạt, 1 Bỏ qua`); chỉ còn điền bảng B01–B19 của Máy #1.
5. **Hoàn thiện trang bìa & bảng phân công trong Word (báo cáo QA/QC; tệp Word ngày 03/12 không có trong gói V7):** Đã có họ tên, MSSV của 5 thành viên và cập nhật đến S6-05 Máy #2 & Máy #3; còn xác nhận số nhóm, tỷ lệ đóng góp và người duyệt cuối.
   - *Cập nhật 17/12/2026:* hồ sơ nộp là Report.pdf, Response.pdf và Evidence-Index.md. Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.
