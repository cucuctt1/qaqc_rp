# TRN-DEF-009 — Lỗi biên bình luận tour: từ chối bình luận đúng 500 ký tự, phân trang has_more sai khi chia hết và ẩn bộ đếm khi có đúng 1 bình luận

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-009` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Tour Comments — Đăng bình luận, phân trang và hiển thị tổng số bình luận |
| **Requirement / US / TC / UAT** | Req: `FR-34` · US: `US-34` · TC: `TC-34` · UAT: `UAT-58` |
| **Test Tool & Method** | Node.js HTTP/DB Runner (TC-34) + Source comparison |
| **Severity** | **Medium** |
| **Priority** | **P2** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Customer / Guest
- **Preconditions:** Khách đăng nhập và gửi bình luận tới `POST /api/tours/{id}/comments`.
- **Test Data:** Bình luận có độ dài đúng 500 ký tự (`TourCommentModel::CONTENT_MAX_LENGTH`); tour có tổng bình luận = 1 hoặc bội số của `PAGE_SIZE`

## 2. Reproduction Steps
1. Gửi bình luận dài đúng 500 ký tự tới `POST /api/tours/{tour_id}/comments`.
2. Gọi `GET /api/tours/{tour_id}/comments?page=1` khi `total == PAGE_SIZE`.
3. Mở trang chi tiết tour có đúng 1 bình luận công khai và quan sát badge tổng số bình luận.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** (1) Bình luận 500 ký tự trả HTTP 201 Created; (2) `has_more` trả `false` khi `page * page_size == total`; (3) Badge tổng bình luận hiển thị `1` khi `total == 1`.
- **Actual Behavior (Legacy `b6e648c`):** (1) Bình luận 500 ký tự bị từ chối HTTP 422 (TC-34 FAIL: `expected 201, actual 422`); (2) `has_more` trả `true` khi `page * page_size == total`; (3) `tour-comments.js` ẩn badge đếm khi `total == 1` (`state.total > 1`).
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu chấp nhận 500 ký tự (HTTP 201), tính `has_more` với `< $total`, và hiển thị badge khi `state.total > 0`.

## 4. Business & User Impact
Người dùng viết bình luận đúng giới hạn 500 ký tự bị báo lỗi; giao diện hiển thị sai số bình luận (ẩn khi có 1 bình luận) và hiện nút tải thêm thừa.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-009` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/TourCommentController.php:61,78; src/public/assets/js/tour-comments.js:63`
- **Root-Cause Hypothesis:** Các toán tử biên bị đổi (`>` -> `>=`, `<` -> `<=`, `> 0` -> `> 1`).
- **Suggested Investigation Direction:** Khôi phục `< $total` cho `has_more`, `> CONTENT_MAX_LENGTH` cho kiểm tra độ dài và `state.total > 0` trong `tour-comments.js`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Bình luận 500 ký tự trả 201, 501 ký tự trả 422; `has_more` đúng ở biên trang; badge hiển thị `1` khi có 1 bình luận.
- **Required Retest Cases:** `TC-34, UAT-58`
- **Required Regression Scope:** TC-35 (kiểm duyệt ẩn/hiện bình luận cập nhật đúng tổng)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `aa91c16`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `regression_recovery.junit.xml (29/29 PASS); round2_http_db_qa.log (TC-34 PASS); round2_boundary_retests.log (ok 4 PASS: 500->201, 1000->201, 1001->422, has_more=false)`
- **Nhận xét QA:** Đã xác minh lưu ý của Dev: cả Reference và Recovery định nghĩa CONTENT_MAX_LENGTH = 1000; kiểm thử độc lập xác nhận 500 ký tự -> 201, 1000 ký tự -> 201, 1001 ký tự -> 422, has_more=false ở trang cuối.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
