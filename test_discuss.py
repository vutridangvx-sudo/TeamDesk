import tempfile,threading,unittest
from pathlib import Path
from discuss import discuss

class Discuss(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.base=Path(temp.name)
        self.calls=[]
        self.lock=threading.Lock()
    def run_with(self,name='x',choices=None,down=(),bad_chair=(),deadlock=False,options=(),**kw):
        def ai(who,prompt):
            kind='chair' if 'Bạn là chủ tọa' in prompt else 'second' if '"others"' in prompt else 'first'
            with self.lock:self.calls.append((who,kind,prompt))
            if who in down or (who,kind) in down:raise TimeoutError('offline')
            if kind=='chair':
                if who in bad_chair:return {'status':'DECIDED'}
                return dict(status='DEADLOCK' if deadlock else 'DECIDED',decision='chốt',disagreements=['còn lệch'],tests=['chạy thử'],
                            choices=['A','B'] if deadlock else [],choice=options[0] if options else None)
            return dict(position='ý của '+who,reason='lý do',test='đo',choice=(choices or {}).get(who),critique='thiếu số liệu',changed=False)
        return discuss('Nên chọn gì?',self.base/name,options,ai,**kw)
    def kinds(self):return [k for _,k,_ in self.calls]
    def test_two_rounds(self):
        r=self.run_with()
        self.assertEqual((r['calls'],len(self.calls),sum(r['by'].values()),r['by']['Claude']),(7,7,7,2))
        self.assertEqual(sorted(self.kinds()),['chair']+['first']*3+['second']*3)
        self.assertFalse(any('ý của' in p for _,k,p in self.calls if k=='first'))
        self.assertIn('ý của Claude',(self.base/'x/BIEN-BAN.md').read_text(encoding='utf8'))
    def test_early_agreement(self):
        r=self.run_with(options=('A','B'),choices=dict(Codex='A',Claude='A',Antigravity='A'))
        self.assertEqual(r['calls'],4)
        self.assertNotIn('second',self.kinds())
    def test_disagreement_goes_to_round_two(self):
        self.run_with(options=('A','B'),choices=dict(Codex='A',Claude='B',Antigravity='A'))
        self.assertEqual(self.kinds().count('second'),3)
    def test_deadlock(self):
        self.assertEqual(self.run_with(deadlock=True)['status'],'DEADLOCK')
        self.assertIn('Cần bạn quyết định',(self.base/'x/KET-LUAN.md').read_text(encoding='utf8'))
    def test_missing_members(self):
        r=self.run_with(down=('Claude',),turn=1)
        self.assertEqual(sorted(r['members']),['Antigravity','Codex'])
        self.assertNotEqual(r['chair'],'Claude')
        self.assertTrue(any('Claude' in n for n in r['notes']))
        with self.assertRaisesRegex(ValueError,'hai AI'):self.run_with('y',down=('Claude','Codex'))
        self.assertTrue((self.base/'y/STATE.md').read_text(encoding='utf8').startswith('BLOCK'))
    def test_invalid_choice_is_not_counted(self):
        r=self.run_with(options=('A','B'),choices=dict(Codex='A',Claude='A',Antigravity='C'))
        self.assertNotIn('Antigravity',r['members'])
    def test_call_limit(self):
        self.assertEqual(self.run_with(max_calls=5)['calls'],4)
        self.assertNotIn('second',self.kinds())
        self.calls.clear()
        with self.assertRaisesRegex(ValueError,'kết luận'):self.run_with('z',bad_chair=('Codex','Claude','Antigravity'))
        self.assertEqual(len(self.calls),7)
    def test_chair_rotates_and_falls_back(self):
        self.assertEqual(self.run_with(turn=1)['chair'],'Claude')
        r=self.run_with('y',turn=1,bad_chair=('Claude',),options=('A','B'),choices=dict(Codex='A',Claude='A',Antigravity='A'))
        self.assertEqual((r['chair'],r['calls']),('Antigravity',5))

if __name__=='__main__':unittest.main()
