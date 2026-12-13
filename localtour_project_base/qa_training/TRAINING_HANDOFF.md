# TÃ€I LIá»†U BÃ€N GIAO KIá»‚M THá»¬ MÃ™ â€” LOCALTOUR LEGACY V1.0

| Thuá»™c tÃ­nh | GiÃ¡ trá»‹ |
|---|---|
| **NhÃ£n báº£n dá»±ng** | `LocalTour Legacy V1.0` (Training Variant â€” cÃ³ chá»§ Ä‘Ã­ch chá»©a lá»—i) |
| **Baseline tham chiáº¿u** | `c3859d5` (`LocalTour_Project` approved snapshot, 399 files) |
| **Legacy Commit SHA** | `9a7346f319e89d740457b9b589fbfe02b726654b` (lá»‹ch sá»­ Git Ä‘á»™c láº­p, khÃ´ng cÃ³ remote gá»‘c) |
| **URL kiá»ƒm thá»­ cá»¥c bá»™** | `http://127.0.0.1:8088` (cá»•ng phá»¥ song song `127.0.0.1:8089` khi kiá»ƒm tra tranh cháº¥p chá»—) |
| **CSDL cá»¥c bá»™ cÃ¡ch ly** | `127.0.0.1:3308` / `db_localtour_legacy_train` (KHÃ”NG dÃ¹ng chung CSDL tháº­t) |
| **PhiÃªn báº£n Fixture** | `v1.0-synthetic` (`scripts/install_database.php` + tÃ i khoáº£n tá»•ng há»£p) |
| **Pháº¡m vi yÃªu cáº§u** | `US-01`â€“`US-39`, `FR-01`â€“`FR-36`, `NFR-01`â€“`NFR-10`, `TC-01`â€“`TC-49`, `UAT-01`â€“`UAT-64` (61 Must) |

## 1. Quy táº¯c kiá»ƒm thá»­ Ä‘á»™c láº­p (3 vÃ²ng)
- **Round 1:** Kiá»ƒm thá»­ Ä‘á»™c láº­p báº£n dá»±ng Ä‘Ã³ng bÄƒng `Legacy V1.0`, ghi nháº­n káº¿t quáº£ thá»±c táº¿ (khÃ´ng sá»­a káº¿t quáº£ ká»³ vá»ng trong tÃ i liá»‡u gá»‘c) vÃ  láº­p bÃ¡o cÃ¡o lá»—i thá»±c sá»± phÃ¡t hiá»‡n Ä‘Æ°á»£c.
- **Round 2:** Sau khi láº­p trÃ¬nh viÃªn sá»­a cÃ¡c lá»—i Ä‘Ã£ xÃ¡c nháº­n trÃªn nhÃ¡nh riÃªng, QA kiá»ƒm thá»­ láº¡i (retest) trÃªn Ä‘Ãºng commit má»›i vÃ  cháº¡y há»“i quy theo vÃ¹ng áº£nh hÆ°á»Ÿng. KhÃ´ng ghi Ä‘Ã¨ káº¿t quáº£ Round 1.
- **Round 3:** ÄÃ¡nh giÃ¡ báº£n á»©ng viÃªn phÃ¡t hÃ nh (release candidate) báº±ng smoke, há»“i quy báº¯t buá»™c vÃ  kiá»ƒm tra NFR; chuáº©n bá»‹ bÃ n giao UAT cho PCG.

## 2. CÆ¡ cháº¿ tÃ i khoáº£n giáº£ láº­p (an toÃ n cá»¥c bá»™)
- KhÃ´ng lÆ°u máº­t kháº©u tháº­t trong repository.
- Khá»Ÿi táº¡o tÃ i khoáº£n quáº£n trá»‹ máº«u sau khi cÃ i CSDL báº±ng:
  ```powershell
  php src/scripts/create_admin.php --email=admin@localtour.test --generate
  ```
- LÆ°u máº­t kháº©u vÃ o biáº¿n mÃ´i trÆ°á»ng phiÃªn (`$env:LOCALTOUR_QA_ADMIN_PASSWORD`) vÃ  xÃ³a sau khi káº¿t thÃºc phiÃªn kiá»ƒm thá»­.
- KhÃ¡ch hÃ ng & Ä‘Æ¡n vá»‹ tá»• chá»©c thá»­ nghiá»‡m táº¡o báº±ng tÃ i khoáº£n tá»•ng há»£p (`@example.test`) hoáº·c qua luá»“ng Ä‘Äƒng kÃ½/quáº£n trá»‹ trÃªn CSDL cÃ¡ch ly.

## 3. Lá»‡nh khá»Ÿi cháº¡y cá»¥c bá»™ nhanh
```powershell
# 1. Kiá»ƒm tra cÃ i Ä‘áº·t
php src/scripts/check_install.php

# 2. Cháº¡y web server cá»¥c bá»™ (cá»•ng 8088)
php -S 127.0.0.1:8088 -t src/public src/public/router.php

# 3. Cháº¡y bá»™ kiá»ƒm thá»­ tá»± Ä‘á»™ng PHP sáºµn cÃ³
php tests/automated/run.php --out-dir=qa_training/results/php-automated
```

## 4. Tráº¡ng thÃ¡i cÃ´ng cá»¥ & giá»›i háº¡n mÃ´i trÆ°á»ng Ä‘Ã£ biáº¿t
- **PHP CLI:** PHP 8.4.0 / XAMPP PHP 8.2+ kháº£ dá»¥ng.
- **Postman CLI:** `postman-cli@1.96.0` kháº£ dá»¥ng qua CLI.
- **Selenium:** `selenium-webdriver@4.51.0` kháº£ dá»¥ng (cháº¡y cháº¿ Ä‘á»™ headless; khÃ´ng tá»± Ä‘á»™ng chá»¥p áº£nh khi chÆ°a Ä‘Æ°á»£c xÃ¡c nháº­n riÃªng).
- **Apache JMeter:** `5.6.3` (`D:\apache-jmeter-5.6.3\bin\jmeter.bat`), Java 21 kháº£ dá»¥ng; chá»‰ cháº¡y táº£i trÃªn `127.0.0.1:8088`.
- **SonarQube:** ÄÃ£ giáº£i nÃ©n táº¡i `D:\sonarqube-26.11.0.134175`, server chÆ°a báº­t vÃ  `sonar-scanner` chÆ°a náº±m trong `PATH`; cáº§n cáº¥p quyá»n khá»Ÿi cháº¡y server vÃ  táº¡o token QA trÆ°á»›c khi quÃ©t.
- **Dá»‹ch vá»¥ ngoÃ i (VNPay, MoMo, SMTP, Google OAuth, reCAPTCHA):** Táº¯t máº·c Ä‘á»‹nh trong `.env` cá»¥c bá»™ Ä‘á»ƒ trÃ¡nh tÃ¡c dá»¥ng phá»¥ thá»±c táº¿; chá»‰ dÃ¹ng sandbox/mock khi Ä‘Æ°á»£c cáº¥u hÃ¬nh tÆ°á»ng minh.
