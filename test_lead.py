from lead import *
import unittest,tempfile
from unittest.mock import patch

class TestLead(unittest.TestCase):
    def test_permissions(self):
        src=HOME/'runs/pilot4'
        for mode in ('ok','veto','empty','change'):
            with self.subTest(mode=mode),tempfile.TemporaryDirectory() as tmp:
                run=Path(tmp).resolve()
                for f in ('spec.json','leader.json','gemini.txt'): shutil.copy(src/f,run/f)
                if mode=='empty': (run/'gemini.txt').write_text('')
                def fake(n,job,data):
                    if n=='Antigravity':
                        if mode=='change': data['evidence']['results'][0]['bytes']=0
                        return dict(vote='PASS',decision='test',lesson='test',remove='test')
                    return dict(vote='BLOCK' if mode=='veto' and n=='Claude' else 'PASS',critique='x'*12,evidence='x'*12,lesson='x'*12)
                with patch('lead.request',fake),patch.object(memory,'BASE',run/'memory'):
                    if mode=='ok': execute(run,HOME/'demo/www')
                    else: self.assertRaises(ValueError,execute,run,HOME/'demo/www')
import shutil
