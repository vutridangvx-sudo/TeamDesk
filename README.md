# TeamDesk · Đội agent
Bạn chọn mục tiêu, duyệt việc và quyết định kết quả. Đội chia việc, làm, kiểm tra và báo cáo. Mở Doi-agent.cmd rồi gõ lệnh, hoặc chạy python -X utf8 desk.py LỆNH.

## Nói chuyện với đội trong Antigravity
Mở thư mục D:\TeamDesk trong Antigravity rồi nói bình thường, ví dụ "có gì đang chờ?" hoặc "giao truyện về một người đưa thư, 700 đến 900 từ". Antigravity đọc AGENTS.md và .agents/skills/doi-agent để đổi lời bạn thành lệnh dưới đây. Nó chỉ chạy đội khi bạn bảo chạy, và hỏi bạn số phút duyệt. Mọi điều bạn nói ở đó, cùng các tệp nó đọc, được gửi tới Google. Các lệnh vẫn dùng trực tiếp được như cũ. Xem hạn mức còn lại: `agy usage`.

## Dùng hằng ngày
| Bước | Lệnh |
|---|---|
| Xem hoặc thêm mục tiêu (tối đa 3) | `muc-tieu` · `muc-tieu --them "Tên" --ket-qua "Đo bằng gì" --buoc "Bước kế tiếp"` |
| Nhờ AI chia mục tiêu thành việc | `lap-viec` rồi `duyet 1 2` |
| Tự giao việc mã | `them --du-an ai-orchestrator --viec "..." --dat "..."` |
| Tự giao nghiên cứu, truyện, kịch bản | `them --viec "Tìm hiểu ..." --dat "..."` (có thể ghi rõ `--loai`) |
| Chạy | `chay` |
| Xem | `ds` · `xem 1` · `bao-cao` |
| Quyết định | `nhan 1 --phut 5` · `bo 1 --ly-do "..."` · `lai 1` |

Hỏi ý kiến nhiều AI: mở Thao-luan.cmd. Giao một việc mã ngay, không qua hàng đợi: Giao-viec.cmd.

## Cách đội làm việc
- **Việc mã:** Codex sửa trên nhánh agent/TEN trong bản làm việc riêng, chạy test của dự án, Claude xem diff. Tối đa 2 lần sửa lại. Codex lỗi khi chưa sửa gì thì Claude làm thay và Codex đánh giá. Không tự gộp, không đẩy lên mạng. Bạn chạy lệnh merge ghi trong báo cáo, rồi `nhan`. Các việc cùng dự án đều tách từ bản chính lúc bắt đầu, nên hãy gộp việc trước rồi mới chạy việc sau để tránh xung đột.
- **Việc nội dung:** Antigravity viết truyện và kịch bản, Claude viết khi Antigravity lỗi. Nghiên cứu vẫn do Claude viết vì cấu hình Antigravity hiện tại không cho tra cứu web. Mã kiểm tra độ dài, mục bắt buộc, cụm cấm và liên kết. Antigravity soát trước, bài qua được mới gửi Codex chấm, để tiết kiệm lượt Codex. Lần cuối luôn được chấm độc lập. Codex lỗi thì Claude chấm thay, trừ bài do chính Claude viết. Tiêu chí từng loại ở kinds.json. Muốn độ dài riêng thì ghi trong --dat, số từ do mã đếm. Khi bị chặn, `lai` làm tiếp từ bản thảo cuối. Liên kết mở được không có nghĩa nội dung nguồn đã được kiểm chứng.
- **Hàng việc:** tối đa 2 việc cùng lúc, mỗi dự án một việc, lưu ở memory/desk.sqlite. Tắt giữa chừng thì chạy lại `chay`: việc đã xong không làm lại, việc dở làm lại trên nhánh mới, bị ngắt hai lần thì chờ bạn.
- **Thảo luận:** ba AI nêu ý kiến độc lập, phản biện một vòng, chủ tọa chốt, tối đa 7 lượt gọi. Khi một việc hết lượt sửa, hai AI tự thảo luận một lần: Codex và Claude cho việc mã, Antigravity và Codex cho việc nội dung. Kết luận được dùng khi bạn chọn `lai`.
- **Đề xuất từ mục tiêu** luôn chờ bạn duyệt.

## Khai báo và giới hạn
- projects.json: share=true nghĩa là đồng ý gửi mã tới OpenAI và Anthropic, chưa gồm Google, nên Antigravity không nhận việc mã. test là lệnh kiểm thử dạng danh sách, {work} trong env là bản làm việc riêng. Dự án phải là gốc kho Git, đã commit hết và test gốc đang đạt.
- Bộ lọc bí mật chỉ nhận ra tên tệp và mẫu khóa phổ biến. Codex đọc được mọi tệp Git đang theo dõi. Lệnh test chạy mã do AI sửa với quyền Windows của bạn, ngoài sandbox, đã bỏ các biến môi trường có tên giống khóa.
- Codex dùng sandbox Windows của chính nó. Không chạy được sandbox thì việc bị chặn, không tự bỏ bảo vệ.
- brain/ là kho mục tiêu riêng tư, có Git riêng, TeamDesk không theo dõi. `lap-viec` chỉ gửi các dòng Active và tên dự án tới Google, dự phòng là Anthropic. Đội chỉ sửa khối của mình trong brain/02-handoff.md.
- Khi bị chặn, bản làm việc còn trong work/ để xem lại. Báo cáo nằm trong runs/. Thư mục work/TÊN-tmp được dọn sau mỗi lần Codex chạy. Mục thuộc tài khoản sandbox mà Windows không cho xóa thì được giữ lại và ghi trong báo cáo, cần quyền quản trị để xóa.
- Mọi dịch vụ dùng tài khoản bạn đã đăng nhập, có hạn mức. Không xoay tài khoản để né giới hạn.

# Nghiệm thu tự động
Mở Tu-dong.cmd để chạy MechLens. Dùng Tiep-tuc.cmd sau gián đoạn. Máy cần mở khóa và có Brave đã đăng nhập, với đúng tài khoản ở vị trí /u/1. Bộ nối đọc email qua giao diện trước và sau khi hỏi, không đọc cookie. Cấu hình riêng ở accounts.local.json. Đổi tài khoản hoặc thiếu câu trả lời hợp lệ sẽ chặn phiên. Không chuyển sang ChatGPT Web trên Chrome.

## Lệnh trong D:\TeamDesk
- python unattended.py --fault-test tạo bản sao và cố ý làm sai đường dẫn main.js để thử tự sửa.
- python unattended.py --project D:\output --spec D:\criteria.json --reference D:\trusted dùng thư mục đối chiếu do người vận hành chọn. Xem cấu trúc trong mech.json. Chỉ tệp thuộc danh sách kiểm tra được đưa vào output. Chế độ này kiểm tra tĩnh.
- python unattended.py --resume ID tiếp tục một phiên tự động khi đầu vào giữ nguyên. Không chạy hai tiến trình trên cùng ID. Không tự khởi động cùng Windows.
- Tiep-tuc.cmd chọn phiên mới nhất còn chạy tiếp được, in lý do các phiên bị bỏ qua. Vẫn có thể ép chạy một phiên bằng --resume ID.
- Tu-dong.cmd và Tiep-tuc.cmd chờ phím trước khi đóng. Đặt TEAMDESK_NO_PAUSE=1 khi gọi từ lịch tác vụ.
- python -m unittest test_gate test_lead test_repair test_memory test_resume test_discuss test_squad test_content test_desk chạy kiểm thử cục bộ, không ghi vào memory/team.sqlite.

## Bộ nhớ và quyền
SHARED.md là bài học dùng chung cho cả đội. Không ghi dữ liệu riêng tư vào tệp này. Antigravity nhận thêm ba bài học gần nhất theo đường dẫn và tiêu chí, Codex và Claude nhận lịch sử kèm bằng chứng. Gemini chỉ nhận quy tắc chung, ghi chú công khai và câu hỏi của trưởng nhóm. Phần riêng lưu cục bộ trong memory/team.sqlite và runs, không mã hóa. Không đưa bí mật vào đề bài. Sao lưu cả hai thư mục cùng nhau. Nếu sự cố xảy ra khi đã gửi yêu cầu nhưng chưa lưu được phản hồi thì có thể phải dừng hoặc chạy lại. Bộ nhớ không thay đổi các phiên chat bên ngoài TeamDesk.

## Giới hạn
Mặc định mỗi phiên tự động dành một lần gọi đánh giá cho Codex và một cho Claude. Mỗi lần gọi có thể dùng lượng token khác nhau. Đây không phải đồng hồ hạn mức tài khoản. Không tự chuyển tài khoản khi gặp giới hạn. Sau phủ quyết, sửa được thì thử lại cục bộ, vẫn chặn nếu hết lượt đánh giá. Chỉ khi chủ động đặt TEAMDESK_REVIEW_LIMIT=2 mới có lượt đánh giá thứ hai. Phiên triển khai Codex tương tác của Mo-doi.cmd ngoài ngân sách này.

Tối đa một lần sửa từ bản tham chiếu đạt tiêu chí hoặc dựng lại MechLens với mã dựng đã kiểm tra. Mọi sửa chữa ở runs/ID/output. Tệp gốc không bị thay thế. Nếu không có cách sửa hợp lệ hoặc không đủ bằng chứng thì BLOCK. Không chứng nhận BOM, thiết bị Android thực hay tính đúng chung của chương trình.

## Bằng chứng
Phiên 5b9778eb1ce24a6f98c1a3ea48501706 qua Brave và ba CLI, lỗi chèn có chủ đích, sửa một tệp và 14/14 tệp khớp bản gốc. Xem repairs.json, round-1/decision.json, round-1/mobile-0.log, local-rebuild.json. Có 6 dòng cần đối chiếu mã hoặc tệp. Kiểm thử bộ nhớ dùng ngắt giả lập sau phiên này.
