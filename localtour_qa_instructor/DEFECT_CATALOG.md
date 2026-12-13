# DANH MỤC LỖI CẤY CÓ KIỂM SOÁT (DEFECT CATALOG — INSTRUCTOR ONLY)

> **BẢO MẬT GIẢNG VIÊN:** Không sao chép tệp này vào `localtour_project_legacy/`.

## 1. Thống kê phân bổ 40 nguyên nhân gốc (`SEED-001` – `SEED-040`)

| Phân loại | Phân bổ thực tế | Mục tiêu |
|---|---|---|
| **Theo công cụ chính** | Postman: `12`, Selenium: `10`, JMeter: `8`, SonarQube: `10` | 12 / 10 / 8 / 10 (Tổng 40) |
| **Theo độ khó** | Easy: `10`, Medium: `16`, Hard: `10`, Expert: `4` | 10 / 16 / 10 / 4 (Tổng 40) |
| **Theo mức nghiêm trọng** | Critical: `0`, High: `13`, Medium: `20`, Low: `7` | Không làm yếu bảo mật |
| **Trạng thái xác minh** | `UNVERIFIED`: `40` (chờ CSDL cách ly 3308 + SonarQube server/scanner; đã kiểm tra cú pháp & patch 40/40) | Trung thực, không bịa kết quả |

## 2. Danh sách chi tiết

| Seed_ID | Công cụ chính | Độ khó | Mức độ | Must | Tệp & Phương thức | Tóm tắt lỗi cấy | Patch |
|---|---|---|---|---|---|---|---|
| `SEED-001` | Postman | Easy | High | Must | `src/app/controllers/TourListController.php:129` (`TourListController::advancedFilters`) | Returns HTTP 422 because condition uses >= | `fix_patches/SEED-001.patch` |
| `SEED-002` | Postman | Easy | Medium | Must | `src/app/controllers/TourListController.php:64` (`TourListController::apiIndex`) | Returns HTTP 400 because condition uses >= | `fix_patches/SEED-002.patch` |
| `SEED-003` | Postman | Medium | High | Must | `src/app/controllers/CompareController.php:63` (`CompareController::apiIndex`) | Returns HTTP 422 max=3 because condition uses >= | `fix_patches/SEED-003.patch` |
| `SEED-004` | Postman | Medium | High | Must | `src/app/controllers/ScheduleController.php:69` (`ScheduleController::apiAvailability`) | Returns enough=false because condition uses < | `fix_patches/SEED-004.patch` |
| `SEED-005` | Postman | Hard | High | Must | `src/app/controllers/BookingController.php:250` (`BookingController::validatedForm`) | Returns 422 because condition uses >= | `fix_patches/SEED-005.patch` |
| `SEED-006` | Postman | Medium | Medium | Should | `src/app/controllers/BookingController.php:360` (`BookingController::extraOption`) | Sets perPerson=false when unit is capitalized | `fix_patches/SEED-006.patch` |
| `SEED-007` | Postman | Easy | Medium | Must | `src/app/controllers/TourCommentController.php:56` (`TourCommentController::index`) | Returns has_more=true because condition uses <= | `fix_patches/SEED-007.patch` |
| `SEED-008` | Postman | Medium | Medium | Must | `src/app/controllers/TourCommentController.php:75` (`TourCommentController::store`) | Returns HTTP 422 because condition uses >= | `fix_patches/SEED-008.patch` |
| `SEED-009` | Postman | Hard | High | Must | `src/app/controllers/ReviewController.php:148` (`ReviewController::validate`) | Rejects 10-char review because condition uses <= | `fix_patches/SEED-009.patch` |
| `SEED-010` | Postman | Medium | High | Must | `src/app/controllers/AdminSettingController.php:88` (`AdminSettingController::validate`) | Returns HTTP 422 because condition uses < 100 | `fix_patches/SEED-010.patch` |
| `SEED-011` | Postman | Hard | High | Must | `src/app/controllers/AdminChangeRequestController.php:120` (`AdminChangeRequestController::validate`) | Returns HTTP 422 because condition uses >= $paid | `fix_patches/SEED-011.patch` |
| `SEED-012` | Postman | Expert | High | Must | `src/app/controllers/TourSocialController.php:60` (`TourSocialController::apiState`) | Returns HTTP 400 because condition uses >= | `fix_patches/SEED-012.patch` |
| `SEED-013` | Selenium | Easy | Medium | Must | `src/public/assets/js/compare.js:114` (`compare.js::toggle`) | Blocks 3rd tour with limit warning (MAX - 1) | `fix_patches/SEED-013.patch` |
| `SEED-014` | Selenium | Easy | Low | Must | `src/public/assets/js/tour-list.js:158` (`tour-list.js::advancedCount`) | Badge count omits hotelPickup | `fix_patches/SEED-014.patch` |
| `SEED-015` | Selenium | Medium | Medium | Must | `src/public/assets/js/tour-list.js:141` (`tour-list.js::readAdvanced`) | Clears both price inputs because +minPrice >= +maxPrice | `fix_patches/SEED-015.patch` |
| `SEED-016` | Selenium | Medium | Medium | Must | `src/public/assets/js/tour-list.js:163` (`tour-list.js::formatDay`) | Renders MM/DD/YYYY (swapped month/day) | `fix_patches/SEED-016.patch` |
| `SEED-017` | Selenium | Hard | High | Must | `src/public/assets/js/booking.js:150` (`booking.js::selectedExtras`) | Uses fixed quantity=1, causing 409 price_changed on submit | `fix_patches/SEED-017.patch` |
| `SEED-018` | Selenium | Medium | Medium | Must | `src/public/assets/js/booking.js:127` (`booking.js::maxGuests`) | Caps guest selector at min(maxGroup, remaining)-1 | `fix_patches/SEED-018.patch` |
| `SEED-019` | Selenium | Medium | Medium | Must | `src/public/assets/js/tour-detail.js:174` (`tour-detail.js::render`) | Disables + button at total == max - 1 | `fix_patches/SEED-019.patch` |
| `SEED-020` | Selenium | Easy | Low | Should | `src/public/assets/js/tour-comments.js:63` (`tour-comments.js::setCount`) | Hides badge when total == 1 (checks total > 1) | `fix_patches/SEED-020.patch` |
| `SEED-021` | Selenium | Hard | Medium | Should | `src/public/assets/js/tour-social.js:97` (`tour-social.js::labelled`) | Displays '0' next to Like/Comment button (count >= 0) | `fix_patches/SEED-021.patch` |
| `SEED-022` | Selenium | Hard | High | Must | `src/app/controllers/AdminDashboardController.php:109` (`AdminDashboardController::withLabels`) | Renders 'Tháng -M/YYYY' using substr($key, 4, 2) | `fix_patches/SEED-022.patch` |
| `SEED-023` | JMeter | Medium | Medium | Must | `src/app/controllers/TourListController.php:208` (`TourListController::presentTour`) | Executes 2 extra SP calls per tour row (N+1) | `fix_patches/SEED-023.patch` |
| `SEED-024` | JMeter | Medium | Medium | Must | `src/app/controllers/TourDetailController.php:71` (`TourDetailController::apiShow`) | Calls sections() twice, doubling 9 SP calls | `fix_patches/SEED-024.patch` |
| `SEED-025` | JMeter | Hard | Medium | Should | `src/app/controllers/TourListController.php:161` (`TourListController::apiDestinations`) | Also queries full tour catalog and JSON encodes/decodes it | `fix_patches/SEED-025.patch` |
| `SEED-026` | JMeter | Medium | Medium | Should | `src/app/controllers/TourListController.php:170` (`TourListController::apiCategories`) | Calls destinations() + categories() twice redundantly | `fix_patches/SEED-026.patch` |
| `SEED-027` | JMeter | Hard | High | Must | `src/app/controllers/ScheduleController.php:70` (`ScheduleController::apiAvailability`) | Calls find() twice and tickets() twice per request | `fix_patches/SEED-027.patch` |
| `SEED-028` | JMeter | Hard | Medium | Should | `src/app/controllers/CompareController.php:73` (`CompareController::apiIndex`) | Re-fetches tours($ids) a second time when building rows | `fix_patches/SEED-028.patch` |
| `SEED-029` | JMeter | Expert | High | Must | `src/app/controllers/TourCommentController.php:52` (`TourCommentController::index`) | Re-calls comments->list() inside array_map per row | `fix_patches/SEED-029.patch` |
| `SEED-030` | JMeter | Expert | High | Must | `src/app/controllers/TourSocialController.php:66` (`TourSocialController::apiState`) | Loops per single ID causing N SP calls per request | `fix_patches/SEED-030.patch` |
| `SEED-031` | SonarQube | Easy | Low | Should | `src/app/controllers/PageController.php:64` (`PageController::percent`) | $unusedPrecision and $fallbackRaw assigned but never read | `fix_patches/SEED-031.patch` |
| `SEED-032` | SonarQube | Easy | Low | Should | `src/app/controllers/AdminTourController.php:59` (`AdminTourController::statusBadgeText`) | Literal repeated 4x in unused private method | `fix_patches/SEED-032.patch` |
| `SEED-033` | SonarQube | Easy | Medium | Should | `src/app/controllers/AdminBookingController.php:80` (`AdminBookingController::index`) | Duplicate !in_array() || !in_array() === true | `fix_patches/SEED-033.patch` |
| `SEED-034` | SonarQube | Medium | Medium | Should | `src/app/controllers/AdminPayoutController.php:152` (`AdminPayoutController::classifyPayoutDisplayState`) | Deeply nested 4-level if/else chain exceeding threshold | `fix_patches/SEED-034.patch` |
| `SEED-035` | SonarQube | Medium | Low | Should | `src/app/controllers/AdminReviewController.php:45` (`AdminReviewController::index`) | Empty catch (\Throwable $ignored) {} | `fix_patches/SEED-035.patch` |
| `SEED-036` | SonarQube | Easy | Low | Should | `src/app/controllers/AdminCommentController.php:137` (`AdminCommentController::formatAdminCommentSummary`) | Unused private static method formatAdminCommentSummary | `fix_patches/SEED-036.patch` |
| `SEED-037` | SonarQube | Medium | Medium | Should | `src/app/controllers/HostTourController.php:79` (`HostTourController::normalizeHostStatus`) | Duplicate return 'editable' and duplicate return 'locked' | `fix_patches/SEED-037.patch` |
| `SEED-038` | SonarQube | Medium | Low | Should | `src/app/controllers/CustomerBookingController.php:135` (`CustomerBookingController::buildBookingSummaryMeta`) | 9 parameters on buildBookingSummaryMeta() | `fix_patches/SEED-038.patch` |
| `SEED-039` | SonarQube | Hard | Medium | Should | `src/app/controllers/AccountController.php:86` (`AccountController::formatContactSnippetA/B`) | Identical 12-line formatting methods A and B | `fix_patches/SEED-039.patch` |
| `SEED-040` | SonarQube | Expert | Medium | Should | `src/public/assets/js/app.js:21` (`app.js::classifyDisplayTier`) | Unused var, identical ternary/if branches, nested complexity | `fix_patches/SEED-040.patch` |
