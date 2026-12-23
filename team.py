from pathlib import Path
import json, shutil, subprocess, sys, uuid
from datetime import datetime

HOME = Path(__file__).resolve().parent

def launch(project, task, base, runner=subprocess.run):
    root = Path(project.strip().strip('"')).resolve(strict=True)
    if not project.strip().strip('"') or not root.is_dir() or root == root.parent:
        raise ValueError("Chọn một thư mục dự án cụ thể.")
    if not task.strip():
        raise ValueError("Thiếu đề bài.")
    node, cmd = shutil.which("node.exe"), shutil.which("codex.cmd")
    if not node or not cmd:
        raise RuntimeError("Thiếu Node hoặc Codex CLI.")
    cli = Path(cmd).parent / "node_modules/@openai/codex/bin/codex.js"
    if not cli.is_file():
        raise RuntimeError("Không tìm thấy codex.js cạnh codex.cmd.")
    folder = base / (datetime.now().strftime("%Y%m%d-%H%M%S-") + uuid.uuid4().hex[:8])
    folder.mkdir(parents=True)
    print("Hồ sơ phiên:", folder, flush=True)
    (folder / "brief.json").write_text(json.dumps(dict(project=str(root), task=task),
        ensure_ascii=False, indent=2), encoding="utf8")
    prompt = (HOME / "TEAM.md").read_text(encoding="utf8")
    prompt += f"\nHồ sơ phiên của bạn là {folder}. Đọc brief.json tại đây và thực hiện yêu cầu trong trường task."
    args = [node, str(cli), "--enable", "multi_agent_v2", "-C", str(root),
            "--add-dir", str(folder), "--sandbox", "workspace-write", prompt]
    result = runner(args)
    (folder / "exit.txt").write_text(f"CLI exit {result.returncode}. Kiểm tra REVIEW.md và STATE.md.", encoding="utf8")
    return result.returncode

if __name__ == "__main__":
    try:
        print("TEAMDESK | Codex • Hồ sơ lưu cục bộ dạng văn bản. Không nhập bí mật.")
        project = input("Thư mục dự án (Enter để tạo thư mục làm việc riêng): ")
        if not project.strip():
            project = str(HOME / "work" / uuid.uuid4().hex[:10])
            Path(project).mkdir(parents=True)
        sys.exit(launch(project, input("Bạn cần giải quyết việc gì? "), HOME / "runs"))
    except (OSError, ValueError, RuntimeError) as error:
        print(error)
        sys.exit(1)
