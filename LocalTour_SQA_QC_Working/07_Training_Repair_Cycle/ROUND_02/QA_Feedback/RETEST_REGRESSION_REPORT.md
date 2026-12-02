# BÁO CÁO KIỂM THỬ LẠI (RETEST) & HỒI QUY (REGRESSION) — ROUND 2

- **Phạm vi Retest:** Toàn bộ 12 lỗi `TRN-DEF-001` .. `TRN-DEF-012` trên commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`).
- **Kết quả Retest:** **12/12 `Verified`**, **0 `Reopened`**.
- **Phạm vi Regression:**
  - `php -l` (`182/182` PASS)
  - `tests/automated/run.php` (`8 pass, 0 fail`)
  - Postman CLI Regression (`29/29 PASS`, khớp Reference `29/29`)
  - Full HTTP/DB E2E (`50/51 PASS`, bao gồm các luồng `TC-01..02`, `05..09`, `12..21`, `23..32`, `34..37`, `39`, `46..47`; không có bất kỳ lỗi hồi quy nào phát sinh từ 12 commit sửa lỗi).
  - JMeter Load Regression (`150/150` samples, `0.00%` error, `20.0 ms` avg).
- **Lỗi hồi quy mới phát hiện:** **0**.
