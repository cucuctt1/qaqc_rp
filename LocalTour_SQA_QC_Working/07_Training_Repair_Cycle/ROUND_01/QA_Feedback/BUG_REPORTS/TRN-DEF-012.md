# TRN-DEF-012 — Mã chết (dead code), hàm trùng lặp, khối catch rỗng, biểu thức điều kiện dư thừa và độ phức tạp cao trên 9 controller PHP và app.js

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-012` |
| **Classification** | Static-analysis finding |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Maintainability / Multiple Controllers & app.js — Chất lượng mã nguồn nội bộ (không làm hỏng luồng chức năng trực tiếp) |
| **Requirement / US / TC / UAT** | Req: `NFR-08` · US: `N/A (Cross-cutting NFR)` · TC: `TC-47` · UAT: `N/A` |
| **Test Tool & Method** | Manual Static Code Inspection (Note: SonarQube server blocked/not run) |
| **Severity** | **Low** |
| **Priority** | **P3** |
| **Reproduction Frequency** | 100% (Static) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** N/A (Static Code)
- **Preconditions:** Truy cập đọc mã nguồn `localtour_project_legacy` tại commit `b6e648c`.
- **Test Data:** So sánh mã nguồn `localtour_project_legacy/src/` đối chiếu `LocalTour_Project/src/`

## 2. Reproduction Steps
1. Rà soát các hàm private mới/bất thường, nhánh điều kiện và khối try/catch trong 10 tệp: `AccountController.php`, `AdminBookingController.php`, `AdminCommentController.php`, `AdminPayoutController.php`, `AdminReviewController.php`, `AdminTourController.php`, `CustomerBookingController.php`, `HostTourController.php`, `PageController.php`, `public/assets/js/app.js`.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Mã nguồn sạch, không chứa hàm private không sử dụng, khối mã trùng lặp, `catch` rỗng nuốt ngoại lệ, biến thừa hoặc điều kiện boolean dư thừa.
- **Actual Behavior (Legacy `b6e648c`):** Phát hiện 10 nhóm code smell/maintainability issue rõ rệt: hàm trùng lặp không dùng (`formatContactSnippetA`/`B`), điều kiện lặp (`(!in_array || !in_array) === true`), hàm rỗng/không dùng (`formatAdminCommentSummary`, `classifyPayoutDisplayState`, `statusBadgeText`, `buildBookingSummaryMeta` 9 tham số, `normalizeHostStatus`, `classifyDisplayTier`), khối `catch (\Throwable $ignored) {}` rỗng ở `AdminReviewController`, và 2 biến không dùng (`$unusedPrecision`, `$fallbackRaw`) ở `PageController`.
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu `LocalTour_Project` không chứa các đoạn mã chết / code smell này.

## 4. Business & User Impact
Làm tăng nợ kỹ thuật, giảm khả năng bảo trì (NFR-08) và sẽ kích hoạt hàng loạt cảnh báo SonarQube (Code Smells / Duplications / Cognitive Complexity) khi quét.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-001` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `AccountController.php; AdminBookingController.php; AdminCommentController.php; AdminPayoutController.php; AdminReviewController.php; AdminTourController.php; CustomerBookingController.php; HostTourController.php; PageController.php; public/assets/js/app.js`
- **Root-Cause Hypothesis:** Các đoạn code smell/dead code được thêm vào trong bản Legacy V1.0 nhằm kiểm tra năng lực phân tích tĩnh và bảo trì.
- **Suggested Investigation Direction:** Xóa toàn bộ các hàm private/biến không sử dụng, gỡ khối catch rỗng và đơn giản hóa điều kiện ở `AdminBookingController.php:80`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Không còn dead code, duplicate private methods, empty catch block, hoặc redundant boolean checks trong 10 tệp nêu trên; `php -l` 0 lỗi.
- **Required Retest Cases:** `Static code review + SonarQube scan (khi server/scanner được bật)`
- **Required Regression Scope:** Smoke test toàn bộ trang Admin/Host/Customer
