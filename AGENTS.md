# TeamDesk · Hướng dẫn cho AI làm việc trong dự án

Trả lời bằng tiếng Việt. TeamDesk là công cụ Python trên Windows, điều phối Codex, Claude, Antigravity và Gemini Web để nghiệm thu tệp. Cách vận hành nằm trong README.md.

## Mọi việc
- Xác định mục tiêu cuối. Tách yêu cầu bắt buộc khỏi giải pháp người dùng chỉ nêu để tham khảo.
- Tự chọn cách làm trong phạm vi được giao. Hỏi trước khi xóa dữ liệu, gửi thông tin ra ngoài hoặc mở rộng phạm vi.
- Chỉ báo hoàn thành khi có bằng chứng: lệnh đã chạy và kết quả. Phần chưa chạy ghi rõ CHƯA XÁC MINH.

## Việc sửa mã
- Đọc mã liên quan, tìm hàm hoặc thư viện có sẵn trước khi viết mới.
- Sửa lỗi thì thêm test hồi quy. Sau đó chạy cả hai lệnh:
  - `python -X utf8 -m unittest test_gate test_lead test_repair test_memory test_resume test_discuss test_squad test_content test_desk`
  - `python -X utf8 test_team.py`
- Test vẫn lỗi sau hai vòng sửa thì dừng, báo nguyên nhân và kết quả thật.
- Đổi cách vận hành thì cập nhật README.md.

## Việc lớn hoặc rủi ro
- Lập kế hoạch HTML có sơ đồ, mẫu thử và tiêu chí nghiệm thu trước khi làm.
- Kiểm tra riêng chức năng, bảo mật, hiệu năng và trải nghiệm. Mục không áp dụng thì ghi lý do.
- Ghi lại trạng thái, quyết định, bài học và bước tiếp theo để phiên sau tiếp tục được.
- Nêu bước thừa có thể bỏ và chi phí vận hành lâu dài của giải pháp.

## Ràng buộc của dự án
- squad.py chỉ được ghi vào bản làm việc trong work/ và nhánh agent/. Không thêm bước tự gộp hoặc tự đẩy lên mạng. Không tự thêm dự án vào projects.json.
- Không tự chạy desk.py chay, desk.py lap-viec, squad.py, discuss.py, unattended.py, lead.py, trio.py, resume.py hoặc các tệp .cmd khi chưa được yêu cầu. Chúng có thể gọi AI thật, tốn hạn mức và điều khiển Brave.
- Test phải dùng thư mục tạm (patch `memory.BASE`, `desk.DB`, `goals.BRAIN`), không ghi vào memory/ hoặc brain/.
- brain/ là dữ liệu riêng tư của người dùng. Không gửi hồ sơ trong đó cho dịch vụ AI, không tự đặt mục tiêu thay người dùng.
- Không sửa hoặc xóa runs/ và memory/ khi chưa được yêu cầu. test_lead cần runs/pilot4.
- Không đưa nội dung accounts.local.json vào mã, nhật ký hay câu trả lời.
- Giữ nguyên tắc: thiếu bằng chứng thì BLOCK, không ghi đè tệp gốc, không tự chạy lệnh do AI sinh.
- RULES.md và SHARED.md được gửi tới các dịch vụ AI, kể cả Gemini. Không ghi thông tin riêng tư vào đó.
