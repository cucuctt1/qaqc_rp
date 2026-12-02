# BÁO CÁO PHÂN TÍCH TĨNH SONARQUBE — VÒNG 1

| Thuộc tính | Giá trị |
|---|---|
| **Trạng thái SonarQube** | **BLOCKED / NOT RUN** |
| **SonarQube Server đã cài** | `D:\sonarqube-26.11.0.134175\bin\windows-x86-64\StartSonar.bat` (đang tắt, cổng `9000` không lắng nghe) |
| **Scanner CLI** | `sonar-scanner` chưa cài đặt trong `PATH` |
| **Quality Profile / Quality Gate** | **Chưa xác minh (Not Verified)** — không tự bịa mã quy tắc SonarQube |
| **Commit mục tiêu** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |

## 1. Lý do bị chặn (Blocker Explanation)
1. Máy chủ SonarQube cục bộ chưa được khởi động trên cổng `9000`.
2. Việc khởi động SonarQube Server, mở giao diện web `http://localhost:9000`, tạo project/token QA và cài đặt `sonar-scanner` đòi hỏi quyền cho phép từ người dùng theo mục 8 của quy trình kiểm soát máy tính.
3. Tuân thủ nghiêm nguyên tắc trung thực công cụ: QA **không** gán nhãn `php -l` hay kiểm tra mã nguồn thủ công là kết quả SonarQube và **không** tự tạo mã rule SonarQube giả.

## 2. Kết quả chẩn đoán tĩnh bổ trợ cục bộ (KHÔNG PHẢI SonarQube)

### 2.1. PHP Syntax Lint (`RUN-R1-PHP-01` — `EV-R1-001`)
- Công cụ: `PHP 8.4.0 CLI (php -l)` trên toàn bộ `182` tệp PHP trong `localtour_project_legacy/src/`.
- Kết quả: **`0` lỗi cú pháp**.

### 2.2. Rà soát chất lượng mã nguồn thủ công (đối chiếu Reference — `TRN-DEF-012`)
Phát hiện 10 nhóm vấn đề bảo trì/chất lượng mã nguồn (đã ghi nhận trong **`TRN-DEF-012`**):
- `src/app/controllers/AccountController.php`: 2 hàm private trùng lặp hoàn toàn và không được gọi (`formatContactSnippetA`, `formatContactSnippetB`).
- `src/app/controllers/AdminBookingController.php:80`: biểu thức boolean dư thừa `(!in_array(...) || !in_array(...)) === true`.
- `src/app/controllers/AdminCommentController.php`: hàm private không sử dụng `formatAdminCommentSummary`.
- `src/app/controllers/AdminPayoutController.php`: hàm private không sử dụng lồng nhánh sâu `classifyPayoutDisplayState`.
- `src/app/controllers/AdminReviewController.php:46-49`: khối `catch (\Throwable $ignored) {}` rỗng nuốt ngoại lệ.
- `src/app/controllers/AdminTourController.php`: hàm private không sử dụng `statusBadgeText` với 4 nhánh trả về cùng một chuỗi cố định.
- `src/app/controllers/CustomerBookingController.php`: hàm private không sử dụng `buildBookingSummaryMeta` có 9 tham số.
- `src/app/controllers/HostTourController.php`: hàm private không sử dụng `normalizeHostStatus` có các nhánh trả về trùng lặp.
- `src/app/controllers/PageController.php:64-65`: 2 biến cục bộ không sử dụng (`$unusedPrecision`, `$fallbackRaw`).
- `src/public/assets/js/app.js:342-364`: hàm không sử dụng lồng nhánh sâu `classifyDisplayTier`, biến thừa `unusedFlag` và toán tử ba ngôi có 2 nhánh giống nhau.

## 3. Điều kiện gỡ chặn cho Vòng 2
Cần người dùng cho phép khởi động `StartSonar.bat`, cấp token SonarQube QA và cho phép chạy `sonar-scanner` (hoặc `npx sonarqube-scanner`) trên `localtour_project_recovery` ở Vòng 2.
