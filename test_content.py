import json,tempfile,unittest
from pathlib import Path
import content

KIND=dict(label='thử',guide='viết',min_words=5,max_words=60,headings=['Nguồn'],min_links=2,banned=['là một AI'])
TEXT='# Bài\n\nmột hai ba bốn năm\n\n## Nguồn\n\n- https://a.vn/x\n- https://b.vn/y.\n'
OK=dict(vote='PASS',evidence='đoạn một nêu đủ ý',blockers=[],suggestions=[])
NO=dict(vote='BLOCK',evidence='đoạn một còn thiếu',blockers=['thiếu số liệu'],suggestions=[])

class Content(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.base=Path(temp.name)
        self.prompts=[]
    def go(self,texts=(TEXT,),votes=(OK,),name='x',check=lambda u:'mở được',kind='thu',early=(OK,)*3,down=(),kinds=None,**kw):
        texts,votes,early=list(texts),list(votes),list(early)
        def call(who,prompt,timeout,web=False):
            self.prompts.append((who,prompt,web))
            if who in down:raise ValueError('hết hạn mức')
            if prompt.startswith('Bạn làm việc'):return dict(markdown=texts.pop(0))
            return early.pop(0) if who=='Antigravity' else votes.pop(0)
        return content.run_content(kind,'viết bài','đủ ý',self.base/name,call,check,kinds or dict(thu=KIND),**kw)
    def test_success(self):
        r=self.go()
        self.assertEqual(r['status'],'REVIEW',r['reason'])
        self.assertTrue((self.base/'x/KET-QUA.md').read_text(encoding='utf8').startswith('# Bài'))
        self.assertEqual(list(r['links']),['https://a.vn/x','https://b.vn/y'])
        self.assertEqual([(p[0],p[2]) for p in self.prompts],[('Claude',True),('Antigravity',False),('Codex',False)])
    def test_fix_after_check_and_veto(self):
        r=self.go(('ngắn',TEXT,TEXT),(NO,OK))
        self.assertEqual((r['status'],r['calls']),('REVIEW',dict(Antigravity=1,Codex=2,Claude=3)))
        self.assertIn('Thiếu mục',self.prompts[1][1])
        self.assertIn('thiếu số liệu',self.prompts[4][1])
    def test_reviewer_gets_measured_facts_and_earlier_blockers(self):
        data=lambda p:json.loads(p[1].split(' DATA ')[-1])
        self.go((TEXT,TEXT),(NO,OK))
        first,second=data(self.prompts[2]),data(self.prompts[5])
        self.assertEqual((first['measured']['words'],first['earlier']),(content.count_words(TEXT),[]))
        self.assertIn('so với measured.words',self.prompts[1][1])
        self.assertIn('thiếu số liệu',second['earlier'][0])
        self.assertNotIn('lần sửa bản previous',self.prompts[0][1])
        self.assertIn('lần sửa bản previous',self.prompts[3][1])
    def test_continues_from_last_draft(self):
        data=lambda p:json.loads(p[1].split(' DATA ')[-1])
        self.go(draft='bản cũ',feedback='Hết lượt sửa. sai bước 4')
        self.assertEqual((data(self.prompts[0])['previous'],data(self.prompts[0])['feedback']),('bản cũ','Hết lượt sửa. sai bước 4'))
        self.assertEqual(data(self.prompts[1])['earlier'],['Hết lượt sửa. sai bước 4'])
    def offline(self,**kw):
        return self.go(kinds=dict(thu=dict(KIND,min_links=0)),**kw)
    def test_antigravity_writes_and_filters_before_codex(self):
        r=self.offline(texts=(TEXT,TEXT),early=(NO,OK))
        self.assertEqual((r['status'],r['doer'],r['calls']),('REVIEW','Antigravity',dict(Antigravity=4,Codex=1,Claude=0)))
        self.assertIn('thiếu số liệu',self.prompts[2][1])
    def test_last_attempt_always_gets_independent_review(self):
        r=self.offline(texts=(TEXT,)*3,early=(NO,NO))
        self.assertEqual((r['status'],r['calls']),('REVIEW',dict(Antigravity=5,Codex=1,Claude=0)))
    def test_provider_fallbacks_keep_writer_and_judge_apart(self):
        r=self.offline(down=('Antigravity',))
        self.assertEqual((r['status'],r['doer'],r['attempts'][0]['judge']),('REVIEW','Claude','Codex'))
        r=self.offline(down=('Codex',),name='y')
        self.assertEqual((r['status'],r['doer'],r['attempts'][0]['judge']),('REVIEW','Antigravity','Claude'))
        self.assertIn('chuyển người khác',' '.join(r['notes']))
        self.assertEqual(self.offline(down=('Antigravity','Codex'),name='z')['status'],'BLOCK')
    def test_bad_early_review_is_not_a_pass(self):
        r=self.offline(early=({'vote':'PASS'},),votes=(NO,)*3,texts=(TEXT,)*3,fixes=0)
        self.assertEqual(r['status'],'BLOCK')
        r=self.offline(early=({'vote':'PASS'},),name='y')
        self.assertEqual((r['status'],r['calls']['Codex']),('REVIEW',1))
        self.assertIn('Bỏ qua soát trước',' '.join(r['notes']))
    def test_limit_and_bad_answers(self):
        r=self.go(('ngắn',)*3)
        self.assertEqual((r['status'],r['calls']['Codex']),('BLOCK',0))
        self.assertFalse((self.base/'x/KET-QUA.md').exists())
        self.assertEqual(self.go(votes=({'vote':'PASS'},),name='y')['status'],'BLOCK')
        self.assertIn('loại việc',self.go(name='z',kind='khac')['reason'])
    def test_rules(self):
        bad=lambda text,check=lambda u:'mở được':' '.join(content.inspect_text(text,KIND,check)[0])
        self.assertEqual(bad(TEXT),'')
        self.assertIn('không được dùng',bad(TEXT+'Tôi là một AI'))
        self.assertIn('hỏng',bad(TEXT,lambda u:'hỏng'))
        self.assertIn('nguồn https',bad(TEXT.replace('b.vn','a.vn')))
        self.assertIn('nguồn https',bad(TEXT,lambda u:'không xác minh'))
    def test_word_count_skips_bare_marks(self):
        self.assertEqual(content.count_words('— Dạ, có 2 cái.\n\n---\n\n# Hết'),5)
    def test_private_addresses_refused(self):
        for u in ('https://127.0.0.1/','https://localhost/','https://192.168.1.1/','http://example.com/'):
            with self.subTest(u=u):self.assertEqual(content.check_link(u),'hỏng')
    def test_shipped_kinds(self):
        self.assertEqual(set(content.load_kinds()),{'nghien-cuu','truyen','kich-ban-video'})

if __name__=='__main__':unittest.main()
