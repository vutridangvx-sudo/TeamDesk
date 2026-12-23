import unittest,tempfile
from unittest.mock import patch
from unattended import *

class Repair(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.path=Path(temp.name).resolve()
        isolated=patch.object(memory,'BASE',self.path/'memory')
        isolated.start()
        self.addCleanup(isolated.stop)
        self.src=self.path/'input'
        self.ref=self.path/'reference'
        self.run=self.path/'run'
        for p in (self.src,self.ref,self.run):p.mkdir()
        (self.src/'a').write_text('defect')
        (self.ref/'a').write_text('correct')
        write(self.run/'spec.json',dict(goal='text marker',checks=[dict(file='a',has=['correct'])]))
        write(self.run/'leader.json',{})
        (self.run/'gemini.txt').write_text('Sample response. '*10)
    def fake(self,name,job,data):
        if name=='Antigravity':return dict(vote='PASS',decision='ok',lesson='ok',remove='ok')
        return dict(vote='PASS',critique='x'*20,evidence='x'*20,lesson='x'*20)
    def test_restore(self):
        with patch('lead.request',self.fake):
            accept(self.run,self.src,False,self.ref)
        self.assertEqual((self.src/'a').read_text(),'defect')
        self.assertEqual((self.run/'output/a').read_text(),'correct')
        self.assertTrue((self.run/'STATE.md').read_text().startswith('PASS round 1'))
    def test_restore_missing_nested(self):
        (self.ref/'sub').mkdir()
        (self.ref/'sub/a').write_text('correct')
        write(self.run/'spec.json',dict(goal='text marker',checks=[dict(file='sub/a',has=['correct'])]))
        with patch('lead.request',self.fake):
            accept(self.run,self.src,False,self.ref)
        self.assertEqual((self.run/'output/sub/a').read_text(),'correct')
        self.assertFalse((self.src/'sub').exists())
    def test_no_reference(self):
        with patch('lead.request',side_effect=AssertionError):
            self.assertRaises(ValueError,accept,self.run,self.src)
    def test_bad_reference(self):
        self.assertRaises(ValueError,accept,self.run,self.src,False,self.src)
    def test_quota(self):
        with patch.dict(os.environ,TEAMDESK_REVIEW_LIMIT='1'):
            lead.charge(self.run,'Claude')
            self.assertRaises(ValueError,lead.charge,self.run,'Claude')
    def test_veto(self):
        (self.src/'a').write_text('correct but old')
        def vote(n,j,d):
            r=self.fake(n,j,d)
            if n=='Claude' and not (self.run/'repairs.json').exists():r['vote']='BLOCK'
            return r
        with patch.dict(os.environ,TEAMDESK_REVIEW_LIMIT='2'),patch('lead.request',vote):
            accept(self.run,self.src,False,self.ref)
        self.assertTrue((self.run/'Claude.second.used').exists())
