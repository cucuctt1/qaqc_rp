# HƯỚNG DẪN THỰC THI CÔNG CỤ KIỂM THỬ (TOOL EXECUTION RUNBOOK)

Tài liệu tổng hợp trạng thái cài đặt và lệnh CLI sẵn sàng cho 4 công cụ kiểm thử đã cài trên máy + bộ test tự động PHP.

## 1. Trạng thái công cụ đã xác minh (2026-12-02)

| Công cụ | Phiên bản / Đường dẫn xác minh | Trạng thái | Lưu ý |
|---|---|---|---|
| **PHP Automated Suite** | PHP 8.4.0 (`tests/automated/run.php`) | **Đã chạy (19 PASS, 1 SKIP)** | Chạy offline, không cần screenshot |
| **Postman CLI** | `postman-cli@1.96.0` (`postman`) | **Sẵn sàng** | Collection có đủ `pm.test(...)`: `LocalTour_API_Postman_Collection.json` |
| **Apache JMeter** | `5.6.3` (`D:\apache-jmeter-5.6.3\bin\jmeter.bat`), Java `21.0.12.1` | **Sẵn sàng** | Test plan CLI: `LocalTour_LoadTest.jmx` |
| **Selenium (npm)** | `selenium-webdriver@4.51.0` (`C:\Users\Minht\node_modules\selenium-webdriver`) | **Sẵn sàng (đã tạm dừng theo quy tắc)** | Script: `selenium_smoke.mjs` (`CAPTURE_SCREENSHOTS=false` mặc định) |
| **SonarQube** | `D:\sonarqube-26.11.0.134175\bin\windows-x86-64\StartSonar.bat` | **Server chưa khởi động / chưa có `sonar-scanner` trong PATH** | File cấu hình: `sonar-project.properties` |
| **Local Web & DB** | `mysqld` port `3308` (cần mật khẩu), Apache port `80/443`, Tomcat port `8080` | **LocalTour chưa được serve trên localhost** | Có thể chạy tạm `php -S 127.0.0.1:8088 -t src/public` khi có DB test |

## 2. Lệnh thực thi mẫu (khi sẵn sàng)

### A. Khởi chạy server LocalTour local (cổng `8088`, tránh trùng Tomcat `8080`)
```powershell
cd d:\dan\qaqc\rp\LocalTour_Project
php -S 127.0.0.1:8088 -t src/public
```

### B. Postman CLI (API Regression — thuần CLI)
```powershell
postman collection run "d:\dan\qaqc\rp\LocalTour_SQA_QC_Working\03_QC_Test_Management\Tools\LocalTour_API_Postman_Collection.json" `
  --env-var "base_url=http://127.0.0.1:8088"
```

### C. Apache JMeter (Load Test — non-GUI CLI)
```powershell
& "D:\apache-jmeter-5.6.3\bin\jmeter.bat" -n `
  -t "d:\dan\qaqc\rp\LocalTour_SQA_QC_Working\03_QC_Test_Management\Tools\LocalTour_LoadTest.jmx" `
  -Jhost=127.0.0.1 -Jport=8088 -Jusers=10 -Jrampup=10 -Jloops=5 `
  -l "d:\dan\qaqc\rp\LocalTour_SQA_QC_Working\05_Evidence\supplementary\jmeter_results.jtl" `
  -e -o "d:\dan\qaqc\rp\LocalTour_SQA_QC_Working\05_Evidence\supplementary\jmeter_html_report"
```

### D. Selenium WebDriver (UI Smoke — chỉ chạy khi được phép)
```powershell
$env:BASE_URL="http://127.0.0.1:8088"
$env:CAPTURE_SCREENSHOTS="false" # đổi thành "true" khi cần ảnh chụp
node "d:\dan\qaqc\rp\LocalTour_SQA_QC_Working\03_QC_Test_Management\Tools\selenium_smoke.mjs"
```

### E. SonarQube (Static Code Analysis)
1. Khởi động SonarQube Server:
   ```powershell
   & "D:\sonarqube-26.11.0.134175\bin\windows-x86-64\StartSonar.bat"
   ```
2. Tạo token tại `http://localhost:9000` (yêu cầu đăng nhập trình duyệt / ảnh chụp nếu cần).
3. Chạy `sonar-scanner` (sau khi cài `sonar-scanner` CLI hoặc `npx sonarqube-scanner`) tại `d:\dan\qaqc\rp\LocalTour_Project`:
   ```powershell
   sonar-scanner -Dsonar.token=<YOUR_TOKEN>
   ```
