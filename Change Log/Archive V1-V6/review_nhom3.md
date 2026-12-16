# Rà soát báo cáo LocalTour trước vòng phản biện 2

**Kết luận — Đáp ứng một phần cả 7 yêu cầu. Nên sửa trước khi nộp.** Bản mới đã bổ sung nội dung cho cả bảy mục. Rủi ro lớn nhất là cùng một mã yêu cầu, cổng chất lượng hoặc điểm không phù hợp lại có nhiều cách diễn giải. Người chấm sẽ khó xác định kết quả nào có thể kiểm chứng.

**Không cần biến QO-02 thành “Đạt” để hoàn thành yêu cầu phản biện.** Phản biện cho phép ghi rõ giới hạn khi chưa tổ chức được UAT lại. Giữ kết quả PCG và trạng thái SonarQube thực tế. Việc cần làm là chứng minh phạm vi đã kiểm tra, giải thích phần còn thiếu và sửa các mâu thuẫn. Đây là nhận định về hồ sơ, không phải quyết định PASS của giảng viên.

Đã đối chiếu [yêu cầu phản biện](feedback%20qaqc.docx), [bản cũ](Nhóm03_old.docx) và [bản sửa](nhóm%203.docx), gồm nội dung tô vàng, phần giữ nguyên, các bảng, phụ lục và hình liên quan. Số mục, bảng và hình dưới đây theo bản sửa. Tôi chưa xác thực độc lập nội dung các liên kết ngoài, commit, log gốc hay chạy lại phần mềm. “Có kết quả” dưới đây nghĩa là báo cáo có ghi kết quả.

## Thứ tự sửa đề nghị

| Ưu tiên | Việc cần hoàn tất | Cách kiểm tra sau khi sửa |
|---|---|---|
| 1 | Đối soát lại RTM, Bảng 3.5, 4.3, 4.10 và Phụ lục B | Chọn một mã UAT bất kỳ và lần được tới yêu cầu, TC, kết quả PCG, lý do còn mở và bằng chứng nội bộ nếu có. |
| 2 | Chốt định nghĩa G1–G5 và danh tính NC-01–04 | Hình 2.1, Bảng 2.4, 2.7, 3.4, 3.8 và Chương 5 cùng mô tả một sự việc tại mỗi mốc. |
| 3 | Tách lịch sử khỏi kết quả RC-1 ngày 16/12 | Mỗi tuyên bố chạy lại có mã ca, phiên bản, môi trường và đường dẫn kết quả đúng lượt. |
| 4 | Hoàn thiện SCM, số liệu và bảng ánh xạ tiêu chuẩn | Mỗi kết luận có căn cứ. Chỉ số thiếu dữ liệu được ghi rõ, các ước lượng có phép tính. |
| 5 | Cập nhật tham chiếu, bản giải trình và danh mục minh chứng | Người chấm mở được hồ sơ gốc từ từng dòng giải trình. |

## 1. SQA trong vòng đời và từng Sprint — Cần sửa lớn

**Đã cải thiện.** So với phần kế hoạch hồi tố ở bản cũ, Mục 2.3 đã có Hình 2.1, Bảng 2.4–2.5 và phân biệt công việc trong dự án, kiểm toán bổ sung, đề xuất. Mục 3.3.2 vẫn nêu đúng giới hạn của SQA Plan lập sau Sprint 1–6.

**Điểm cần sửa.**

- Hình 2.1 đặt G4 là tiền UAT ngày 15/11 và G5 là nghiệm thu ngày 19/11. Bảng 2.4 đặt G4 là UAT, G5a là kiểm toán tháng 12 và G5b là phát hành RC-1. Hình đặt Sprint 7 trong tháng 11, bảng gộp Sprint 7 với ngày 02–03/12. Đối chiếu biên bản Sprint rồi dùng cùng thời gian, tên cổng và điều kiện chuyển bước. Có thể đặt tên riêng cho hai đợt kiểm tra tháng 12.
- Bảng 2.4 gộp Sprint 3–5. Tách từng Sprint hoặc thêm hàng phụ ghi hoạt động, người thực hiện, người quyết định, tiêu chí, kết quả, mã hồ sơ. Với cổng không đạt, ghi rõ công việc nào vẫn được tiếp tục và việc gì bị giữ lại. Ví dụ, nhóm có thể sửa và kiểm tra nội bộ trong khi nghiệm thu vẫn mở.
- Mục 3.1 gán bốn mục tiêu cho kế hoạch ngày 02/12, gồm xác minh RC-1. Mục 3.3.3 và Bảng 3.11 đánh giá ba mục tiêu khác. Đối chiếu kế hoạch gốc, ghi ngày bổ sung mục tiêu RC-1 nếu có. Nếu các cổng chỉ được hệ thống hóa sau dự án, ghi rõ đây là đánh giá hồi tố và chỉ ra hoạt động có biên bản đương thời.
- Câu kết “đã triển khai đầy đủ vòng đời SQA/QC … trên … RC-1” vượt quá chứng cứ. Có thể thay bằng đoạn sau.

> Nhóm tổng hợp các hoạt động QA/QC có hồ sơ trong Sprint 1–7. Kế hoạch SQA v1.0 được lập ngày 02/12/2026 và không điều hành Sprint 1–6. Ngày 16/12, nhóm kiểm tra lại các hạng mục liệt kê ở Bảng 4.11 trên RC-1 (c54de06). SonarQube chưa đạt cổng chất lượng và PCG chưa nghiệm thu lại 36 ca. Nhóm chưa có đủ căn cứ để xác nhận phát hành.

## 2. Baseline, UAT và QO-02 — Cần sửa lớn

**Đã làm đúng.** Bảng 3.6 và Phụ lục B đã có trong bản cũ. Bản mới bổ sung Bảng 4.7 phân biệt kiểm tra lại lỗi, hồi quy và nghiệm thu, cùng Bảng 4.10 đối chiếu theo nhóm. Các tổng khớp nhau. PCG có 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn, tổng 64. Trong 36 ca còn mở có 29 Must một phần, 2 Must không đạt, 2 Must bị chặn và 3 Should một phần. Tỷ lệ Must đạt là 28/61 = 45,90%. Giữ QO-02 chưa đạt ở Bảng 2.1 và 5.2.

**Vướng mắc ở Bảng 4.10.**

- Tiêu đề ghi 11 nhóm nhưng có 10 nhóm nghiệp vụ và một dòng tổng. Các dải mã chỉ thể hiện FR-01–25 và NFR-01–06, tức 31 mã riêng biệt. Bảng 3.6 có 36 FR và 10 NFR. Không thể suy ra 46/46 từ bảng đối chiếu hiện tại. Cột FR/US cũng chưa ghi mã US. Nếu có yêu cầu chỉ kiểm tra kỹ thuật, ghi rõ không áp dụng UAT.
- Bảng 3.5 gắn thanh toán TC-09–12 với FR-17. Bảng 4.10 ghi FR-10–12 và xếp FR-17 vào nhóm Guide. Bảng 4.3 dùng FR-09–12 cho gói thanh toán. Tương tự, TC-08 thuộc FR-14 ở Bảng 3.5 nhưng nằm dưới FR-09 ở Bảng 4.10. Lấy SRS và RTM đã duyệt làm chuẩn, thể hiện liên kết nhiều–nhiều nếu có.
- Phụ lục B liệt kê mã theo kết quả nhưng chưa giải thích từng ca một phần. Ngoài UAT-18, 21, 22, 63, 64, cần làm rõ cả 31 ca một phần còn lại. Nếu sổ đối soát đã có đủ thông tin, dẫn thẳng tới sheet và dòng tương ứng. Không tự suy nguyên nhân từ tên nhóm.

**Cách hoàn thiện.** Giữ bảng tổng hợp trong thân bài và thêm bảng tra 64 ca vào phụ lục hoặc liên kết tới bảng tính. Dùng các cột dưới đây cho từng ca. Ví dụ minh họa dựa trên Bảng B.1, các ô còn thiếu phải tra hồ sơ.

| UAT | Mức | FR/US và TC | PCG 19/11 | Lý do | Kiểm tra nội bộ và minh chứng | Trạng thái |
|---|---|---|---|---|---|---|
| 21 | Must | Tra RTM | Bị chặn | Trình duyệt PCG không mở được VNPAY Sandbox | Chỉ rõ bước PAY và log tương ứng nếu có | Chờ PCG chạy lại |
| 63 | Must | Tra RTM | Không đạt | DEF-18, bổ sung hành vi sai | Sửa 20/11, kiểm lại 21/11 theo Bảng 4.9, dẫn log | Chờ PCG xác nhận |

Bảng 5.4 quy UAT-21/22 cho thiếu khóa sandbox. Phụ lục B chỉ xác nhận triệu chứng trình duyệt. Nếu chưa có log hoặc xác nhận từ PCG, ghi thiếu khóa là giả thuyết.

## 3. Phiên bản đánh giá — Đã định danh RC, còn thiếu truy vết

**Đã cải thiện.** Mục 1.4, Bảng 3.7, 4.1 và 4.11 chốt RC-1 `c54de06`, môi trường ENV-RC1-VERIFY, PHP 8.4.0, MariaDB 10.4.32 cổng 3309, CSDL riêng nạp 42 script. Bảng 3.6 ghi rõ 49/49 là tổng hợp nhiều bản. Giữ cách phân tách này.

- Bảng 3.11 vẫn ghi 20 ca tự động chưa vào RTM và cột verification/validation đã cũ. Cập nhật RTM hoặc ghi đây là tình trạng tại mốc cũ và dẫn tới bản đã sửa. Tách bao phủ thiết kế 46/46 khỏi số yêu cầu thực sự được chạy lại trên RC-1.
- Mục 4.2.1 nói tái xác minh 16 ca. Bảng 4.3 chưa chỉ ra lượt nào kiểm đủ TC-30–39. 15 request, 29 assertion và 4 smoke test là các đơn vị khác nhau. Liệt kê từng TC đã chạy, kết quả, log và DEF liên quan. Thu hẹp câu kết nếu chỉ chạy một phần. Áp dụng tương tự cho giữ chỗ, thanh toán, đổi/hủy và phân quyền ở Mục 1.4.
- Bảng 2.1 ghi 19/19 unit/static và 10/10 DB TC-069. Thêm hai lượt này vào Bảng 4.11 kèm log nếu dùng để kết luận QO-07. Phân biệt ngày chạy S6-05 Máy 2–3 với ngày tổng hợp lại kết quả, vì Bảng 2.1 ghi 03/12 còn Bảng 3.7 đặt trong đợt 16/12.
- Mục 5.4 vẫn chốt dữ liệu đến 03/12. Cập nhật mốc chung tới 16/12 và giữ ngày gốc cho PCG, baseline, sandbox và từng lượt chạy lịch sử.

## 4. Quản lý cấu hình — Cần sửa lớn

Mục 3.2.6 đã bổ sung Git, baseline, thay đổi, kiểm toán, báo cáo trạng thái và ngoại lệ hash. Tuy nhiên, bảy dòng của Bảng 3.8 chưa tương ứng đầy đủ với bảy nội dung bắt buộc.

| Nội dung phản biện | Cần giữ hoặc bổ sung ở Bảng 3.8 |
|---|---|
| Configuration Management Plan | Nêu phạm vi, người quản lý và phê duyệt, kho chuẩn, lịch audit, cách lập và thay baseline. Nếu mới đề xuất, ghi rõ. |
| Configuration Identification | Giữ mã SRS, SQL, PHP, test. Thêm phiên bản, vị trí chuẩn của README, RTM, S6-05 và hồ sơ RC. |
| Change Control | Giữ CR1 đã duyệt, CR2 đã cài nhưng thiếu duyệt. Ghi người có thẩm quyền, đánh giá tác động, quyết định còn thiếu và đường dẫn phiếu. Không ghi lùi ngày duyệt. |
| Version Control | Giữ lịch sử commit. Liên kết commit với thay đổi, tài liệu và kết quả kiểm tra tương ứng. |
| Release Management | Nêu điều kiện phát hành, người quyết định, kết quả từng cổng và quyết định hiện tại khi Sonar thất bại, QO-02 còn mở. |
| Configuration Audit | Liên kết NC với phát hiện ban đầu, biện pháp, ngày kiểm lại, bằng chứng và người xác nhận đóng. |
| Document Control | Chỉ rõ README và RTM nào có hiệu lực, ai cập nhật, ai duyệt, cách xử lý bản lỗi thời và checklist Máy 1 còn thiếu. |

**Mâu thuẫn quan trọng nhất là NC-03.** Bảng 3.4, Hình 2.1 và Bảng 5.7 gắn NC-03 với S6-05 còn thiếu checklist Máy 1. Bảng 3.8 và 5.4 lại dùng NC-03 cho lỗi công thức RTM đã sửa tại `a15876a`. Phụ lục C.2 vẫn xác nhận Máy 1 thiếu B01–B19. Đối chiếu sổ NC gốc, giữ một mã cho một phát hiện, tách việc sửa RTM theo mã hồ sơ thực tế. Đạt ngưỡng cài đặt QO-06 trên máy độc lập vẫn có thể đi cùng NC hồ sơ chưa đóng.

Bảng 2.7 tính 2/4 NC đã đóng. Hình 2.1 ghi NC-02 đang xử lý, Mục 3.3.2 ghi cả bốn chưa đóng tại mốc cũ. Nếu trạng thái đã đổi, bổ sung lịch sử và xác nhận đóng. Nếu thiếu căn cứ, chưa dùng 50% làm kết quả đã xác minh.

## 5. Độ tin cậy của thực nghiệm — Gần đáp ứng về nội dung, cần khớp minh chứng

| Hạng mục | Đánh giá và hành động |
|---|---|
| SonarQube | Mục 3.2.3 và Hình 3.2 đã nêu sáu ngưỡng, 2 OK, 4 ERROR, kết quả FAILED. Đây là cải thiện rõ so với gate trống. Dẫn hai JSON ghi dưới hình và quyết định phân loại php:S2092. Ghi “nhóm đánh giá là dương tính giả” nếu chưa có xác nhận độc lập. Tránh dùng “0 lỗi PHP” như kết luận chung khi gate còn báo lỗi. |
| JMeter | Mục 4.2.4 và Bảng 4.5 đã đủ cấu hình tải, thời gian, thông lượng, lỗi và giới hạn cục bộ. 20 × 5 × 5 = 500 mẫu, 500 / 14,66 ≈ 34,1 yêu cầu/giây. Hình 4.1 vẫn là ảnh cũ, p95 nội suy 487,90 ms, max 808 ms, 42,05 giao dịch/giây. RC-1 ghi 712 ms, 804 ms và 34,10 yêu cầu/giây. Ghi ngày, build và cách tính từng lượt, giải thích cả số 42,09 của baseline trong bảng. Dẫn JTL hoặc dashboard đúng lượt 16/12. |
| Selenium và Postman | Bảng 4.3 có môi trường và số đo. Hình 4.2 giữ ảnh cũ, 6/6 smoke, 6/6 TC-38, 20/20 TC-42 trên DB localtour_gate4_retest. RC-1 ghi 4/4 smoke trên DB khác. Ghi rõ ảnh lịch sử, bổ sung log SEL-01–04 và báo cáo Postman 15 request, 29 assertion gắn từng yêu cầu. |
| DEV-EV-R1-008 | Đã xử lý đúng hướng ở đoạn trước Mục 3.2.6 bằng EXC-HASH-001 và loại log khỏi căn cứ kết luận. Dẫn hồ sơ ngoại lệ chứa hai hash đầy đủ, người xác nhận, ngày và phạm vi loại. Phân biệt việc đã loại tệp với việc chưa xác minh được nguồn gốc. |
| Lỗi diễn tập | Bảng 4.6, 4.9 và Mục 4.5.2 tách 21 DEF thực tế khỏi 12 TRN-DEF. Giữ cách tách này trong báo cáo lỗi, mật độ lỗi và giải trình. |

Nếu hai lượt JMeter dùng cùng điều kiện, p95 tăng từ 486 lên 712 ms, khoảng 46,5%. Cả hai vẫn dưới 3.000 ms. Nên ghi nhận biến động và kiểm tra khả năng so sánh trước khi kết luận về xu hướng.

## 6. Chỉ số và chi phí chất lượng — Đúng cấu trúc, thiếu căn cứ cho một số số đo

**6.1. Bảng 2.7–2.8** đã tách quy trình và sản phẩm. Không cần thêm mọi chỉ số gợi ý. Ưu tiên sửa các phép đo đang dùng.

- “Tuân thủ quy trình SQA” đặt ngưỡng ≥ 90% theo số hạng mục audit đạt, nhưng ô thực tế ghi tình trạng NC. Điền số mục đạt/tổng mục đã kiểm hoặc ghi chưa đủ dữ liệu. Tỷ lệ đóng NC là chỉ số riêng.
- “Thời gian xử lý lỗi TB” ghi 0,14 ngày trên 18 lỗi. Nếu tính chênh lệch ngày nguyên, 2/18 ≈ 0,11 và 3/18 ≈ 0,17. Kiểm tra mẫu số và tổng thời gian. Nếu dùng giờ, ghi tổng giờ, quy tắc đổi sang ngày và cách làm tròn. Đồng bộ Bảng 4.7 và Mục 4.5.2.
- 21 / 22,331 KLOC ≈ 0,94 là đúng số học. Tử số là lỗi tích lũy qua nhiều phiên bản, mẫu số là kích thước RC-1. Đổi tên thành “lỗi phát hiện tích lũy trên KLOC tham chiếu RC-1” hoặc lọc theo phiên bản. Tránh diễn giải thành số lỗi tồn tại trên RC-1.
- Ghi rõ nguồn hoặc lý do chọn ngưỡng, giới hạn và quyết định khi vượt ngưỡng. Ví dụ, 2 CR/46 yêu cầu đo số CR trên yêu cầu. Muốn đo tỷ lệ yêu cầu bị thay đổi, đếm số mã bị tác động duy nhất. Viết ngưỡng sai lệch công sức là từ −10% đến +10%.

**6.2. Bảng 5.3–5.4** đã có đủ bốn nhóm chi phí và bốn tình huống. Cần làm cho người đọc tính lại được.

- 202,2 − 190 = 12,2 giờ là chênh lệch toàn dự án. Chưa có cơ sở quy toàn bộ chênh lệch này cho lỗi nội bộ rồi cộng thêm 10–14 giờ sửa lỗi. Đối chiếu dòng Effort Log, loại thời gian trùng và tách 35 giờ ghi nhận khỏi 51 giờ kế hoạch.
- Ghi căn cứ ước lượng theo số người × thời gian × số lượt hoặc đầu việc WBS. Tách thời gian phát hiện/thẩm định khỏi thời gian sửa trong từng tình huống. Ví dụ DEF-16 cần giải thích 3–4 giờ gồm bao nhiêu giờ điều tra, sửa và kiểm lại. Đổi tiêu đề “Khắc phục thực tế (Ước lượng)” thành “Giờ khắc phục ước tính”.
- Nêu quy ước chọn UAT của PCG làm ranh giới chi phí lỗi bên ngoài nếu áp dụng. Khoản 12–16 giờ UAT lại là dự báo. Thay “Ngăn ngừa 0 lỗi bảo mật lớn” bằng kết quả quan sát có nguồn, tránh suy ra số lỗi đã ngăn ngừa.

## 7. CMMI, ISO, vai trò và cải tiến — Ví dụ DEF-16 tốt, thiếu ánh xạ ISO cụ thể

- Bảng 5.5 có thực hành, khoảng trống và hành động, nhưng các hàng REQM, PPQA, CM, VER, VAL, MA, CAR chưa chỉ rõ từng hướng dẫn ISO tương ứng. Tiêu đề ghi ISO 9000-3, phần dẫn và tài liệu tham khảo ghi ISO/IEC/IEEE 90003:2018. Nêu rõ tài liệu thực sự sử dụng và giải thích cách đối chiếu với yêu cầu môn học. Tách cột CMMI và ISO, ghi thực hành hoặc điều khoản đã kiểm tra, mã hồ sơ và kết quả. Không đoán số điều khoản.
- Các nhãn “Mức 2”, “Mức 2–3” thiếu tiêu chí và dễ bị hiểu là đánh giá trưởng thành chính thức. Dùng mức tự đánh giá có định nghĩa, chẳng hạn “đã có hồ sơ”, “thực hiện một phần”, “chưa thực hiện”. Phản biện không yêu cầu chứng nhận.
- Bảng 2.5 đã tách PM, Dev và PCG nhưng gộp QA/QC. Nêu riêng người rà soát tuân thủ, người chạy kiểm thử và người xác nhận đóng lỗi. Nếu kiêm nhiệm, ghi ai kiểm tra chéo. Dòng “3 máy độc lập” cần thêm người chịu trách nhiệm.
- Bảng 5.6 là phần nên giữ. DEF-16 có phát hiện, nguyên nhân, commit b2547cd, UAT-25/48, PAY-L3 và kết quả PDO. Bổ sung log kiểm tra thời hạn giữ chỗ 30 phút và test phòng ngừa TC-13 nếu đã chạy. Bảng 5.8 còn mô tả việc đưa phòng ngừa vào bộ kiểm thử trước lần phát hành tiếp theo. Tách ngày xác minh bản sửa khỏi ngày xác minh biện pháp phòng ngừa. Chỉ ghi phần đã có bằng chứng là đã kiểm chứng.

## Kiểm tra phần tô vàng và tham chiếu

- Tìm thấy **437 đoạn có đánh dấu vàng** trong phần văn bản của bản sửa, tính cả đoạn trong ô bảng. Bản cũ cũng có 3 đoạn vàng. Đây là số đoạn có thuộc tính tô màu, không phải số chỉnh sửa độc lập.
- Khi so khớp nguyên văn từng đoạn từ Chương 1 tới cuối với toàn bộ văn bản bản cũ, có 7 đoạn khác không tô vàng. Đó là chú thích Bảng 2.6, 3.9, 3.10, 3.11, 4.12, 5.8 và 5.9, chủ yếu do đổi số. Nên tô cả số mới nếu cần đánh dấu toàn bộ thay đổi. Cách so này không phát hiện đầy đủ việc di chuyển, xóa, đổi định dạng hoặc chỉ tô một phần câu.
- Hai ảnh mới theo đối chiếu nội dung tệp ảnh là Hình 2.1 và 3.2. Hình 4.1 và 4.2 trùng bản cũ. Có thể giữ ảnh cũ nếu chú thích phân biệt rõ với RC-1.
- Sửa dẫn chiếu trong Mục 3.3.2 từ Bảng 3.9 sang 3.10 cho danh sách tồn đọng, Mục 3.3.3 từ 3.10 sang 3.11 cho bảng mục tiêu, cuối Mục 5.2 từ 5.3 sang 5.7 cho kế hoạch CAPA và Hình D.9 từ 4.4 sang 4.5 cho hiệu năng. Sau đó cập nhật mục lục, danh mục hình/bảng và kiểm tra lại số trang.

## Hồ sơ nộp vòng 2 theo Phần III của phản biện

Trong thư mục được rà soát có ba tệp Word. Chưa thấy bản giải trình riêng hoặc gói log gốc tại đây. Phụ lục G có liên kết hồ sơ, nhưng chưa thấy mục riêng nhận diện bộ kết quả RC-1 ngày 16/12. Nếu đã lưu nơi khác, thêm đường dẫn trực tiếp và kiểm tra quyền đọc của người chấm.

- [ ] **Revised Report** — Sửa các mâu thuẫn trên, giữ đánh dấu thay đổi và cập nhật tham chiếu.
- [ ] **Response to Reviewer** — Viết đủ 7 dòng theo thứ tự phản biện. Mỗi dòng gồm yêu cầu, giải trình chuyên môn, việc thực sự đã sửa, vị trí chính xác sau cập nhật trang, bằng chứng và kết quả, phần còn mở. Tệp rà soát này chưa thay cho giải trình của nhóm.
- [ ] **Supporting Evidence** — Dẫn commit RC-1, cấu hình và dữ liệu, RTM, Defect Register, UAT Reconciliation, sổ NC, CR2, README, S6-05, CAPA, EXC-HASH-001 và các log theo từng lượt. Ưu tiên liên kết trực tiếp tới RC1_Verification_Summary.json, hai JSON Sonar ở Hình 3.2, JMeter JTL, Postman, Selenium và thanh toán. Thay đường dẫn máy cá nhân ở Bảng 5.6 bằng liên kết commit người chấm mở được.

**Kiểm tra cuối trước khi gửi.** Nhờ một thành viên lần theo ba trường hợp UAT-21, DEF-16 và NC-03 từ bản giải trình đến bảng trong báo cáo và tệp gốc. Nếu mã, ngày, phiên bản hoặc trạng thái khác nhau, sửa ở nguồn rồi cập nhật các bảng liên quan.
