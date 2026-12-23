import tempfile, unittest
from gate import *

class GateTest(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root=Path(tmp.name).resolve()
        self.file=self.root/'a'
        self.file.write_text('ok')
        self.spec=dict(goal='demo',checks=[dict(file='a',has=['ok'])])
    def run_case(self,mode):
        def fake(n,p):
            if mode=='offline': raise TimeoutError('offline')
            if mode=='login': return 'Login required'
            if 'suitability' in p:
                return dict(coverage=5,integrity=6,limitations=7,finding='Static marker found in a.')
            if mode=='mutation' and n=='Claude': self.file.write_text('ok modified')
            return dict(vote='BLOCK' if mode=='veto' and n=='Codex' else 'PASS',
                reason='Check passed for a',peers={} if mode=='missing' else {i:'Specific critique' for i in AI if i!=n})
        return gate(self.root,self.spec,self.root/mode,fake)
    def test_states(self):
        for mode in ['ok','veto','offline','login','missing','mutation']:
            with self.subTest(mode=mode): self.assertEqual(self.run_case(mode),mode=='ok')
    def test_input(self):
        for i,c in enumerate([dict(file='../a'),dict(file='a',min=3),dict(file='a',wasm=True),dict(file='a',absent=['ok']),dict(file='a',unknown=1)]):
            self.spec['checks']=[c]
            self.assertFalse(self.run_case(str(i)))
