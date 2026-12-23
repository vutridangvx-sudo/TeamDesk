# Ba AI trong TeamDesk

Mở Ba-AI.cmd. Chọn 1 để rà soát sản phẩm, 2 để giao Codex triển khai trước. Khi Codex hoàn tất, thoát phiên Codex để chạy nghiệm thu. Chọn thư mục gốc chứa đầu ra. Nhấn Enter để nhập từng tiêu chí hoặc chọn JSON như mech.json. Dùng thư mục demo/www cho mech.json. Mo-doi.cmd vẫn là lối vào riêng cho Codex.

Mỗi lượt gồm ba đề xuất độc lập và ba báo cáo chéo. Tối đa 180 giây cho từng CLI mỗi vòng. Phân công bằng tổng điểm tự đề cử cao nhất trong 6 hoán vị, hòa điểm chọn theo thứ tự cố định. Ba AI chỉ nhận tiêu chí, siêu dữ liệu, kết quả và nhận xét của nhau. Codex khi triển khai có quyền làm việc trong dự án. Không đưa bí mật vào đề bài, tiêu chí hoặc tên tệp. Có thể tiêu hao hạn mức của từng tài khoản.

Xem runs/<phiên>/STATE.md, checks.json, roles.json, REVIEW.md. Chỉ PASS khi quy tắc tĩnh đạt hai lần, ba báo cáo đủ cấu trúc, ba phiếu PASS và tệp được kiểm tra giữ nguyên. Tệp thiếu, lỗi nhà cung cấp hoặc bất đồng đều chặn. Sửa nguyên nhân rồi chạy lại. Không tự thực thi lệnh do AI sinh. Phạm vi chỉ gồm tệp đã khai báo. Không suy ra chất lượng ngữ nghĩa, tính đúng của BOM hay an toàn phát hành. Hồ sơ là tệp cục bộ có thể chỉnh sửa.

## MechLens
Kiem-tra-MechLens.cmd chạy Chrome trước rồi mới gọi ba AI trên bản demo/www. Dựng lại bằng python D:/cad/mechlens/tools/build.py --www demo/www. Chạy riêng kiểm thử trình duyệt bằng python mech_test.py --local. Cần Playwright của MechLens, Chrome và dev-v20/test. Dùng đường dẫn trực tiếp vì lần thử qua junction bị treo. Cầu nối Android được mô phỏng.

Đã thử hai giai đoạn riêng trên cùng bản dựng. Hồ sơ tĩnh c0b9ed4fa6b44805a2666d03ae4f6510, trình duyệt ac558d2fd95647049d79b1fd054bf16b. Sáu dòng mã/tệp cần kiểm tra khi đối chiếu BOM. Kiểm thử bộ chặn bằng python -m unittest test_gate. Giữ kết quả trong runs trên máy.

