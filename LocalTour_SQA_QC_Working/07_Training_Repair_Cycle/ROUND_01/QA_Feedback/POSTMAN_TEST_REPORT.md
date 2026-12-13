# BÁO CÁO KIỂM THỬ API BẰNG POSTMAN CLI — VÒNG 1

| Thuộc tính | Giá trị |
|---|---|
| **Công cụ thực tế** | Postman CLI (`postman-cli@1.96.0`) |
| **Collection 1 (Baseline)** | `LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/LocalTour_API_Postman_Collection.json` |
| **Collection 2 (Round 1 Regression)** | `05_Evidence/training/round_01/postman/LocalTour_Round1_API_Regression.postman_collection.json` |
| **Mục tiêu Legacy** | `http://127.0.0.1:8088` (`localtour_project_legacy` @ `b6e648c`) |
| **Đối chiếu Reference** | `http://127.0.0.1:8090` (`LocalTour_Project` @ `c3859d5`) |
| **Ngày thực thi** | `2026-12-02` |

## 1. Kết quả tổng hợp

| Bộ Collection | Đối tượng | Requests | Assertions Pass | Assertions Fail | Tỷ lệ Pass | Bằng chứng |
|---|---|---:|---:|---:|---:|---|
| Baseline Smoke | Legacy (`8088`) | 10 | 17 | 0 | 100.0% | `EV-R1-004`, `EV-R1-005` |
| Round 1 Regression & Boundary | **Reference (`8090`)** | **15** | **29** | **0** | **100.0%** | `EV-R1-008` |
| Round 1 Regression & Boundary | **Legacy (`8088`)** | **15** | **20** | **9** | **69.0%** | `EV-R1-007` |

## 2. Chi tiết 9 Assertion thất bại trên Legacy (đều PASS 100% trên Reference)

| Request ID | Endpoint & Đầu vào | Mong đợi (Reference 8090) | Thực tế (Legacy 8088) | Mã lỗi liên kết |
|---|---|---|---|---|
| `API-02` | `GET /api/tours?q=<100 ký tự>` | HTTP `200`, `success=true` | HTTP `400`, `success=false` | `TRN-DEF-007` |
| `API-04` | `GET /api/tours?price_min=650000&price_max=650000` | HTTP `200`, `success=true` | HTTP `422`, `success=false` | `TRN-DEF-007` |
| `API-06` | `GET /api/compare?ids=tour_1,tour_2,tour_3` | HTTP `200`, `tours.length=3` | HTTP `422`, `success=false` | `TRN-DEF-003` |
| `API-10` | `GET /api/schedules/{id}/availability?people={remaining}` | HTTP `200`, `enough=true` | HTTP `200`, `enough=false` | `TRN-DEF-002` |
| `API-12` | `GET /api/social/tours?ids=<60 UUID hợp lệ>` | HTTP `200`, `success=true` | HTTP `400`, `success=false` | `TRN-DEF-010` |

## 3. Giới hạn thực thi Postman
- Các luồng POST cần CSRF token + phiên Cookie động (đặt tour, quản trị, kiểm duyệt, hoàn tiền) được bổ trợ bằng bộ kiểm thử HTTP/DB Node.js (`RUN-R1-HTTP-01`, `EV-R1-009`), không gán nhãn thay thế cho Postman.
