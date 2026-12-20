# HANDOFF v2.3 — LocalTour SQA/QC — Sửa theo rà soát vòng 2

**17/12/2026 — Nhánh `qaqc-revision-v2-2026-12-17` — Mốc hồ sơ minh chứng `6d2a24f`**

Bản này ghi các sửa sau lượt rà soát vòng 2 của nhánh. Tiếp tục trên V7 và một gói [LocalTour-V7.zip](../Change%20Log/Archive%20V7/LocalTour-V7.zip). **Đọc mục 6 để biết trạng thái mới nhất.** Mục 1–4 ghi nhận mốc trước khi đồng bộ, bao gồm mã băm cũ và những việc còn mở lúc đó.

## 1. Đã sửa

| Phần | Nội dung sửa |
|---|---|
| CR2 và NC-01 | Một cách ghi ở báo cáo, giải trình, ma trận và sổ: Lê Minh Anh (PCG) là người duyệt; quyết định “Duyệt” và ngày 13/11/2026 được ghi vào phiếu ngày 17/12/2026; hồ sơ 14/11 (SRS v1.1, R36, I16) vẫn ghi chờ duyệt. NC-01 còn mở, một tiêu chí đóng. |
| Hồ sơ ngày 02–03/12 | Khôi phục nội dung gốc trong checklist, kế hoạch rà soát, triage 03/12, sổ NC và CAPA. Nội dung 17/12 ghi riêng, có ngày. Người rà soát 02–03/12 là Hải và Thành, báo cáo và sổ thống nhất. |
| Hình 2.1, Bảng 2.4 | Ghi là bản ánh xạ lập 12/2026. Mỗi cổng tách hồ sơ tại thời điểm và phần đối chiếu sau. Sửa ngày, phiên bản SRS, G4 “53 Đạt và 11 Đạt*”, thêm RC-2. |
| SonarQube | RC-2 xóa 7/8 cảnh báo RC-1; Web:S6845 ở compare.php:72 còn mở. Bảy chỗ sửa để đạt quy tắc công cụ, không tính là lỗi đã sửa. Hình 3.2 bỏ dòng kết luận cũ. |
| Tải RC-1/RC-2 | Hai cấu hình khác nhau (máy, PHP, APP_DEBUG, CSDL), không so sánh p95. |
| DEF-16, UAT, CAPA | Bước phòng ngừa DEF-16 ghi “[Đề xuất] … chưa thực hiện”. Không tổ chức lại UAT trong đồ án; CAPA-01 dời sang lần phát hành sau. |
| CMMI | REQM, PPQA, VER, VAL, MA dẫn CMMI for Development v1.3 (2010), có trong tài liệu tham khảo. |
| S6-05 Máy 1 | check_install 0 lỗi; bước create_admin lỗi; chưa có bảng B01–B19. Dòng hoàn thành của Phong ghi “Chưa đủ (NC-03)”. |
| Log RC-1 ngày 16/12 | Năm log từ Change Log đưa vào `V7/Evidence/2026-12-16/` và vào ZIP. |
| Thông tin cá nhân | Che tên người dùng máy và đường dẫn cục bộ trong log và sổ; bỏ hai địa chỉ Gmail trong kết quả SonarQube. |
| Liên kết | Bỏ tham số `ouid` ở liên kết Drive. Liên kết tới hồ sơ đã sửa trỏ commit `6d2a24f`. Liên kết tới commit không thuộc nhánh nào chuyển sang commit cùng nội dung trên main: `a367e1f`→`77ac97d`, `19f63c8`→`cb237e3`, `a15876a`→`9ec7e52`. |

## 2. Báo cáo, giải trình và gói

- [Báo cáo](../Change%20Log/Archive%20V7/V7/Report.pdf): 100/100 trang, 157 mục bookmark. 230 đoạn thêm hoặc sửa đều tô vàng. Mục lục, danh mục hình và bảng cập nhật, không in đậm; số trang của 155 dòng khớp nội dung.
- Mười hai đoạn bị cắt để giữ trong 100 trang; phần cắt không tô được nên ghi ở đây (số trang theo bản trước sửa): đoạn sau Bảng 2.1 (tr. 19), câu cập nhật TC-09/10/12 (tr. 60), hai câu lặp Bảng 5.7–5.9 (tr. 68–69), câu lặp ở Kết luận (tr. 71–72), hai câu lặp ở Bảng 5.5–5.6 (tr. 64, 66), câu “Cổng SonarQube đạt trên RC-2” ở Bảng 5.2 (tr. 61), và hai tài liệu tham khảo không được trích: IEEE 828-2012, IEEE 730-2014 (tr. 73).
- [Giải trình](../Change%20Log/Archive%20V7/V7/Response.pdf): 5 trang (trước 4). Trả lời từng ý trong 47 ý phản biện, trích nguyên văn ý kiến; 53 tham chiếu trang theo PDF mới. Liên kết minh chứng trỏ commit `6d2a24f`.
- [Ma trận](../Change%20Log/Archive%20V7/V7/Audit.md), [README](../Change%20Log/Archive%20V7/V7/README.md), [chỉ mục](../Change%20Log/Archive%20V7/V7/Evidence-Index.md) và [sổ Excel](../Change%20Log/Archive%20V7/V7/LocalTour-MinhChung.xlsx) cập nhật số trang theo bản PDF mới.
- [LocalTour-V7.zip](../Change%20Log/Archive%20V7/LocalTour-V7.zip): 130 tệp (thêm 5 log RC-1 ngày 16/12), 129 mục băm trong `Evidence/TraCuu/SHA256SUMS.txt`; `V7/SHA256SUMS.txt` 135 mục. SHA-256 của ZIP: `38aa62dd318b8c63a554b339e2d46121cc29373ed1d08021f379aadd1d3730d7`.

## 3. Còn lại cho nhóm

| Việc | Ghi chú |
|---|---|
| Turnitin | Đã thay ảnh tại Phụ lục H trang 100. Ảnh do nhóm cung cấp cho Report_qaqc ghi chỉ số tương đồng 3%, loại trừ trích dẫn và thư mục tham khảo, không lọc theo kích thước nguồn. |
| Drive | Bản trên Drive (sổ Excel, Phụ lục A–F, các sổ đăng ký) chưa khớp V7. Gộp vào việc 01 của v2.2. |
| Log công cụ có tên chức năng ngoài phạm vi | Kết quả SonarQube, coverage.xml, opcounts.json, RC2.patch, rc4tests.py, rc5tests.py, RC2.txt dòng 19, 01_install_database.log, 03_check_install.log. Sửa sẽ làm sai minh chứng; nhóm quyết định giữ hay rút khỏi gói. |
| Lịch sử Git công khai | Tham số `ouid` vẫn còn trong các commit cũ. Gắn tag cho `fb477c6` và giữ các commit đang được dẫn. |
| Bảng thành viên vòng 2 | Ghi phần việc chung của Phong, Thức và Khôi theo xác nhận tại mục 5. Chưa có căn cứ chia đầu việc, tỷ lệ đóng góp hoặc giờ công từng người. |
| Bảng 3.1 | Nhóm đã xác nhận hai người rà soát tại mục 5. Giữ rõ nguồn xác nhận bổ sung khi mô tả các lượt ngày 02–03/12. |
| Số liệu 02/12 | 152/73/79 và 78/78 giữ theo lượt kiểm tra 02/12 (D-14). RTM_Master còn dòng trùng (D-16). Chưa có danh sách baseline (D-19). |
| NC-01 | Nhóm đã xác nhận phạm vi CR2. Còn đối chiếu hồ sơ lưu tại thời điểm duyệt, lập CAPA và ghi nhận kết quả kiểm tra trước khi đóng. |
| Sổ môi trường | Thiếu ENV-LOCAL-QA, ENV-TEST-2V, ENV-S605-M2, ENV-S605-M3, ENV-RC1-VERIFY. |
| Bảng 4.11 | Chưa thêm dòng cho các lượt mới (giới hạn trang). |
| Đề xuất sổ đăng ký | CAPA C6/C7, RCA-04 (F-11): chủ sổ quyết định. |
| Phụ lục G.2 | Mã 2026i–l bỏ trống; giữ nguyên ký hiệu, đã ghi chú. |
| Lỗi/KLOC | Việc 03 của v2.2 chưa làm: Bảng 2.8 vẫn ghi “Đạt”. |
| Giải trình | Chưa liệt kê các nhận định vòng 1 đã rút hoặc viết lại (giải trình đã 5 trang). |
| Trang | Báo cáo đúng 100 trang; mọi bổ sung sau phải cắt tương ứng. |

## 4. Kiểm tra đã chạy

- Báo cáo: 100 trang; mọi đoạn thêm hoặc sửa có tô vàng; 155 dòng mục lục và danh mục khớp trang; không in đậm; 0 liên kết có `ouid`; mọi liên kết GitHub mở được đúng tệp; không có thuật ngữ ngoài phạm vi.
- Giải trình: 5 trang; 54 liên kết minh chứng mở được; 53 số trang lấy từ PDF báo cáo mới.
- Gói: giải nén thử bằng Python, 129/129 mã băm khớp; `V7/SHA256SUMS.txt` 135/135 khớp; mọi mục trong ZIP trùng tệp nguồn trong V7 hoặc bản tra cứu.
- Lượt kiểm tra dùng hồ sơ và log đã lưu, chưa chạy lại hệ thống.

## 5. Xác nhận bổ sung của nhóm ngày 17/12/2026

Nguồn là trao đổi với người dùng sau commit `b7e88a8`. Các thông tin dưới đây dùng cho lượt cập nhật V7 tiếp theo. Giữ nguyên các bản ghi lịch sử.

- **CR2.** Lê Minh Anh chấp thuận ngày 13/11/2026. Ngày 17/12, nhóm chuẩn hóa phiếu để phản ánh quyết định đã có. Nhóm xác nhận FR-31 đến FR-36 bổ sung ngày 15/11 thuộc phạm vi CR2 đã chấp thuận. Sau khi nộp, nhóm thông báo để PCG đọc. Phiếu hiện nêu FR-26 đến FR-30 và một số yêu cầu điều chỉnh. Khi giải trình, dẫn riêng xác nhận của nhóm về FR-31 đến FR-36 và giữ dấu vết hồ sơ 14/11 còn ghi chờ duyệt.
- **Vòng 2.** Phong, Thức và Khôi cùng rà soát và chỉnh sửa hồ sơ sau phản biện, có sử dụng Codex và Claude để hỗ trợ. Khôi thực hiện các commit chỉnh sửa ngày 17/12. Chưa xác định được từng phần việc riêng từ lịch sử commit.
- **Bảng 3.1.** Nhóm xác nhận Khôi rà soát mã nguồn ngày 02/12/2026 và Thức đối chiếu hồ sơ ngày 03/12/2026. Đây là hai hoạt động trước vòng chỉnh sửa sau phản biện.

## 6. Sau đồng bộ ngày 17/12/2026

Mốc này thay trạng thái tương ứng trong mục 3 và [v2.2](HANDOFF_LocalTour_SQA_QC_v2.2.md). Giữ một gói V7. SHA-256 hiện tại của ZIP là `245aa7ec68cce701444aa3930d5953e5c56f66f174b13226ef3dd27c670bf476`.

### Đối chiếu cuối ngày 17/12 theo hồ sơ có sẵn

- [Bảng đối chiếu](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) liệt kê 19 cặp RTM, có 13 cặp khác nhãn baseline. Giữ nguyên sổ gốc và đếm theo 46 mã duy nhất. TC-01 đến TC-49 khớp danh mục và bảng đối soát. Chưa tìm thấy bản chốt trước khi chạy.
- [Biên bản kiểm toán](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Final_Documentation_Audit.md) ghi giới hạn NC-01, CAPA-03, RCA-04 và CAPA-04. Giữ NC-01 mở và CAPA-05 ở mức đề xuất. Tám ca thử thủ công chưa chứng minh đã xử lý sự cố bộ nhớ.
- D-14 dùng mẫu 78 POST từ trình duyệt trong 79 POST. Một webhook dùng HMAC nằm ngoài mẫu CSRF. Đã đồng bộ và kiểm tra lại bốn tệp Markdown thay đổi trên Drive. Không sửa trạng thái lịch sử trong Excel.

| Phần | Kết quả |
|---|---|
| Drive và phiên bản | Đã sao lưu theo mã băm, cập nhật tại chỗ 32 tệp, so lại 44/44 tệp có bản tương ứng trong V7. Giữ nguyên ID và quyền công khai. Các liên kết từ hai PDF tới hồ sơ vừa sửa dùng ID Drive. Giữ mốc Git cho nguồn lịch sử và log. |
| Phân công | Trang 10–11 ghi việc chung của Phong, Thức, Khôi cùng công cụ hỗ trợ. Bảng 3.1 ghi nhận xác nhận bổ sung của nhóm ngày 17/12. |
| CR2 | Đã phân biệt ngày duyệt, ngày chuẩn hóa và nguồn xác nhận FR-31–36. CAPA-05 tại dòng 9 sổ CAPA là đề xuất cho NC-01, chưa xác nhận hoàn thành hay đóng NC. |
| Chỉ số và cấu hình | Bảng 2.8 trang 26 chỉ dùng 0,94 làm tham chiếu. Giải trình trang 4 đã sửa. Bổ sung 5 môi trường tại Environments dòng 9–13 theo Bảng 4.1. Bảng 4.11 giới hạn đến 16/12, các lượt 17/12 tra Bảng 4.14–4.16. |
| Excel và liên kết | Tính lại và kiểm tra 179 ô công thức ở 3 sổ. Đã xử lý 85 cặp nguồn và đường dẫn ở 7 Markdown. Không còn đường dẫn tương đối thiếu đích trong Markdown của ZIP. Các liên kết GitHub và Drive cần mạng. |
| Đóng gói | 100 trang báo cáo, 157 bookmark, 5 trang giải trình, 47 ý trả lời, 53 tham chiếu trang. Giải nén và kiểm tra 130 tệp, 129/129 mục băm trong ZIP, 135/135 mục trong thư mục V7. |

**Còn theo dõi.** Đối chiếu căn cứ duyệt lưu tại thời điểm và FR-31–36 trước khi đóng NC-01. Giữ nguyên phát hiện lịch sử D-14, D-16, D-19 và log kỹ thuật. Chưa sửa lịch sử Git hay tạo tag. Chủ sổ vẫn cần xem xét CAPA C6/C7 và RCA-04. Không có lượt chạy sản phẩm hay nghiệm thu PCG mới. Giữ phương án B cho UAT và 11 giờ dự toán.
