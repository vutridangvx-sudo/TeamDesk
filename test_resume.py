import os,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
import memory,resume

class ResumeChoice(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.home=Path(temp.name).resolve()
        for p in (patch.object(resume,'HOME',self.home),patch.object(memory,'BASE',self.home/'memory'),
                  patch.dict(os.environ,TEAMDESK_REVIEW_LIMIT='1',TEAMDESK_REFERENCE='')):
            p.start()
            self.addCleanup(p.stop)
        self.old=self.job('old')
        self.new=self.job('new')
    def job(self,name,reference=None):
        run=self.home/'runs'/name
        run.mkdir(parents=True)
        src=self.home/('src-'+name)
        src.mkdir()
        (src/'a').write_text('ok')
        spec=dict(goal='demo',checks=[dict(file='a')])
        memory.save(run,'job',dict(spec=spec,source=str(src),reference=reference,mobile=False,inputs=memory.fingerprint(src,spec)))
        return run
    def test_outage_stays_resumable(self):
        for reason in (None,'Brave blocked - see brave.log','Runtime failed'):
            with self.subTest(reason=reason):
                if reason:memory.save(self.new,'blocked',reason)
                self.assertEqual(resume.choose(),self.new)
    def test_dead_runs_are_skipped(self):
        for reason in ('Review budget exhausted: Codex','Veto','Static checks failed','a','No safe repair available'):
            with self.subTest(reason=reason):
                memory.save(self.new,'blocked',reason)
                self.assertEqual(resume.choose(),self.old)
    def test_changed_inputs_and_complete(self):
        (self.home/'src-new/a').write_text('changed')
        self.assertEqual(resume.choose(),self.old)
        memory.save(self.old,'complete',dict(round=0,output='x'))
        self.assertIsNone(resume.choose())
    def test_raised_budget(self):
        memory.save(self.new,'blocked','Review budget exhausted: Codex')
        with patch.dict(os.environ,TEAMDESK_REVIEW_LIMIT='2'):
            self.assertEqual(resume.choose(),self.new)
            (self.new/'Codex.second.used').write_text('')
            self.assertEqual(resume.choose(),self.old)
    def test_unused_repair(self):
        run=self.job('ref','reference')
        memory.save(run,'blocked','a')
        self.assertEqual(resume.choose(),run)
        (run/'repairs.json').write_text('{}')
        self.assertEqual(resume.choose(),self.new)
    def test_main_launches_choice(self):
        with patch.object(resume.subprocess,'call',return_value=3) as call:
            self.assertEqual(resume.main(),3)
        self.assertEqual(call.call_args.args[0][-2:],['--resume','new'])

if __name__=='__main__':unittest.main()
