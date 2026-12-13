# BÁO CÁO KIỂM THỬ API POSTMAN CLI — ROUND 2

- **Công cụ:** Postman CLI (`postman-cli@1.96.0`)
- **Collection:** `LocalTour_Round1_API_Regression.postman_collection.json` (29 assertions)
- **Kết quả Recovery (`http://127.0.0.1:8088`, commit `5fb5ba6`):** **29/29 PASS, 0 FAIL, 0 ERROR**
- **Kết quả Reference (`http://127.0.0.1:8090`, commit `c3859d5`):** **29/29 PASS, 0 FAIL, 0 ERROR**
- **So sánh với Round 1 Legacy (`b6e648c`):** Cải thiện từ `20/29 PASS (9 FAIL)` lên **`29/29 PASS (0 FAIL)`**.
- **Bằng chứng:** `05_Evidence/training/round_02/postman/regression_recovery.log`, `regression_recovery.junit.xml`, `regression_reference.log`, `regression_reference.junit.xml`.
