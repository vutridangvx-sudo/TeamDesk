# TeamDesk cho Windows

Nhấp đúp Mo-doi.cmd. Dán đường dẫn thư mục dự án tin cậy hoặc Enter để tạo vùng làm việc mới dưới work. Nhập yêu cầu một dòng. Ví dụ “Đọc mã nhập CSV, sửa lỗi mất dấu tiếng Việt, giữ định dạng cũ và thêm kiểm thử hồi quy”. Với yêu cầu dài, lưu tài liệu vào dự án và chỉ rõ tên tệp trong đề bài.

Codex có thể sửa dự án đã chọn. Dùng tài khoản ChatGPT của Codex CLI, tiêu hao hạn mức theo lượt. Chỉ chấp nhận tin cậy thư mục bạn biết rõ. Không đưa mật khẩu vào đề bài. Hồ sơ runs và lịch sử CLI có thể chứa nội dung nhạy cảm. Đọc REVIEW.md và STATE.md trước khi dùng kết quả. exit.txt chỉ cho biết phiên đã đóng. Để tiếp tục, chọn lại dự án và nhập “Tiếp tục từ [đường dẫn đầy đủ tới STATE.md], kiểm tra lại rồi làm phần còn thiếu”. Nếu cần quyền đọc, chỉ cấp cho hồ sơ liên quan.

## Quyết định và kiểm thử
- Chọn cơ chế agent con sẵn có của Codex. Không cài dịch vụ nền. Chỉ bật multi_agent_v2 trong phiên. Claude và Antigravity không tham gia mặc định.
- Kế thừa phân vai từ VibeArcade-Studio/agents.py, phân mức công việc từ TeamLoop và phản biện từ AI Team Studio. Không chạy bộ cài trong ZIP. Giữ báo cáo dài trong tệp vì studio.py chỉ chuyển tiếp 5.000 ký tự.
- Chạy python -X utf8 test_team.py trong TeamDesk. Đã thử tham số CLI qua --help, đường dẫn có dấu và &, cảnh báo sau ký tự 5.000, mã lỗi giả lập 7, từ chối thư mục gốc và yêu cầu rỗng. Hai agent trong phiên thiết lập đã đọc độc lập mã nguồn và phát hiện giới hạn bàn giao.
- TEAM.md là hướng dẫn cho mô hình. Chưa có bộ tự động xác nhận nội dung REVIEW.md. Cần thử giao diện tương tác với dự án thật trước khi đánh giá hiệu năng và chi phí dài hạn.
