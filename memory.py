"""Durable project memory. Only approved public notes reach Gemini."""
from pathlib import Path
import json,hashlib,sqlite3,time,contextlib
BASE=Path(__file__).resolve().parent/'memory'
def key(data):
    return hashlib.sha256(json.dumps(data,sort_keys=True,ensure_ascii=False).encode()).hexdigest()
@contextlib.contextmanager
def database():
    BASE.mkdir(exist_ok=True)
    with contextlib.closing(sqlite3.connect(BASE/'team.sqlite',timeout=12)) as db:
        with db:
            db.execute('CREATE TABLE IF NOT EXISTS journal (id INTEGER PRIMARY KEY, stamp INTEGER, run TEXT, step TEXT, body TEXT)')
            yield db

def save(run,step,data):
    with database() as db:
        db.execute('INSERT INTO journal(stamp,run,step,body) VALUES (?,?,?,?)',(int(time.time()),str(run),step,json.dumps(data,ensure_ascii=False)))
def read(run,step):
    with database() as db:
        row=db.execute('SELECT body FROM journal WHERE run=? AND step=? ORDER BY id DESC LIMIT 1',(str(run),step)).fetchone()
        return json.loads(row[0]) if row else None
def public():
    return (Path(__file__).parent/'SHARED.md').read_text(encoding='utf-8-sig')
def lessons(project):
    with database() as db:
        rows=db.execute("SELECT body FROM journal WHERE step=? ORDER BY id DESC LIMIT 3",('lesson:'+project,)).fetchall()
        return [json.loads(row[0]) for row in rows]
def remember(run,project,final):
    save(run,'lesson:'+project,{k:final[k][:600] for k in ('lesson','remove')})
def fingerprint(root,spec):
    records=[]
    for c in spec['checks']:
        p=(root/c['file']).resolve()
        if not p.is_relative_to(root) or ':' in c['file'] or (p.exists() and p.stat().st_size>64000000):
            raise ValueError('Unsafe input')
        records.append(hashlib.sha256(p.read_bytes()).hexdigest() if p.is_file() else None)
    return key(records)

