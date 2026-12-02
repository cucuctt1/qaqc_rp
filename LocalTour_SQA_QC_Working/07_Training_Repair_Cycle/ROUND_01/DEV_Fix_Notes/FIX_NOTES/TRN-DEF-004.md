# FIX NOTE — TRN-DEF-004

| Thuộc tính | Giá trị |
|---|---|
| **Original QA Defect ID** | `TRN-DEF-004` |
| **Original QA Report Reference** | `../QA_Feedback/BUG_REPORTS/TRN-DEF-004.md` |
| **Reported Severity / Priority** | High / P1 |
| **Affected Requirement / US / TC / UAT** | `FR-11` · `US-14` · `TC-14` · `UAT-28` |
| **Fix Commit** | `0861105` (`fix(TRN-DEF-004): allow 100% refund equal to paid_now_vnd`) |
| **Developer Verification Status** | **Implemented and developer-tested** (`Fixed — Retest Pending`) |

## 1. DEV Response
DEV Response — `TRN-DEF-004`: Điều tra mã nguồn tại `AdminChangeRequestController.php:120` xác nhận điều kiện `(int) $digits >= $paid` từ chối mọi yêu cầu hoàn tiền đúng 100% (`refund == paid_now_vnd`). Đã sửa toán tử thành `>` và xác minh thực tế trên `http://127.0.0.1:8091`: hoàn đúng `1.440.000đ` (100%) trả HTTP `303` thành công, hoàn `1.440.001đ` trả HTTP `422` từ chối.

## 2. Root Cause & Technical Explanation
- **Relevant Source Locations:** `src/app/controllers/AdminChangeRequestController.php:120` (`validateDecision()`)
- **Confirmed Root Cause:** Toán tử so sánh biên trên bị đặt là `(int) $digits >= $paid` thay vì `(int) $digits > $paid`, mâu thuẫn với thông báo lỗi và nghiệp vụ cho phép hoàn tối đa bằng số tiền khách đã thanh toán (`[0, paid_now_vnd]`).

## 3. Repair Strategy & Actual Changes
- `AdminChangeRequestController.php`: đổi `(int) $digits >= $paid` thành `(int) $digits > $paid`.
- **Database Migration:** Không yêu cầu.

## 4. Developer Verification Results
- **Before Repair (`b6e648c`):** Hoàn tiền 100% bị từ chối với lỗi validation HTTP 422 (tham chiếu QA `EV-R1-009`).
- **After Repair (`5fb5ba6`):** `DEV-HTTP-004` PASS — gửi `POST /admin/change-requests/{id}/decide` với `refund = 1440001` (`paid + 1`) trả HTTP `422`; gửi `refund = 1440000` (`paid`, 100%) trả HTTP `303` và chuyển trạng thái thành công.
- **Evidence Links:** `05_Evidence/training/round_01/dev_run_01/selenium/dev_run1_verification_results.json`.

## 5. Side Effects, Limitations & Retest Scope
- **Potential Side Effects:** Trung bình — ảnh hưởng luồng tài chính hoàn tiền; vẫn chặn chặt giá trị âm, không phải số nguyên và `> paid_now_vnd`.
- **Recommended QA Retest:** `TC-14`, `UAT-28`.
- **Required Regression Cases:** `TC-24`, `TC-28`.
- **Rollback Instructions:** `git -C localtour_project_recovery revert 0861105`.
