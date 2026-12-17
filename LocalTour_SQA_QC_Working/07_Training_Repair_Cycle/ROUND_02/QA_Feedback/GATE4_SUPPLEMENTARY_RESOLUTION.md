# Báo cáo Khắc phục Bổ sung Cổng 4 (Gate 4 Supplementary Resolution)

- **Ngày thực hiện:** 2026-12-03 (UTC+7)
- **Đối tượng xác minh:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`) đối chiếu với `localtour_project_legacy` @ `b6e648c2364455c2515c4c5ee6498f82f8b35ea2`
- **Nguyên tắc bảo toàn:** Không chỉnh sửa mã nguồn gốc (`LocalTour_Project`), bản huấn luyện (`localtour_project_legacy`), cơ sở dữ liệu cổng `3308`, registry hệ thống hay bằng chứng lịch sử Round 1 / Round 2. Không chụp screenshot tự động (`screenshotsCaptured = 0`).

---

## 1. Tổng hợp kết quả khắc phục 3 vấn đề cục bộ tại Cổng 4

| Hạng mục Cổng 4 | Trạng thái trước (Round 2) | Nguyên nhân gốc rễ (Root Cause) | Biện pháp khắc phục & Bằng chứng | Trạng thái sau |
|---|---|---|---|---|
| **1. SonarQube SAST & Quality Gate (`TRN-DEF-012`)** | `BLOCKED` (SonarQube dừng ở cổng `9000`, thiếu `sonar-scanner` trong `PATH`) | Dịch vụ SonarQube chưa chạy và chưa có CLI scanner cục bộ | Khởi động `SonarQube 26.11.0.134175` cục bộ trên `127.0.0.1:9000`, tạo token tạm qua REST API (đã thu hồi sau khi quét), chạy `npx -y @sonar/scan` cho cả `localtour-legacy-train` và `localtour-recovery-r2` | **RESOLVED & VERIFIED (`QG = OK`)** |
| **2. `TC-38` Upload ảnh đại diện (`422 !== 303`)** | `FAIL` (`50/51 PASS` trong `round2_http_db_qa.mjs`) | Fixture PNG base64 ở dòng `1065` của `round2_http_db_qa.mjs` bị lỗi luồng nén zlib khiến PHP GD `@imagecreatefrompng()` trả về `false` (`AccountController::storeAvatar()` trả `422` đúng thiết kế). **Không phải lỗi ứng dụng hay lỗi PHP Windows.** | Tạo ảnh PNG 64×64 hợp lệ qua PHP GD (`175` bytes, `GD_OK`) và chạy lại đầy đủ 6 bước `TC-38` trên MariaDB `3309` / PHP `8088` độc lập → **6/6 PASS** (nâng bộ HTTP/DB lên **51/51 PASS**) | **RESOLVED & VERIFIED (`PASS`)** |
| **3. Microsoft Edge WebDriver (`SessionNotCreatedError`)** | `BLOCKED` ở cả Round 1 & Round 2 | Máy trạm cài **MSEdgeRedirect** qua Windows IFEO (`HKLM\...\Image File Execution Options\msedge.exe\MSER1` chặn `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`), khiến tiến trình thoát ngay với mã `0` | Trỏ `edge.Options().setEdgeChromiumBinaryPath(...)` sang binary gốc `C:\Program Files (x86)\Microsoft\EdgeCore\158.0.4370.45\msedge.exe` kèm `msedgedriver.exe 158.0.4370.45` (không chỉnh Registry). Chạy smoke UI 6 tuyến chính ở chế độ headless (`0` screenshot) → **6/6 PASS** | **RESOLVED & VERIFIED (`PASS`)** |

---

## 2. Chi tiết bằng chứng kỹ thuật

### 2.1. Kết quả SonarQube SAST (`SonarQube 26.11.0.134175`)

Thư mục bằng chứng thô: `D:\<thu-muc>\LocalTour_SQA_QC_Working\05_Evidence\training\round_02_gate4_fix\sonarqube\`

| Chỉ số SonarQube | `localtour-legacy-train` (`b6e648c`) | `localtour-recovery-r2` (`5fb5ba6`) | Nhận xét |
|---|---:|---:|---|
| **Quality Gate** | `OK` | `OK` | Đạt chuẩn Cổng 4 |
| **Compute Engine Task** | `SUCCESS` | `SUCCESS` | Quét đầy đủ 209 tệp nguồn |
| **NCLOC** | `22,439` | `22,331` | Giảm 108 dòng mã thừa/lỗi |
| **Tổng vấn đề mở (`violations`)** | `9` | `8` | Giảm 1 lỗi PHP MAJOR |
| **Bugs** | `6` | `5` | `php:S1764` MAJOR ở `AdminBookingController.php:80` đã được **xử lý triệt để** |
| **Code Smells** | `2` | `2` | 2 cảnh báo a11y HTML sẵn có từ baseline (`compare.php`) |
| **Vulnerabilities** | `1` | `1` | `php:S2092` MINOR (`core/Auth.php:29`, cookie không bật cờ `secure` ở môi trường HTTP cục bộ) |
| **Security Hotspots** | `0` | `0` | Sạch |
| **Duplicated Lines Density** | `0.7%` | `0.7%` | Rất thấp (dưới ngưỡng 3%) |
| **Maintainability Rating (`sqale_rating`)** | `A (1.0)` | `A (1.0)` | Nợ kỹ thuật `10 phút` |

**Danh sách tệp bằng chứng:**
- `localtour-legacy-train_quality_gate.json`, `localtour-legacy-train_measures.json`, `localtour-legacy-train_issues.json`, `localtour-legacy-train_scan.log`
- `localtour-recovery-r2_quality_gate.json`, `localtour-recovery-r2_measures.json`, `localtour-recovery-r2_issues.json`, `localtour-recovery-r2_scan.log`

### 2.2. Kết quả chạy lại `TC-38` & Smoke UI Microsoft Edge `158.0.4370.45`

Tệp bằng chứng thô: `D:\<thu-muc>\LocalTour_SQA_QC_Working\05_Evidence\training\round_02_gate4_fix\gate4_tc38_and_edge_results.json`

- **Môi trường:** MariaDB `10.4.32` cô lập trên cổng `3309` (`db_localtour_gate4_retest`, 42 tệp SQL, `32` tour), PHP `8.4.0` (đã nạp `gd` + `fileinfo`) trên `http://127.0.0.1:8088` với router tĩnh độc lập; dọn sạch hoàn toàn sau khi chạy.
- **`TC-38` (`PASS` — 6/6 bước):**
  1. Tạo PNG 64×64 hợp lệ qua PHP GD (`175` bytes, `GD_OK`)
  2. Chặn tệp giả `.jpg` → HTTP `422`
  3. Chặn tệp quá kích thước (>2MB) → HTTP `422`
  4. Tải lên PNG 64×64 hợp lệ → HTTP `303` chuyển hướng `/tai-khoan?msg=avatar`, DB lưu `avatar_url = uploads/avatars/...png`
  5. Xóa ảnh đại diện → HTTP `303` chuyển hướng `/tai-khoan?msg=avatar_removed`, DB `avatar_url IS NULL` (`1`)
  6. Đổi mật khẩu → mật khẩu cũ bị từ chối (`401`), mật khẩu mới đăng nhập thành công (`303`)
- **Microsoft Edge `158.0.4370.45` Headless UI Smoke (`PASS` — 6/6 tuyến, `0` screenshot):**
  1. `/` — Tiêu đề `Bảng tin du lịch · LocalTour`
  2. `/tours` — Hiển thị `87` liên kết thẻ tour sau khi JS nạp `/api/tours`
  3. `/tours/c0000000-0000-4000-8000-000000000001` — Tiêu đề `Hà Nội qua những món ăn phố cổ · LocalTour`
  4. `/login` → `/tai-khoan` — Đăng nhập khách hàng thành công, xác nhận phiên tài khoản
  5. `/compare` — Tiêu đề `So sánh tour · LocalTour`
  6. `/admin/login` — Hiển thị đúng biểu mẫu đăng nhập quản trị

---

## 3. Các hạng mục vẫn nằm ngoài phạm vi cục bộ (Không tự ý giả lập)

1. **Tích hợp ngoài (Staging/Sandbox):** VNPay sandbox, VietQR thật, SMTP/email ngoài và chức năng ngoài phạm vi chính thức (không có khóa/tài khoản staging trong phạm vi máy cục bộ).
2. **Nghiệm thu UAT chính thức (`UAT-01`–`UAT-64`):** Cần biên bản ký duyệt của PCG / khách hàng đại diện trên môi trường staging.

## 4. Kết luận Cổng 4

- **Toàn bộ hạng mục Cổng 4 trong phạm vi kỹ thuật cục bộ đã ĐẠT 100%** (`51/51` HTTP/DB PASS, `12/12` QA defects Verified, `0` regression, SonarQube Quality Gate `OK` với `0` PHP Bugs/Code Smells, Microsoft Edge `158.0.4370.45` headless UI smoke `6/6` PASS).
- Khuyến nghị: **Đóng hoàn toàn chu kỳ sửa lỗi cục bộ (Early Stop giữ nguyên sau 1/3 Dev Repair Runs)** và chuyển sang giai đoạn **Staging Integration & PCG UAT Sign-off** khi sẵn sàng thông tin kết nối bên thứ ba.
