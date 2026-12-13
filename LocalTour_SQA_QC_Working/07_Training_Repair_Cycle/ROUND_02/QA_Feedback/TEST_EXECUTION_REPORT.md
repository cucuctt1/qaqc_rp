# BÁO CÁO THỰC THI KIỂM THỬ — QA/QC ROUND 2

- **Build mục tiêu:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`)
- **Ngày thực thi:** 2026-12-03
- **Môi trường:** `ENV-TRAIN-R2-LOCAL` (PHP 8.4.0, MariaDB 10.4.32 cổng `3309`, Recovery `:8088`/`:8089`, Reference `:8090`)

## Tổng hợp kết quả theo bộ kiểm thử

| Bộ kiểm thử | Công cụ | Kết quả Round 1 (Legacy) | Kết quả Round 2 (Recovery) | Đánh giá |
| --- | --- | --- | --- | --- |
| PHP Syntax Lint (`src/`) | `php -l` | 182/182 (0 lỗi) | **182/182 (0 lỗi)** | PASS |
| PHP Automated Suite | `tests/automated/run.php` | 8 pass, 0 fail (1 skip) | **8 pass, 0 fail (1 skip)** | PASS |
| API Regression (29 assertions) | Postman CLI 1.96.0 | 20/29 PASS (9 FAIL) | **29/29 PASS (0 FAIL)** | PASS (khớp Reference 29/29) |
| HTTP/DB E2E Suite | Node `node:test` (`round2_http_db_qa.mjs`) | 37 pass, 12 fail | **50/51 PASS** (TC-38 env 422) | PASS (0 lỗi hồi quy) |
| Targeted Boundary Retests | Node `node:test` (`round2_boundary_retests.mjs`) | 5/5 reproduced | **TRN-DEF-004, 006, 009, 010 PASS** (008 PASS qua TC-36) | PASS |
| UI Browser Verification | Selenium 4.51.0 + Chrome Headless | 0/5 PASS (5 FAIL) | **5/5 PASS (5 PNG thật)** | PASS |
| Load & Performance (10 VU × 5) | Apache JMeter 5.6.3 | Avg `275.0 ms`, Max `621 ms` | **Avg `20.0 ms`, p95 `46 ms`, Max `68 ms`, 0.0% err** | PASS (khớp Reference `17.5 ms`) |
| Static Code Parity (`TRN-DEF-012`) | Diff & Manual Review | 10 tệp chứa 127 dòng code smell | **10/10 tệp khớp Reference (`-127` LOC)** | PASS (SonarQube Blocked) |
