# HƯỚNG DẪN CẤU HÌNH CÔNG CỤ KIỂM THỬ (GENERIC TOOL SETUP)

Hướng dẫn tổng quát để QA tự xây dựng bộ kiểm thử độc lập trên `http://127.0.0.1:8088`.

## 1. Postman CLI (`postman-cli@1.96.0`)
- Chạy collection với biến môi trường cục bộ (không lưu mật khẩu trong JSON):
  ```powershell
  postman collection run "<path-to-your-collection.json>" --env-var "base_url=http://127.0.0.1:8088"
  ```
- Hỗ trợ cả API JSON (`/api/*`) lẫn form HTML/redirect (`application/x-www-form-urlencoded`, cookie phiên và trích xuất `_csrf` động từ trang HTML).

## 2. Selenium WebDriver (`selenium-webdriver@4.51.0`)
- Thiết lập `NODE_PATH` trỏ tới thư mục `node_modules` đã cài `selenium-webdriver`.
- Dùng explicit waits (`until.elementLocated`, `until.elementIsVisible`), tài khoản tổng hợp độc lập và chạy chế độ headless (`--headless=new`).
- Ghi phiên bản trình duyệt/driver và lưu log thực thi vào `qa_training/results/`.

## 3. Apache JMeter (`5.6.3`)
- Luôn chạy chế độ non-GUI CLI và chỉ nhắm mục tiêu cục bộ `127.0.0.1:8088`:
  ```powershell
  & "D:\apache-jmeter-5.6.3\bin\jmeter.bat" -n -t "<your-plan.jmx>" -Jhost=127.0.0.1 -Jport=8088 -l "qa_training/results/load.jtl"
  ```
- Bắt buộc cấu hình Cookie Manager, trích xuất CSRF (nếu POST), Response Assertion và ngưỡng dừng an toàn khi tỷ lệ lỗi tăng cao.

## 4. SonarQube (`26.11.0.134175`)
- Dùng project key riêng (`localtour-legacy-train`) và cấu hình `sonar-project.properties` trỏ `sonar.sources=src`, loại trừ thư viện bên thứ ba nếu có.
- Không sửa Quality Profile / Quality Gate mặc định để tạo kết quả giả.
- `php -l` chỉ là kiểm tra cú pháp, không thay thế quét SonarQube.
