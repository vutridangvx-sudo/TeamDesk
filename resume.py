"""Resume the newest automatic run that can still make progress."""
from pathlib import Path
import os,subprocess,sys
import memory
from gate import HOME

FINAL=('No safe repair available','Reference failed checks','Incomplete copy','Checkpoint mismatch')
REPAIRABLE=('Static checks failed','Veto')

def stuck(run):
    """Return why resuming cannot help, or None. Outages and timeouts stay resumable."""
    job=memory.read(run,'job')
    spec=job['spec']
    try:
        if memory.fingerprint(Path(job['source']),spec)!=job['inputs']:return 'Inputs changed'
    except (OSError,ValueError) as exc:
        return 'Inputs unreadable: '+str(exc)
    reason=memory.read(run,'blocked')
    if not reason:return None
    if reason in FINAL:return reason
    if reason.startswith('Review budget exhausted: '):
        name=reason.split(': ',1)[1]
        raised=os.environ.get('TEAMDESK_REVIEW_LIMIT','1')=='2'
        return None if raised and not (run/(name+'.second.used')).exists() else reason
    if reason in REPAIRABLE or reason in [c['file'] for c in spec['checks']]:
        reference=job['mobile'] or job['reference'] or os.environ.get('TEAMDESK_REFERENCE')
        return None if reference and not (run/'repairs.json').exists() else reason
    return None

def choose():
    with memory.database() as db:
        jobs=list(db.execute("SELECT run FROM journal WHERE step='job' ORDER BY id DESC"))
    for (item,) in jobs:
        run=HOME/'runs'/item.rsplit(chr(92),1)[-1]
        if str(run)!=item or not run.exists() or memory.read(run,'complete'):continue
        reason=stuck(run)
        if not reason:return run
        print('Bỏ qua',run.name,'-',reason,flush=True)

def main():
    run=choose()
    if run:
        return subprocess.call([sys.executable,'-X','utf8',str(HOME/'unattended.py'),'--resume',run.name])
    print('Không có phiên tự động cần tiếp tục.')
    return 0

if __name__=='__main__':sys.exit(main())
