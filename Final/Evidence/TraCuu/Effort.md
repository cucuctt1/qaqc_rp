# Đối chiếu giờ Sprint 4 · 17/12/2026

[Kế hoạch](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/Tu%E1%BA%A7n%203/Sprint%204.docx) ghi việc 28–35, [WBS](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/Excel_qu%E1%BA%A3n%20l%C3%AD/WPS%20%2B%20WPS%20TRACKER%20%2B%20EFFORT%20LOG%20%28LOCAL_TOUR%29.xlsx) ghi nhóm 4.6, [tổng kết](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/Tu%E1%BA%A7n%204/B%C3%A1o%20c%C3%A1o%20Sprint%204%20-%20Nh%C3%B3m%201.docx) ghi nhóm 4.7. Bảng 4 dòng 7 trong tổng kết xác nhận 8/8 việc ở cấp nhóm. Chưa có bảng chuyển mã được duyệt. Dòng 35 dùng 4.6.4.1 trong kế hoạch và 4.6.4 trong WBS.

|Dòng WBS|Mã|Công việc|Người theo kế hoạch|Giờ dự toán|Giờ xác nhận|Bằng chứng và ngày ký|
|---|---|---|---|---:|---|---|
|68|4.6.1.1|Soạn test case tài khoản và Booking|Hải, Thành|1.5| | |
|69|4.6.1.2|Soạn test case bảo mật và thanh toán|Hải, Thành|1.0| | |
|70|4.6.1.3|Review test case lỗi và dữ liệu biên|Hải, Thành|1.0| | |
|71|4.6.2.1|Kiểm thử kỹ thuật tích hợp và ghi lỗi|Phong, Thức, Khôi|1.5| | |
|72|4.6.2.2|Sửa lỗi kỹ thuật ưu tiên cao|Phong, Thức, Khôi|1.5| | |
|73|4.6.3.1|QA/QC thực thi và ghi Defect Log|Hải, Thành|1.5| | |
|74|4.6.3.2|Retest lỗi blocker/critical và báo cáo|Hải, Thành|1.5| | |
|75|4.6.4|Demo end-to-end, Sprint Review và Retro|Hải, Thành|1.5| | |

## Nguồn giờ công ở Bảng 5.3

Mở liên kết WBS ở đầu trang và chọn trang tính Effort Log. Mười một dòng minh họa có tổng 19,5 giờ. Mười dòng có giờ ghi nhận bằng đúng dự toán. Không dùng mẫu này để suy ra chi phí thực tế của toàn dự án.

| Nhóm chi phí | Ô trên trang Effort Log | Giờ ghi nhận |
|---|---|---:|
| Phòng ngừa | F22, F76 | 4 |
| Thẩm định | F37, F38, F78, F79, F82, F87 | 10,5 |
| Lỗi nội bộ | F39, F80 | 3 |
| Lỗi bên ngoài | F102 | 2 |

## Bằng chứng đối chiếu

Báo cáo Sprint 4 ghi thử sớm 02/11, 42/42 ca đạt và demo ngày 04/11. Hồ sơ ghi hai lỗi nhẹ DEF-10 và DEF-11. [Commit 3e2f333](https://github.com/kannar04/LocalTour_Project/commit/3e2f33321c83ba29d332d9b46136280371e2a554) ngày 02/11 trên nhánh test_2 là commit đầu tiên của bản sửa ba tệp giao diện, cùng ngày kiểm lại ghi trong Defect_Register. [Commit 027ea78](https://github.com/kannar04/LocalTour_Project/commit/027ea78) ngày 03/11 đưa cùng thay đổi vào nhánh dev. Chưa quy hai lỗi nhẹ cho dòng sửa lỗi ưu tiên cao. Không suy ra số giờ từ commit.

**Kết luận.** Chưa có xác nhận thời lượng từng việc. Giữ trống cột giờ xác nhận. Giữ nguyên 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi ở cột thực hiện trong Effort Log. Sổ có cả số ước tính. Tổng 202,2 giờ chỉ khớp theo giả định dùng đúng 11 giờ dự toán. Không cộng 11 giờ vào chi phí chất lượng thực tế. Không cần chờ xác nhận để hoàn tất đối chiếu hồ sơ.
