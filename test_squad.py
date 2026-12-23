import json,os,subprocess,sys,tempfile,time,unittest
from pathlib import Path
from unittest.mock import patch
import squad

GOOD=dict(vote='PASS',evidence='app.py dòng 1 đúng yêu cầu',blockers=[],suggestions=['đặt tên rõ hơn'])
BAD=dict(vote='BLOCK',evidence='app.py dòng 1 còn thiếu',blockers=['thiếu trường hợp biên'],suggestions=[])

class Squad(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.addCleanup(temp.cleanup)
        self.base=Path(temp.name).resolve()
        self.repo=self.base/'repo'
        self.repo.mkdir()
        self.g('init','-q','-b','main')
        self.g('config','user.name','t')
        self.g('config','user.email','t@localhost')
        (self.repo/'app.py').write_text('value=1\n')
        # Test cố ý để lại tệp rác để chắc rằng nó không lọt vào nhánh.
        (self.repo/'check.py').write_text("import app,pathlib\npathlib.Path('rac.txt').write_text('x')\nassert app.value in (1,2)\n")
        self.g('add','.')
        self.g('commit','-qm','init')
        self.project=dict(path=str(self.repo),share=True,test=[sys.executable,'check.py'],fixes=2,minutes=2)
        self.prompts=[]
        self.reviews=[]
    def g(self,*a):
        return subprocess.run(['git','-C',str(self.repo),*a],check=True,capture_output=True,encoding='utf8').stdout
    def go(self,values=('value=2\n',),votes=(GOOD,),name='x',edit=None,down=(),**kw):
        values,votes=list(values),list(votes)
        def implement(who,prompt,work,timeout):
            self.prompts.append(prompt)
            if who in down:raise ValueError('hết hạn mức')
            if edit:edit(work)
            else:(work/'app.py').write_text(values.pop(0))
            return 'xong'
        def review(who,prompt):
            self.reviews.append(prompt)
            self.reviewer=who
            v=votes.pop(0)
            if isinstance(v,Exception):raise v
            return v
        state=self.g('rev-parse','HEAD'),self.g('status','--porcelain')
        r=squad.run_task(self.project,'Đổi giá trị','value bằng 2',self.base/'runs'/name,self.base/'work'/name,{n:(lambda *a,n=n:implement(n,*a)) for n in ('Codex','Claude')},review,**kw)
        self.assertEqual((self.g('rev-parse','HEAD'),self.g('status','--porcelain')),state)
        self.assertEqual((self.repo/'app.py').read_text(),'value=1\n')
        self.report=(self.base/'runs'/name/'BAO-CAO.md').read_text(encoding='utf8')
        return r
    def test_success(self):
        r=self.go()
        self.assertEqual(r['status'],'REVIEW',r['reason'])
        self.assertEqual(self.g('show',r['branch']+':app.py'),'value=2\n')
        self.assertEqual(self.g('diff','--name-only','main',r['branch']).split(),['app.py'])
        self.assertFalse((self.base/'work/x').exists())
        self.assertIn('git -C',self.report)
        self.assertIn('+value=2',self.reviews[0])
    def test_failed_test_then_fixed(self):
        r=self.go(('value=9\n','value=2\n'))
        self.assertEqual((r['status'],r['calls']),('REVIEW',dict(Codex=2,Claude=1)))
        self.assertIn('AssertionError',self.prompts[1])
    def test_veto_then_fixed(self):
        r=self.go(('value=2\n','value=2 # ok\n'),(BAD,GOOD))
        self.assertEqual(r['status'],'REVIEW')
        self.assertIn('thiếu trường hợp biên',self.prompts[1])
    def test_limits(self):
        r=self.go(('value=9\n',)*3)
        self.assertEqual((r['status'],r['calls']),('BLOCK',dict(Codex=3,Claude=0)))
        self.assertIn('Hết lượt sửa',self.report)
        self.assertTrue((self.base/'work/x').exists())
        self.assertEqual(self.go(('value=2\n',)*3,(BAD,)*3,'y')['calls'],dict(Codex=3,Claude=3))
    def test_no_change_blocks(self):
        r=self.go(('value=1\n',)*3)
        self.assertEqual((r['status'],r['branch'],r['worktree']),('BLOCK',None,None))
        self.assertNotIn('agent/',self.g('branch','--list'))
        self.assertFalse(self.reviews)
    def test_swaps_provider_once(self):
        r=self.go(down=('Codex',))
        self.assertEqual((r['status'],r['doer'],self.reviewer),('REVIEW','Claude','Codex'))
        self.assertIn('chuyển sang Claude',self.report)
        self.assertEqual(self.go(down=('Codex','Claude'),name='y')['status'],'BLOCK')
        self.assertEqual(self.go(down=('Codex',),name='z',doer='Codex')['calls'],dict(Codex=1,Claude=0))
    def test_undeletable_junk_stays_out_of_branch(self):
        real=squad.git
        def stuck(root,*a):
            if a[0]=='clean':raise ValueError('Git lỗi: Directory not empty')
            return real(root,*a)
        with patch.object(squad,'git',stuck):r=self.go(('value=9\n','value=2\n'))
        self.assertEqual(r['status'],'REVIEW',r['reason'])
        self.assertEqual(self.g('diff','--name-only','main',r['branch']).split(),['app.py'])
        self.assertIn('tệp tạm',self.report)
    def test_advice_reaches_agent(self):
        self.go(advice='đừng đổi tên hàm')
        self.assertIn('đừng đổi tên hàm',self.prompts[0])
    def test_ai_errors_block(self):
        self.assertIn('hết hạn mức',self.go(votes=(ValueError('hết hạn mức'),))['reason'])
        for i,v in enumerate(('Login required',dict(vote='PASS'),dict(GOOD,blockers=['lỗi']))):
            with self.subTest(v=v):self.assertEqual(self.go(votes=(v,),name=str(i))['status'],'BLOCK')
    def test_secrets_never_reach_reviewer(self):
        for i,(name,text) in enumerate((('.env','A=1'),('app.py','k="ghp_'+'a'*36+'"'))):
            with self.subTest(name=name):
                r=self.go(name=str(i),edit=lambda w:(w/name).write_text(text))
                self.assertIn('bí mật',r['reason'])
        self.assertFalse(self.reviews)
    def test_agent_commit_blocks(self):
        def edit(w):
            (w/'app.py').write_text('value=2\n')
            subprocess.run(['git','-C',str(w),'commit','-qam','x'],check=True)
        self.assertIn('đổi commit',self.go(edit=edit)['reason'])
    def test_preflight(self):
        self.project['test']=[sys.executable,'-c','raise SystemExit(1)']
        self.assertIn('Test gốc',self.go()['reason'])
        (self.repo/'new.txt').write_text('x')
        self.assertIn('chưa commit',self.go(name='y')['reason'])
        self.assertFalse(self.prompts)
    def test_timeout(self):
        start=time.monotonic()
        with self.assertRaisesRegex(ValueError,'Quá thời gian'):
            squad.execute([sys.executable,'-c','import time;time.sleep(60)'],self.base,1)
        self.assertLess(time.monotonic()-start,20)
        self.project['minutes']=0.00001
        self.assertIn('hời gian',self.go()['reason'])
    def test_temp_folder_removed_even_when_stuck(self):
        work=self.base/'work/x'
        work.mkdir(parents=True)
        (self.base/'node_modules/@openai/codex/bin').mkdir(parents=True)
        (self.base/'node_modules/@openai/codex/bin/codex.js').write_text('')
        tmp=squad.temp_of(work)
        def run(result):
            def fake(args,cwd,timeout,env=None,stdin=None):
                self.assertEqual(env['TEMP'],str(tmp))
                (tmp/'nhanh').mkdir()
                (tmp/'nhanh/a.txt').write_text('x')
                (tmp/'b.txt').write_text('x')
                if isinstance(result,Exception):raise result
                return result
            with patch.object(squad.shutil,'which',lambda n:str(self.base/n)),patch.object(squad,'execute',fake):return squad.codex('p',work,5)
        run((0,'sandbox: workspace-write\n'))
        self.assertFalse(tmp.exists())
        for bad in ((1,'lỗi'),ValueError('Quá thời gian')):
            with self.subTest(bad=bad),self.assertRaises(ValueError):run(bad)
            self.assertFalse(tmp.exists())
        # Windows không xóa được tệp đang mở: phần còn lại vẫn được dọn và không báo lỗi.
        def held(args,cwd,timeout,env=None,stdin=None):
            (tmp/'a.txt').write_text('x')
            (tmp/'z.txt').write_text('x')
            f=(tmp/'giu.txt').open('w')
            self.addCleanup(f.close)
            return 0,'sandbox: workspace-write\n'
        with patch.object(squad.shutil,'which',lambda n:str(self.base/n)),patch.object(squad,'execute',held):squad.codex('p',work,5)
        self.assertEqual([f.name for f in tmp.iterdir()],['giu.txt'])
        self.assertTrue(work.is_dir())
    def test_stuck_temp_folder_is_reported(self):
        r=self.go(edit=lambda w:((w/'app.py').write_text('value=2\n'),squad.temp_of(w).mkdir()))
        self.assertEqual(r['status'],'REVIEW',r['reason'])
        self.assertIn('Còn thư mục tạm',self.report)
    def test_project_file_and_env(self):
        f=self.base/'p.json'
        f.write_text(json.dumps(dict(a=dict(self.project,share=False),b=dict(self.project,test=[]),c=self.project)))
        for n in 'abz':
            with self.subTest(n=n):self.assertRaises(ValueError,squad.load_project,n,f)
        self.assertTrue(squad.load_project('c',f))
        with patch.dict(os.environ,MY_API_KEY='x',PLAIN='y'):
            env=squad.clean_env()
        self.assertNotIn('MY_API_KEY',env)
        self.assertEqual(env['PLAIN'],'y')
    def test_secret_names(self):
        for n in ('.env','a/.env.local','k.pem','accounts.local.json'):self.assertTrue(squad.SECRET_FILE.search(n),n)
        for n in ('.env.example','env.py','keyboard.py','tests/test_key.py'):self.assertFalse(squad.SECRET_FILE.search(n),n)

if __name__=='__main__':unittest.main()
