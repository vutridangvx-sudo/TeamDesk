# Trạng thái đội agent · 2026-12-23

Bốn giai đoạn trong PLAN-DOI-AGENT.html đã xây xong. Bảng đối chiếu từng tiêu chí với bằng chứng nằm trong tệp đó. Cách dùng: README.md. Quy tắc: AGENTS.md.

Lần chạy test gần nhất: 74 unit test và test_team.py đạt, memory/team.sqlite giữ 7 dòng.

## Việc đã chạy thật, đều chờ người dùng ghi nhận
| Số | Việc | Ghi chú |
|---|---|---|
| 1 | Báo lỗi khi sai tên workflow | Nhánh agent/khi-chay-orch-run-voi-ten-workflow-khong-a98ed0 |
| 2 | Nghiên cứu Git worktree | Dùng được. Xem các điểm đã thử bên dưới |
| 3 | Truyện hải đăng | 1.208 từ, quá yêu cầu 8 từ |
| 4 | Kịch bản vì sao trời xanh | Đọc hết khoảng 740 từ trong 3 phút, hơi nhanh |
| 5 | Macro daily-brain-sync trỏ tới brain mới | Nhánh agent/bo-nao-ai-brain-da-chuyen-sang-d-teamdes-4a7c54 |
| 6 | Truyện thợ sửa đồng hồ | 749 từ, đạt |
| 7 | Truyện người đưa thư (chạy thử luồng Antigravity) | 763 từ, đạt ngay lần đầu. Antigravity 2 lượt, Codex 1, Claude 0, 361 giây |

Đã thử với Git 2.56.1 những điểm bài số 2 ghi là chưa chắc: `unlock` nhận được đường dẫn đã mất, nên không cần xóa tay tệp locked. `branch -d` và `-D` đều từ chối nhánh đang được worktree khác dùng. Sau `prune` thì `repair` không nối lại được.

## Đã sửa trong đợt này
- squad.py: dọn work/TÊN-tmp sau mỗi lần Codex chạy, mục không xóa được thì ghi vào báo cáo.
- content.py: người đánh giá nhận số từ do mã đếm và các lý do chặn trước đó. Trước đây Codex tự đếm sai và chặn nhầm. Bộ đếm bỏ qua dấu câu đứng riêng.
- desk.py: `lai` làm tiếp từ bản thảo cuối. Lượt gọi cộng cả thảo luận và các lần chạy lại.

- Theo yêu cầu người dùng: Antigravity là nơi giao tiếp (.agents/skills/doi-agent) và gánh phần lớn việc nội dung, Claude và Codex dùng ít hơn. Chi tiết trong README.md.

## Quyết định
- Hạn mức xem ngày 2026-12-23 bằng `agy usage`: nhóm Gemini còn 48% tuần, nhóm Claude và GPT trong Antigravity còn 0%, nên không mượn Claude qua Antigravity.
- Người dùng giữ Codex như cũ. ChatGPT Plus trên Chrome chỉ là nguồn đọc thêm khi người dùng yêu cầu, không vào luồng tự động.
- Việc mã chưa giao cho Antigravity: share hiện chỉ đồng ý gửi mã tới OpenAI và Anthropic. Cần người dùng cho phép gửi tới Google.
- Tài liệu agy: toolPermission strict từ chối mọi công cụ khi chạy nền, nên nghiên cứu vẫn do Claude tra web.
- SQLite cho hàng đợi, theo kết luận thảo luận thật.
- Tệp Python để phẳng ở gốc, không chia thư mục như hình trong kế hoạch.
- Từ ai-orchestrator chỉ lấy cách chọn theo từ khóa. Chưa gộp phần web, desktop, macro.
- ai-brain đã chép sang brain/. D:\IAgent\ai-brain còn nguyên, có thêm DA-CHUYEN.md. Bản cũ của ba tệp trỏ đường dẫn ở memory/backup-iagent-20261223.
- ai-orchestrator có config.local.yaml (gitignore) trỏ tới brain mới. config.yaml vẫn ghi đường dẫn cũ làm mặc định.

## Chờ người dùng
- Việc 1 và 5 đã gộp vào master của ai-orchestrator (705d364) theo yêu cầu người dùng, 8/8 test đạt. Còn chờ người dùng ghi nhận bằng `nhan 1 --phut N` và `nhan 5 --phut N`.
- Ghi nhận hoặc bỏ các việc 2, 3, 4, 6, 7 bằng `nhan` hoặc `bo`.
- Điền 1 đến 3 mục tiêu 90 ngày bằng `muc-tieu --them`.
- Trước khi chạy macro daily-brain-sync: macro gửi toàn bộ 02-handoff.md tới một AI. Hành vi này có từ trước.
- Rác cần quyền quản trị để xóa: các thư mục tmp* thuộc tài khoản sandbox trong work/viec-20261223-062546-e9bf5d, work/viec-1-1-4557e1-tmp, work/viec-5-1-e3afba-tmp. Không tìm cách lách quyền.
- work/sandbox-probe là kho thử của phiên trước, có thể xóa khi người dùng đồng ý.
- TeamDesk chưa có commit nào.

## Chưa xác minh
- Luồng nội dung mới đã chạy thật ở việc 7 khi bài đạt ngay. Chưa gặp thật các nhánh soát trước chặn bài và chuyển người dự phòng, mới có test giả lập.
- Mở TeamDesk trong Antigravity và nói chuyện qua skill doi-agent. Có thể terminal của Antigravity bật sandbox làm Codex hoặc agy lồng bên trong không chạy được.
- Tắt nguồn máy thật khi đội đang chạy. Mới thử giết tiến trình.
- Đội có tiết kiệm thời gian không: cần khoảng 10 việc được người dùng quyết định.
