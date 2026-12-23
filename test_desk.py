import json,sqlite3,subprocess,sys,tempfile,threading,time,unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch
import desk,goals

DONE=lambda **k:dict(dict(status='REVIEW',reason='đủ bằng chứng',calls=dict(Codex=1,Claude=1),files=[],notes=[]),**k)
STAR='# Tầm nhìn\n\n### Active (tối đa 3)\n| Tên | File | Mục tiêu | Bước |\n| :--- | :--- | :--- | :--- |\n| Ra mắt A | `a.md` | 10 người dùng | Viết trang |\n\n### Incubating\n| Tên | x | y | z |\n| :--- | :--- | :--- | :--- |\n| Khác | — | — | — |\n'

class Base(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.addCleanup(temp.cleanup)
        self.base=Path(temp.name).resolve()
        self.brain=self.base/'brain'
        self.brain.mkdir()
        (self.brain/'01-north-star.md').write_text(STAR,encoding='utf8')
        (self.brain/'02-handoff.md').write_text('# Bàn giao\n\nghi chú riêng\n',encoding='utf8')
        for p in (patch.object(desk,'DB',self.base/'desk.sqlite'),patch.object(desk,'RUNS',self.base/'runs'),patch.object(desk,'WORK',self.base/'work'),
                  patch.object(goals,'BRAIN',self.brain),patch.object(desk.squad,'load_project',lambda n:dict(path=str(self.base/n)))):
            p.start()
            self.addCleanup(p.stop)
    def fill(self,*projects):
        return [desk.add('ma',p,f'việc {i}','đạt') for i,p in enumerate(projects)]
    def status(self,n):return desk.rows('id=?',(n,))[0]['status']

class Queue(Base):
    def test_limits_while_running(self):
        self.fill(*'aabbccaabc')
        lock=threading.Lock();now=[];peak=[];seen=[]
        def work(row):
            with lock:
                now.append(row['project']);seen.append(row['id']);peak.append(len(now))
                self.assertEqual(len(set(now)),len(now))
            time.sleep(.03)
            with lock:now.remove(row['project'])
            return DONE()
        self.assertEqual(desk.run_all(work),10)
        self.assertEqual((max(peak),sorted(seen)),(2,list(range(1,11))))
        self.assertEqual({r['status'] for r in desk.rows()},{'review'})
    def test_parallel_claims_and_constraints(self):
        self.fill(*'aabbccaabc')
        with ThreadPoolExecutor(8) as pool:got=[r for r in pool.map(lambda _:desk.claim(),range(16)) if r]
        self.assertEqual(len(got),2)
        self.assertEqual(len({r['project'] for r in got}),2)
        with desk.database() as db:
            for sql in ("UPDATE tasks SET status='running',slot=1 WHERE id=9","UPDATE tasks SET status='running',slot=3 WHERE id=9","UPDATE tasks SET status='running' WHERE id=9"):
                with self.subTest(sql=sql),self.assertRaises(sqlite3.IntegrityError):db.execute(sql)
    def test_second_runner_refused_and_lock_freed_on_kill(self):
        code="import desk,time\nfrom pathlib import Path\ndesk.DB=Path(r'%s')\nwith desk.single_runner():\n print('giu',flush=True)\n time.sleep(60)"%desk.DB
        p=subprocess.Popen([sys.executable,'-X','utf8','-c',code],stdout=subprocess.PIPE,cwd=Path(desk.__file__).parent)
        try:
            self.assertEqual(p.stdout.readline().strip(),b'giu')
            with self.assertRaisesRegex(ValueError,'cửa sổ khác'):desk.run_all(lambda r:DONE())
        finally:
            p.kill();p.wait();p.stdout.close()
        self.assertEqual(desk.run_all(lambda r:DONE()),0)
    def test_interrupted_before_result(self):
        n,=self.fill('a')
        desk.claim()
        ran=[]
        desk.run_all(lambda r:ran.append(r['starts']) or DONE())
        self.assertEqual((ran,self.status(n)),([2],'review'))
    def test_killed_process_resumes_once(self):
        n,m=self.fill('a','a')
        code=("import desk,time\nfrom pathlib import Path\ndesk.DB=Path(r'%s');desk.RUNS=Path(r'%s')\n"
              "def work(r):\n print('lam',flush=True)\n time.sleep(60)\ndesk.run_all(work)")%(desk.DB,desk.RUNS)
        p=subprocess.Popen([sys.executable,'-X','utf8','-c',code],stdout=subprocess.PIPE,cwd=Path(desk.__file__).parent)
        try:
            while p.stdout.readline().strip()!=b'lam':self.assertIsNone(p.poll())
        finally:
            p.kill();p.wait();p.stdout.close()
        self.assertEqual(self.status(n),'running')
        ran=[]
        desk.run_all(lambda r:ran.append(r['id']) or DONE())
        self.assertEqual((ran,self.status(n),self.status(m)),([n,m],'review','review'))
        with desk.database() as db:self.assertEqual(db.execute('PRAGMA integrity_check').fetchone()[0],'ok')
    def test_route(self):
        for text,kind in (('Tim hieu thi truong app','nghien-cuu'),('Viết chương 3 truyện','truyen'),('Làm video YouTube về núi','kich-ban-video')):
            with self.subTest(text=text):self.assertEqual(desk.route(text),kind)
        for text in ('làm cái gì đó','so sánh video'):
            with self.subTest(text=text),self.assertRaisesRegex(ValueError,'Chưa rõ'):desk.route(text)
        n=desk.add('auto','a','sửa lỗi','đạt')
        self.assertEqual(desk.rows('id=?',(n,))[0]['kind'],'ma')
    def test_interrupted_twice_waits_for_user(self):
        n,=self.fill('a')
        desk.claim();desk.recover();desk.claim();desk.recover()
        self.assertEqual(self.status(n),'blocked')
        desk.move(n,('blocked',),'approved',starts=0)
        self.assertEqual(desk.run_all(lambda r:DONE()),1)
    def test_interrupted_after_result_is_not_repeated(self):
        a,b=self.fill('a','b')
        ra,rb=desk.claim(),desk.claim()
        f=self.base/'runs'/ra['run'];f.mkdir(parents=True)
        (f/'report.json').write_text(json.dumps(DONE()),encoding='utf8')
        f=self.base/'runs'/rb['run'];f.mkdir(parents=True)
        (f/'start.json').write_text(json.dumps(dict(branch='agent/x',base='old',worktree='w',project='p')),encoding='utf8')
        with patch.object(desk.squad,'git',lambda *a:'new\n'):
            self.assertEqual(desk.run_all(lambda r:self.fail('làm trùng')),0)
        self.assertEqual((self.status(a),self.status(b)),('review','review'))
        self.assertEqual(json.loads(desk.rows('id=?',(b,))[0]['report'])['commit'],'new')
    def test_errors_do_not_stop_the_team(self):
        a,b=self.fill('a','b')
        def work(row):
            if row['id']==a:raise RuntimeError('hỏng')
            return DONE()
        desk.run_all(work)
        self.assertEqual((self.status(a),self.status(b)),('blocked','review'))
    def test_discussion_once_then_advice_used(self):
        n,=self.fill('a')
        talks=[]
        stuck=lambda r:DONE(status='BLOCK',reason='Hết lượt sửa. test hỏng')
        talk=lambda r,rep:talks.append(1) or ('đổi hướng','KL.md')
        desk.run_all(stuck,talk)
        row=desk.rows()[0]
        self.assertEqual((row['status'],row['advice'],talks),('blocked','đổi hướng',[1]))
        self.assertIn('đổi hướng',desk.lessons(row))
        desk.move(n,('blocked',),'approved',starts=0)
        desk.run_all(stuck,talk)
        self.assertEqual(talks,[1])
        m,=self.fill('b')
        desk.run_all(lambda r:DONE(status='BLOCK',reason='hết hạn mức'),talk)
        self.assertEqual(talks,[1])
    def test_retry_continues_last_blocked_draft(self):
        row=dict(id=2)
        self.assertEqual(desk.last_draft(row),{})
        for name,reason in (('viec-2-1-a','Hết lượt sửa. sai'),('viec-22-1-b','Hết lượt sửa. của việc khác'),('viec-2-1-a-hop',None)):
            f=desk.RUNS/name;f.mkdir(parents=True)
            if reason:
                for i in (1,3):(f/f'ban-{i}.md').write_text(f'{name} bản {i}',encoding='utf8')
                (f/'report.json').write_text(json.dumps(dict(reason=reason)),encoding='utf8')
        self.assertEqual(desk.last_draft(row),dict(draft='viec-2-1-a bản 3',feedback='Hết lượt sửa. sai'))
        (desk.RUNS/'viec-2-1-a/report.json').write_text(json.dumps(dict(reason='Hết thời gian')),encoding='utf8')
        self.assertEqual(desk.last_draft(row),{})
    def test_calls_add_up_over_discussion_and_retries(self):
        n,=self.fill('a')
        stuck=lambda r:DONE(status='BLOCK',reason='Hết lượt sửa. test hỏng')
        said=dict(decision='đổi hướng',tests=['đo'],by=dict(Codex=3,Claude=2))
        with patch.object(desk.discuss,'discuss',lambda *a,**k:said):desk.run_all(stuck)
        self.assertEqual(desk.metrics(desk.rows())['calls'],dict(Codex=4,Claude=3))
        desk.move(n,('blocked',),'approved',starts=0)
        desk.run_all(lambda r:DONE())
        self.assertEqual(desk.metrics(desk.rows())['calls'],dict(Codex=5,Claude=4))
    def test_code_never_discussed_with_google(self):
        seen=[]
        def said(*a,members,**k):
            seen.append(members)
            return dict(decision='x',tests=[],by={})
        with patch.object(desk.discuss,'discuss',said):
            for kind in ('ma','truyen'):desk.talk(dict(id=1,run='r',kind=kind,task='t',accept='a'),dict(reason='Hết lượt sửa'))
        self.assertEqual(seen,[('Codex','Claude'),('Antigravity','Codex')])
    def test_duplicate_refused(self):
        self.fill('a')
        with self.assertRaisesRegex(ValueError,'đã có'):self.fill('a')
    def test_accept_needs_real_merge(self):
        n,=self.fill('a')
        desk.run_all(lambda r:DONE(branch='agent/x',commit='c'))
        with patch.object(desk.squad,'git',lambda *a:'agent/x\n'),self.assertRaisesRegex(ValueError,'chưa được gộp'):desk.accept(n,3)
        with patch.object(desk.squad,'git',lambda *a:'agent/x\nmain\n'):desk.accept(n,3)
        self.assertEqual(self.status(n),'accepted')
    def test_metrics_and_page(self):
        for i in range(10):
            desk.add('truyen','',f'<b>{i}</b>','đạt')
        desk.run_all(lambda r:DONE())
        for i in range(1,11):
            if i<=5:desk.accept(i,4)
            else:desk.drop(i,'không hợp',2)
        m=desk.metrics(desk.rows())
        self.assertEqual((m['decided'],m['accepted'],m['minutes'],m['per_task'],m['warn']),(10,5,3.0,2.0,True))
        desk.summary()
        self.assertNotIn('<b>0',(self.base/'runs/BAO-CAO-DOI.html').read_text(encoding='utf8'))

class Goals(Base):
    IDEA=dict(goal='Ra mắt A',project='',kind='nghien-cuu',task='khảo sát',accept='đủ 3 nguồn')
    def test_active_and_limit(self):
        self.assertEqual([g['name'] for g in goals.active()],['Ra mắt A'])
        goals.add('B | b','5 video','quay')
        goals.add('C','x','y')
        self.assertEqual([g['name'] for g in goals.active()],['Ra mắt A','B / b','C'])
        with self.assertRaisesRegex(ValueError,'đủ 3'):goals.add('D','x','y')
        self.assertIn('| Khác |',(self.brain/'01-north-star.md').read_text(encoding='utf8'))
    def test_proposals_wait_for_approval(self):
        sent=[]
        def call(who,prompt):
            sent.append((who,prompt))
            return dict(tasks=[dict(self.IDEA,task=f'việc {i}') for i in range(9)]+[dict(self.IDEA,kind='ma',project='la'),dict(self.IDEA,goal='bịa'),'x'])
        with patch.object(desk,'HOME',self.base):
            (self.base/'projects.json').write_text('{}')
            self.assertEqual(len(desk.plan(call)),5)
            self.assertEqual(desk.run_all(lambda r:self.fail('chưa duyệt')),0)
            self.assertEqual(desk.plan(call),[])
        self.assertEqual({r['status'] for r in desk.rows()},{'proposed'})
        self.assertEqual(len(sent),1)
        self.assertNotIn('ghi chú riêng',sent[0][1])
    def test_planner_falls_back(self):
        def call(who,prompt):
            if who=='Antigravity':raise TimeoutError()
            return dict(tasks=[self.IDEA])
        self.assertEqual(len(goals.propose(goals.active(),[],['nghien-cuu'],{},call)),1)
    def test_handoff_keeps_user_text(self):
        for w in ('một','hai'):goals.handoff([w],[],build=False)
        t=(self.brain/'02-handoff.md').read_text(encoding='utf8')
        self.assertTrue(t.startswith('# Bàn giao\n\nghi chú riêng'))
        self.assertEqual((t.count(goals.START),'- một' in t,'- hai' in t),(1,False,True))

if __name__=='__main__':unittest.main()
