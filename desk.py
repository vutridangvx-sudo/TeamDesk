"""Bàn điều phối đội agent: mục tiêu, hàng việc, chạy, báo cáo và quyết định của người dùng."""
import argparse,contextlib,json,msvcrt,re,shlex,sqlite3,sys,time,unicodedata,uuid
from concurrent.futures import FIRST_COMPLETED,ThreadPoolExecutor,wait
from datetime import datetime
from html import escape
from pathlib import Path
import content,discuss,goals,squad
from gate import HOME,require

DB=HOME/'memory/desk.sqlite'
RUNS,WORK=HOME/'runs',HOME/'work'
SLOTS,MAX_STARTS=2,2
LABEL=dict(proposed='Đề xuất, chờ duyệt',approved='Đã duyệt, chờ chạy',running='Đang chạy',review='Xong, chờ bạn xem',blocked='Bị chặn',accepted='Đã nhận',dropped='Đã bỏ')
SCHEMA='''
CREATE TABLE IF NOT EXISTS tasks(
 id INTEGER PRIMARY KEY, created INTEGER NOT NULL, project TEXT NOT NULL, kind TEXT NOT NULL, task TEXT NOT NULL, accept TEXT NOT NULL,
 doer TEXT NOT NULL DEFAULT 'auto', goal TEXT NOT NULL DEFAULT '', status TEXT NOT NULL CHECK(status IN ('proposed','approved','running','review','blocked','accepted','dropped')),
 slot INTEGER CHECK(slot BETWEEN 1 AND 2), starts INTEGER NOT NULL DEFAULT 0, run TEXT, report TEXT, reason TEXT NOT NULL DEFAULT '', advice TEXT NOT NULL DEFAULT '',
 minutes REAL, note TEXT NOT NULL DEFAULT '', CHECK((status='running')=(slot IS NOT NULL)));
CREATE UNIQUE INDEX IF NOT EXISTS one_slot ON tasks(slot) WHERE status='running';
CREATE UNIQUE INDEX IF NOT EXISTS one_project ON tasks(project) WHERE status='running';
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY, task INTEGER, stamp INTEGER, status TEXT, note TEXT);
'''

@contextlib.contextmanager
def database():
    DB.parent.mkdir(parents=True,exist_ok=True)
    with contextlib.closing(sqlite3.connect(DB,timeout=30,isolation_level=None)) as db:
        db.row_factory=sqlite3.Row
        db.executescript(SCHEMA)
        yield db

@contextlib.contextmanager
def change():
    """Một giao dịch ghi. Lỗi thì hoàn lại toàn bộ."""
    with database() as db:
        db.execute('BEGIN IMMEDIATE')
        try:yield db
        except BaseException:
            db.execute('ROLLBACK')
            raise
        db.execute('COMMIT')

def log(db,task,status,note=''):
    db.execute('INSERT INTO events(task,stamp,status,note) VALUES(?,?,?,?)',(task,int(time.time()),status,note[:1000]))

def get(db,task):
    row=db.execute('SELECT * FROM tasks WHERE id=?',(task,)).fetchone()
    require(row,f'Không có việc số {task}')
    return dict(row)

def rows(where='1',args=()):
    with database() as db:return [dict(r) for r in db.execute(f'SELECT * FROM tasks WHERE {where} ORDER BY id',args)]

def plain(text):
    text=unicodedata.normalize('NFD',text.lower()).replace('đ','d')
    return ''.join(c for c in text if unicodedata.category(c)!='Mn')

def route(text,kinds=None):
    """Chọn loại việc theo từ khóa, không phân biệt dấu. Cách chấm lấy từ ai-orchestrator."""
    words=plain(text)
    score={n:sum(bool(re.search(r'(?<!\w)'+re.escape(plain(k))+r'(?!\w)',words)) for k in v.get('keywords',[])) for n,v in (kinds or content.load_kinds()).items()}
    best=max(score.values())
    top=[n for n,s in score.items() if s==best]
    require(best and len(top)==1,'Chưa rõ loại việc. Thêm --du-an nếu là việc mã, hoặc --loai '+'/'.join(score))
    return top[0]

def add(kind,project,task,accept,doer='auto',goal='',status='approved'):
    require(task.strip() and accept.strip(),'Thiếu yêu cầu hoặc tiêu chí đạt')
    require(len(task)<=6000 and len(accept)<=3000,'Yêu cầu hoặc tiêu chí quá dài')
    if kind=='auto':kind='ma' if project else route(task)
    if kind=='ma':squad.load_project(project)
    else:
        require(kind in content.load_kinds(),'Không có loại việc: '+kind)
        project=kind
    require(doer in ('auto',*squad.DOERS),'Không có agent: '+doer)
    with change() as db:
        same=db.execute("SELECT id FROM tasks WHERE project=? AND task=? AND status IN ('proposed','approved','running','review')",(project,task.strip())).fetchone()
        require(not same,'Việc này đã có, số '+str(same and same['id']))
        new=db.execute('INSERT INTO tasks(created,project,kind,task,accept,doer,goal,status) VALUES(?,?,?,?,?,?,?,?)',(int(time.time()),project,kind,task.strip(),accept.strip(),doer,goal,status)).lastrowid
        log(db,new,status)
    return new

def move(task,sources,target,why='',**values):
    with change() as db:
        row=get(db,task)
        require(row['status'] in sources,f"Việc số {task} đang ở trạng thái: {LABEL[row['status']]}")
        sets=''.join(f',{k}=?' for k in values)
        db.execute(f'UPDATE tasks SET status=?,slot=NULL{sets} WHERE id=?',(target,*values.values(),task))
        log(db,task,target,why)

def claim():
    """Nhận một việc. Chỉ mục duy nhất trong SQLite giữ giới hạn 2 việc và một việc mỗi dự án."""
    with change() as db:
        used={r['slot'] for r in db.execute("SELECT slot FROM tasks WHERE status='running'")}
        slot=next((s for s in range(1,SLOTS+1) if s not in used),None)
        row=db.execute("SELECT * FROM tasks WHERE status='approved' AND project NOT IN (SELECT project FROM tasks WHERE status='running') ORDER BY id LIMIT 1").fetchone()
        if not row or not slot:return None
        run=f"viec-{row['id']}-{row['starts']+1}-{uuid.uuid4().hex[:6]}"
        db.execute("UPDATE tasks SET status='running',slot=?,starts=starts+1,run=? WHERE id=?",(slot,run,row['id']))
        log(db,row['id'],'running',run)
        return get(db,row['id'])

def plus(*counts):
    return {k:sum(c.get(k,0) for c in counts) for k in dict.fromkeys(k for c in counts for k in c)}

def finish(task,report):
    """Lượt gọi được cộng dồn qua các lần chạy lại của cùng một việc."""
    with database() as db:old=get(db,task)['report']
    if old:report=dict(report,calls=plus(json.loads(old).get('calls') or {},report.get('calls') or {}))
    status='review' if report['status']=='REVIEW' else 'blocked'
    move(task,('running',),status,report['reason'],report=json.dumps(report,ensure_ascii=False),reason=report['reason'][:2000])

@contextlib.contextmanager
def single_runner():
    """Khóa của hệ điều hành, tự nhả khi tiến trình chết."""
    path=DB.parent/'desk.lock'
    path.parent.mkdir(parents=True,exist_ok=True)
    with path.open('a+') as f:
        f.seek(0)
        try:msvcrt.locking(f.fileno(),msvcrt.LK_NBLCK,1)
        except OSError:raise ValueError('Đội đang chạy ở cửa sổ khác')
        try:yield
        finally:
            f.seek(0)
            msvcrt.locking(f.fileno(),msvcrt.LK_UNLCK,1)

def recover():
    """Đối soát việc dở dang. Chỉ gọi khi đang giữ khóa, nên không còn ai chạy chúng."""
    for row in rows("status='running'"):
        folder=RUNS/row['run']
        try:done=json.loads((folder/'report.json').read_text(encoding='utf8'))
        except (OSError,ValueError):done=None
        if done:
            finish(row['id'],done)
            continue
        start={}
        try:
            start=json.loads((folder/'start.json').read_text(encoding='utf8'))
            head=squad.git(start['project'],'rev-parse',start['branch']).strip()
        except (OSError,ValueError):head=None
        if head and head!=start['base']:
            # Commit chỉ được tạo sau khi test và đánh giá đều đạt, nên không làm lại.
            report=dict(status='REVIEW',reason='Khôi phục sau gián đoạn: thay đổi đã được đánh giá và commit.',branch=start['branch'],base=start['base'],commit=head,files=[],calls={},notes=['Bản làm việc có thể còn tại '+start['worktree']])
            finish(row['id'],report)
        elif row['starts']<MAX_STARTS:move(row['id'],('running',),'approved','Bị gián đoạn, làm lại trên nhánh mới')
        else:move(row['id'],('running',),'blocked','Bị gián đoạn hai lần',reason='Bị gián đoạn hai lần, cần bạn xem trước khi chạy lại')

def lessons(row):
    past=rows("project=? AND status IN ('dropped','accepted') AND note<>''",(row['project'],))[-3:]
    return '\n'.join(filter(None,[row['advice'],*(f"Người dùng {LABEL[p['status']].lower()} việc \"{p['task'][:120]}\": {p['note'][:300]}" for p in past)]))

def last_draft(row):
    """Bản thảo và lý do chặn của lần chạy trước đã hết lượt sửa, nếu có."""
    for folder in sorted(RUNS.glob(f"viec-{row['id']}-*-*"),key=lambda f:f.stat().st_mtime,reverse=True):
        try:
            reason=json.loads((folder/'report.json').read_text(encoding='utf8'))['reason']
            drafts=sorted(folder.glob('ban-*.md'))
            if drafts and reason.startswith('Hết lượt sửa'):return dict(draft=drafts[-1].read_text(encoding='utf8'),feedback=reason)
        except (OSError,ValueError,KeyError):continue
    return {}

def work_on(row):
    folder=RUNS/row['run']
    if row['kind']=='ma':return squad.run_task(squad.load_project(row['project']),row['task'],row['accept'],folder,WORK/row['run'],doer=row['doer'],advice=lessons(row))
    return content.run_content(row['kind'],row['task'],row['accept'],folder,advice=lessons(row),**last_draft(row))

def talk(row,report):
    """Bế tắc sau các lần sửa: hai AI thảo luận. Việc mã chỉ dùng Codex và Claude, vì share chưa gồm Google. Kết luận dùng cho lần thử lại do người dùng quyết định."""
    question=f"Một việc bị chặn sau khi hết lượt sửa. Nguyên nhân gốc có thể là gì và nên làm khác đi thế nào?\nYÊU CẦU: {row['task'][:1200]}\nĐẠT KHI: {row['accept'][:600]}\nLÝ DO CHẶN: {report['reason'][-1800:]}"
    folder=RUNS/(row['run']+'-hop')
    code=row['kind']=='ma'
    # Việc nội dung: Antigravity làm chủ tọa để tiết kiệm lượt Codex.
    result=discuss.discuss(question,folder,members=('Codex','Claude') if code else ('Antigravity','Codex'),turn=row['id'] if code else 0,max_calls=5)
    report['calls']=plus(report.get('calls') or {},result['by'])
    return result['decision']+'\nPhép thử: '+'; '.join(result['tests']),str(folder/'KET-LUAN.md')

def run_all(work=work_on,discussion=talk,limit=None):
    """Chạy hết việc đã duyệt. Trả về số việc đã chạy."""
    started=0
    def one(row):
        try:report=work(row)
        except Exception as exc:report=dict(status='BLOCK',reason=str(exc) or type(exc).__name__,calls={},files=[],notes=[])
        advice=''
        if report['status']=='BLOCK' and report['reason'].startswith('Hết lượt sửa') and not row['advice']:
            try:
                advice,where=discussion(row,report)
                report.setdefault('notes',[]).append('Đã thảo luận, xem '+where)
            except Exception as exc:report.setdefault('notes',[]).append('Thảo luận không thành: '+str(exc)[:200])
        finish(row['id'],report)
        if advice:
            with change() as db:db.execute('UPDATE tasks SET advice=? WHERE id=?',(advice[:4000],row['id']))
        print(f"Việc {row['id']}: {'chờ bạn xem' if report['status']=='REVIEW' else 'bị chặn'}",flush=True)
    with single_runner():
        recover()
        with ThreadPoolExecutor(SLOTS) as pool:
            active=set()
            while True:
                while (limit is None or started<limit) and (row:=claim()):
                    started+=1
                    print(f"Việc {row['id']} bắt đầu ({row['project']})",flush=True)
                    active.add(pool.submit(one,row))
                if not active:break
                done,active=wait(active,return_when=FIRST_COMPLETED)
                for f in done:f.result()
    return started

def accept(task,minutes,note=''):
    """Ghi nhận kết quả. Việc mã phải được người dùng gộp trước, lệnh này chỉ kiểm tra."""
    require(minutes>=0,'Số phút không hợp lệ')
    with database() as db:row=get(db,task)
    require(row['status']=='review',f"Việc số {task} đang ở trạng thái: {LABEL[row['status']]}")
    if row['kind']=='ma':
        report=json.loads(row['report'])
        root=squad.load_project(row['project'])['path']
        merged=squad.git(root,'branch','--contains',report['commit'],'--format=%(refname:short)').split()
        require([b for b in merged if b!=report['branch']],'Nhánh chưa được gộp. Hãy chạy lệnh merge trong BAO-CAO.md trước')
    move(task,('review',),'accepted',note,minutes=minutes,note=note)

def drop(task,note,minutes=None):
    require(note.strip(),'Cần lý do để đội rút kinh nghiệm')
    move(task,('proposed','approved','review','blocked'),'dropped',note,note=note,minutes=minutes)

def metrics(data):
    decided=[r for r in data if r['report'] and r['status'] in ('accepted','dropped')]
    taken=[r for r in decided if r['status']=='accepted']
    timed=[r['minutes'] for r in decided if r['minutes'] is not None]
    calls={}
    for r in data:
        for k,v in (json.loads(r['report']).get('calls') or {}).items() if r['report'] else ():calls[k]=calls.get(k,0)+v
    ran=sum(1 for r in data if r['report'])
    return dict(decided=len(decided),accepted=len(taken),minutes=round(sum(timed)/len(timed),1) if timed else None,calls=calls,per_task=round(sum(calls.values())/ran,1) if ran else None,
        warn=len(decided)>=10 and len(taken)/len(decided)<.6)

def summary():
    data=rows()
    m=metrics(data)
    head=[f"Đã quyết định {m['decided']} việc, nhận {m['accepted']}.",f"Thời gian duyệt trung bình: {m['minutes'] if m['minutes'] is not None else 'chưa có'} phút.",
        'Lượt gọi: '+(', '.join(f'{k} {v}' for k,v in m['calls'].items()) or 'chưa có')+(f" ({m['per_task']} mỗi việc)." if m['per_task'] else '.')]
    if m['warn']:head.append('Dưới 6/10 việc được nhận. Nên dừng mở rộng và xem lại cách giao việc.')
    page='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Đội agent</title><style>:root{color-scheme:light dark}body{max-width:980px;margin:32px auto;padding:0 20px;font:16px/1.55 Segoe UI,sans-serif}table{border-collapse:collapse;width:100%}td,th{text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid #8886}.wide{overflow-x:auto}</style><h1>Đội agent</h1>'
    page+=''.join(f'<p>{escape(h)}</p>' for h in head)+f'<p>Cập nhật {datetime.now():%d/%m/%Y %H:%M}</p><div class="wide"><table><tr><th>Số</th><th>Trạng thái</th><th>Dự án</th><th>Việc</th><th>Kết quả</th></tr>'
    order=['review','blocked','proposed','running','approved','accepted','dropped']
    for r in sorted(data,key=lambda r:(order.index(r['status']),-r['id'])):
        link=f'<br><a href="{escape(r["run"])}/BAO-CAO.md">Báo cáo</a>' if r['run'] and (RUNS/r['run']/'BAO-CAO.md').is_file() else ''
        page+=f"<tr><td>{r['id']}</td><td>{LABEL[r['status']]}</td><td>{escape(r['project'])}</td><td>{escape(r['task'][:300])}</td><td>{escape(r['reason'][:300])}{link}</td></tr>"
    RUNS.mkdir(exist_ok=True)
    (RUNS/'BAO-CAO-DOI.html').write_text(page+'</table></div></html>',encoding='utf8')
    return head

def plan(call=None):
    targets=goals.active()
    require(targets,'Chưa có mục tiêu Active. Thêm bằng lệnh: muc-tieu --them')
    taken={g['name']:[r['task'] for r in rows("goal=? AND status IN ('proposed','approved','running','review','blocked')",(g['name'],))] for g in targets}
    projects=[n for n,p in json.loads((HOME/'projects.json').read_text(encoding='utf-8-sig')).items() if p.get('share') is True]
    ideas=goals.propose(targets,projects,list(content.load_kinds()),taken,*([call] if call else []))
    return [add(i['kind'],i['project'],i['task'],i['accept'],goal=i['goal'],status='proposed') for i in ideas]

def show(data):
    if not data:print('Chưa có việc nào.')
    for r in data:print(f"{r['id']:>3}  {LABEL[r['status']]:<22} {r['project']:<18} {r['task'].splitlines()[0][:80]}")

def refresh():
    summary()
    if (goals.BRAIN/'02-handoff.md').is_file():
        goals.handoff([f"Việc {r['id']} ({LABEL[r['status']].lower()}): {r['task']}" for r in rows("status IN ('proposed','review','blocked')")],
            [f"Việc {r['id']} ({LABEL[r['status']].lower()}): {r['task']}"+(f". {r['note']}" if r['note'] else '') for r in rows("status IN ('accepted','dropped')")[-5:]])

def parser():
    p=argparse.ArgumentParser(prog='desk.py',description='Bàn điều phối đội agent')
    s=p.add_subparsers(dest='cmd',required=True)
    c=s.add_parser('them',help='thêm việc đã duyệt')
    c.add_argument('--loai',default='auto',help='auto, ma, nghien-cuu, truyen, kich-ban-video')
    c.add_argument('--du-an',default='')
    c.add_argument('--viec',required=True)
    c.add_argument('--dat',required=True,help='tiêu chí đạt')
    c.add_argument('--ai',default='auto')
    s.add_parser('ds',help='danh sách việc')
    for name,text in (('duyet','duyệt đề xuất'),('lai','cho chạy lại việc bị chặn')):s.add_parser(name,help=text).add_argument('so',type=int,nargs='+')
    c=s.add_parser('chay',help='chạy các việc đã duyệt')
    c.add_argument('--toi-da',type=int)
    s.add_parser('xem',help='xem báo cáo một việc').add_argument('so',type=int)
    c=s.add_parser('nhan',help='ghi nhận kết quả sau khi bạn đã gộp hoặc dùng')
    c.add_argument('so',type=int)
    c.add_argument('--phut',type=float,required=True,help='số phút bạn đã duyệt')
    c.add_argument('--ghi-chu',default='')
    c=s.add_parser('bo',help='bỏ một việc')
    c.add_argument('so',type=int)
    c.add_argument('--ly-do',required=True)
    c.add_argument('--phut',type=float)
    s.add_parser('bao-cao',help='báo cáo tổng')
    c=s.add_parser('muc-tieu',help='xem hoặc thêm mục tiêu')
    c.add_argument('--them')
    c.add_argument('--ket-qua',default='')
    c.add_argument('--buoc',default='')
    s.add_parser('lap-viec',help='AI đề xuất việc từ mục tiêu, chờ bạn duyệt')
    return p

def dispatch(argv):
    a=parser().parse_args(argv)
    if a.cmd=='them':print('Đã thêm việc số',add(a.loai,a.du_an,a.viec,a.dat,a.ai))
    elif a.cmd=='ds':show(rows())
    elif a.cmd=='duyet':
        for n in a.so:move(n,('proposed',),'approved')
    elif a.cmd=='lai':
        for n in a.so:move(n,('blocked',),'approved','Người dùng cho chạy lại',starts=0)
    elif a.cmd=='chay':
        print('Việc nội dung được gửi tới Google, OpenAI và Anthropic. Việc mã chỉ gửi tới OpenAI và Anthropic. Có dùng hạn mức.')
        print('Đã chạy',run_all(limit=a.toi_da),'việc')
    elif a.cmd=='xem':
        with database() as db:r=get(db,a.so)
        show([r])
        print('Đạt khi:',r['accept'])
        f=RUNS/(r['run'] or '-')/'BAO-CAO.md'
        print(f.read_text(encoding='utf8') if f.is_file() else r['reason'] or 'Chưa chạy.')
        if r['advice']:print('Kết luận thảo luận:',r['advice'])
    elif a.cmd=='nhan':accept(a.so,a.phut,a.ghi_chu)
    elif a.cmd=='bo':drop(a.so,a.ly_do,a.phut)
    elif a.cmd=='muc-tieu':
        if a.them:goals.add(a.them,a.ket_qua,a.buoc)
        for g in goals.active():print(f"- {g['name']}: {g['result']}. Tiếp theo: {g['next']}")
    elif a.cmd=='lap-viec':
        print('Mục tiêu Active và tên dự án được gửi tới Google, dự phòng là Anthropic.')
        new=plan()
        if new:show([r for r in rows() if r['id'] in new])
        print('Duyệt bằng lệnh: duyet SỐ' if new else 'Không có việc mới phù hợp.')
    if a.cmd in ('bao-cao','chay'):print('\n'.join(summary()),'\nXem',RUNS/'BAO-CAO-DOI.html')
    if a.cmd not in ('ds','xem'):refresh()

def menu():
    print('TeamDesk · Đội agent. Gõ lệnh, ví dụ: ds, lap-viec, duyet 1 2, chay, xem 1. Gõ -h để xem hết, Enter để thoát.')
    show(rows("status NOT IN ('accepted','dropped')"))
    while line:=input('> ').strip():
        try:dispatch(shlex.split(line,posix=True))
        except SystemExit:pass
        except Exception as exc:print('Chưa làm được:',exc)

if __name__=='__main__':
    try:dispatch(sys.argv[1:]) if len(sys.argv)>1 else menu()
    except EOFError:pass
    except Exception as exc:
        print('Chưa làm được:',exc)
        sys.exit(1)
