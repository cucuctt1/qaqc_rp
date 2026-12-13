# SO SÁNH PHÂN TÍCH TĨNH (STATIC ANALYSIS COMPARISON) — DEVELOPER REPAIR RUN 1

| Thuộc tính | Giá trị |
|---|---|
| **Commit trước sửa (Baseline)** | `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` (`recovery-baseline`) |
| **Commit sau sửa (Submitted)** | `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) |
| **Trạng thái SonarQube Server** | **BLOCKED / NOT RUN** (cổng `9000` đang tắt, `sonar-scanner` chưa cài trong `PATH` — chưa được cấp quyền khởi động máy chủ/cài đặt phần mềm) |
| **Công cụ kiểm tra tĩnh đã chạy** | `PHP 8.4.0 CLI (php -l)` trên 182 tệp PHP + rà soát đối chiếu mã nguồn trực tiếp trên 10 tệp thuộc `TRN-DEF-012` |

---

## 1. Kết quả kiểm tra cú pháp (`php -l`)

| Lần kiểm tra | Commit | Tổng tệp PHP | Lỗi cú pháp | Bằng chứng |
|---|---|---:|---:|---|
| Trước sửa (QA R1) | `b6e648c` | 182 | 0 | `05_Evidence/training/round_01/php/php_lint.log` |
| Sau sửa (Dev Run 1) | `5fb5ba6` | 182 | **0** | `05_Evidence/training/round_01/dev_run_01/php/after_php_lint.log` |

## 2. So sánh 10 nhóm vấn đề chất lượng mã nguồn (`TRN-DEF-012`)

| Tệp mã nguồn | Hiện trạng trước sửa (`b6e648c`) | Sau sửa (`5fb5ba6`) | Commit |
|---|---|---|---|
| `src/app/controllers/AccountController.php` | 2 hàm private trùng lặp không dùng (`formatContactSnippetA`, `formatContactSnippetB`) | Đã xóa sạch (`-30` dòng) | `5fb5ba6` |
| `src/app/controllers/AdminBookingController.php` | Điều kiện lặp `(!in_array(...) \|\| !in_array(...)) === true` | Đơn giản hóa thành `!in_array($status, self::FILTERS, true)` | `5fb5ba6` |
| `src/app/controllers/AdminCommentController.php` | Hàm private không dùng `formatAdminCommentSummary` | Đã xóa sạch (`-5` dòng) | `5fb5ba6` |
| `src/app/controllers/AdminPayoutController.php` | Hàm private không dùng lồng nhánh sâu `classifyPayoutDisplayState` | Đã xóa sạch (`-30` dòng) | `5fb5ba6` |
| `src/app/controllers/AdminReviewController.php` | Khối `try { $page = max(1, $page); } catch (\Throwable $ignored) {}` rỗng nuốt ngoại lệ | Đã gỡ khối `try/catch` rỗng thừa (`-4` dòng) | `5fb5ba6` |
| `src/app/controllers/AdminTourController.php` | Hàm private không dùng `statusBadgeText` với 4 nhánh trả chuỗi giống nhau | Đã xóa sạch (`-14` dòng) | `5fb5ba6` |
| `src/app/controllers/CustomerBookingController.php` | Hàm private không dùng `buildBookingSummaryMeta` (9 tham số) | Đã xóa sạch (`-5` dòng) | `5fb5ba6` |
| `src/app/controllers/HostTourController.php` | Hàm private không dùng `normalizeHostStatus` với nhánh trả trùng lặp | Đã xóa sạch (`-13` dòng) | `5fb5ba6` |
| `src/app/controllers/PageController.php` | 2 biến cục bộ không sử dụng (`$unusedPrecision`, `$fallbackRaw`) | Đã xóa sạch (`-2` dòng) | `5fb5ba6` |
| `src/public/assets/js/app.js` | Hàm không dùng `classifyDisplayTier`, biến thừa `unusedFlag`, ternary 2 nhánh giống nhau | Đã xóa sạch (`-24` dòng) | `5fb5ba6` |

## 3. Giới hạn & Khuyến nghị cho QA Vòng 2

- Không có bất kỳ ngoại lệ loại trừ tệp (`sonar.exclusions`) hay tắt quy tắc nào được thêm vào để che giấu lỗi.
- Khi người dùng cho phép khởi động SonarQube Server (`D:\sonarqube-26.11.0.134175`) và cấu hình `sonar-scanner`, QA cần chạy quét chính thức trên commit `5fb5ba6` để xác nhận Quality Gate độc lập.
