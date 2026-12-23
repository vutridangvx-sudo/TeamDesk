import unittest, tempfile, sys
from unittest.mock import patch
import unattended as app
import memory,lead
from pathlib import Path
from gate import write
class Resume(unittest.TestCase):
    def test_restart(self):
        with tempfile.TemporaryDirectory() as tmp:
            home=Path(tmp).resolve()
            src=home/'src'
            src.mkdir()
            (src/'a').write_text('valid')
            write(home/'input.json',dict(goal='demo',checks=[dict(file='a',has=['valid'])]))
            write(home/'accounts.local.json',{'gemini':'test'})
            calls=[]
            def ai(name,job,data):
                calls.append(name)
                if 'You lead' in job:return {k:'test' for k in 'goal required optional Codex Claude Gemini criteria budget reuse'.split()}
                if name=='Antigravity':
                    if calls.count(name)==2:raise RuntimeError('simulated outage')
                    return dict(vote='PASS',decision='test',lesson='saved',remove='none')
                return dict(vote='PASS',critique='x'*20,evidence='x'*20,lesson='x'*20)
            def browser(args,**kwargs):
                Path(args[-1]).write_text('Two public recommendations. '*6)
                return type('Result',(),{'returncode':0})
            with patch.object(app,'HOME',home),patch.object(memory,'BASE',home/'memory'),patch.object(lead,'request',ai),patch.object(app.subprocess,'run',side_effect=browser) as web:
                with patch.object(sys,'argv',['auto','--project',str(src),'--spec',str(home/'input.json')]):
                    self.assertRaisesRegex(RuntimeError,'simulated outage',app.main)
                run=next((home/'runs').iterdir())
                with patch.object(sys,'argv',['auto','--resume',run.name]):
                    app.main()
                    app.main()
                self.assertEqual(calls.count('Claude'),1)
                self.assertEqual(calls.count('Codex'),1)
                self.assertEqual(web.call_count,1)
                self.assertTrue((run/'STATE.md').read_text().startswith('PASS'))
                self.assertTrue(memory.lessons(memory.key([str(src),lead.load(home/'input.json')])))
