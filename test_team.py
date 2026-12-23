import team, tempfile, json, subprocess
from pathlib import Path
with tempfile.TemporaryDirectory(dir=team.HOME) as tmp:
    base=Path(tmp)
    p=base/"Dự án & mẫu"
    p.mkdir()
    task="Đà Nẵng & echo test " + "a"*5100 + " lỗi cuối"
    def check(args):
        assert args[args.index("-C")+1]==str(p)
        assert task not in str(args)
        assert "workspace-write" in args
        f=Path(args[args.index("--add-dir")+1])
        assert json.loads((f/"brief.json").read_text(encoding="utf8"))["task"]==task
        subprocess.run(args+["--help"],check=True,stdout=subprocess.DEVNULL)
        return subprocess.CompletedProcess(args,7)
    assert team.launch(str(p),task,base,check)==7
    assert not list(base.rglob("STATE.md"))
    for path,t in [("",task),(str(p)," "),("D:/",task)]:
        try: team.launch(path,t,base,check)
        except ValueError: continue
        raise AssertionError()
print("PASS")
