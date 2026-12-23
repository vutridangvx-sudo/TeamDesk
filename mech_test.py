"""MechLens runtime tests precede the static acceptance vote."""
from gate import Path, HOME, gate, json, inspect, uuid
import os, subprocess, sys, time

def main():
    run=HOME/'runs'/uuid.uuid4().hex
    run.mkdir(parents=True)
    print(run,flush=True)
    state=run/'STATE.md'
    state.write_text('BLOCK - awaiting runtime checks')
    demo=HOME/'demo'
    root=demo/'www'
    spec=json.loads((HOME/'mech.json').read_text(encoding='utf-8-sig'))
    before=inspect(root,spec)
    samples=list((Path(os.environ.get('TEAMDESK_DWG','D:/cad/dev-v20/test'))).glob('*.dwg'))
    if not samples: raise ValueError('Missing samples')
    start=time.monotonic()
    with (run/'mobile.log').open('wb') as log:
        proc=subprocess.run(['node.exe',str(demo/'tests/full.cjs'),str(run)],
            env=dict(os.environ,PW=str(HOME/'node_modules/playwright')),
            stdout=log,stderr=subprocess.STDOUT,timeout=260)
    log=(run/'mobile.log').read_text(encoding='utf8')
    if proc.returncode or not all(f'[Mobile {i}/4]' in log for i in range(1,5)) or inspect(root,spec)!=before:
        print('BLOCK - see mobile.log')
        return 1
    state.write_text(f'Runtime PASS ({len(samples)} DWG inputs, {time.monotonic()-start:.1f}s). Static vote pending.')
    if sys.argv[1:]==['--local']:
        print('Runtime PASS only')
        return 0
    if not gate(root,spec,run/'static') or inspect(root,spec)!=before:
        state.write_text('BLOCK - see static/STATE.md and compare artifacts')
        return 1
    state.write_text('PASS - mobile simulation and static package checks only')
    return 0

if __name__=='__main__': sys.exit(main())


