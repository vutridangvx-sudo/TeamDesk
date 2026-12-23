import os,sys,shutil,subprocess,uuid,json,hashlib,time
from pathlib import Path
import lead,memory
from gate import HOME,write,require,inspect

def research(run):
    signature=memory.key([(run/'question.txt').read_text(encoding='utf8'),lead.load(HOME/'accounts.local.json')['gemini']])
    cached=memory.read(run,'web:'+signature)
    if cached:
        (run/'gemini.txt').write_text(cached,encoding='utf8')
        return
    cfg=lead.load(HOME/'accounts.local.json')
    env=dict(os.environ,TEAMDESK_GEMINI_EMAIL=cfg['gemini'])
    with (run/'brave.log').open('wb') as log:
        proc=subprocess.run([str(HOME/'.venv-brave/Scripts/python.exe'),'-X','utf8',str(HOME/'brave.py'),str(run/'question.txt'),str(run/'gemini.txt')],env=env,stdout=log,stderr=subprocess.STDOUT,timeout=210)
    require(proc.returncode==0 and (run/'gemini.txt').is_file(),'Brave blocked - see brave.log')

    memory.save(run,'web:'+signature,(run/'gemini.txt').read_text(encoding='utf8'))

def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def accept(run,root,mobile=False,baseline=None):
    spec=lead.load(run/'spec.json')
    require(root.is_dir() and root!=root.parent,'Invalid input root')
    if baseline is None and not mobile and os.environ.get('TEAMDESK_REFERENCE'):
        baseline=Path(os.environ['TEAMDESK_REFERENCE']).resolve(strict=True)
    source=root.resolve()
    root=run/'output'
    if root.exists():
        require(memory.read(run,'copied')==str(source),'Incomplete copy')
    elif mobile:
        shutil.copytree(source,root)
    else:
        root.mkdir()
        for c in spec['checks']:
            f=Path(c['file'])
            require(not f.anchor and '..' not in f.parts and ':' not in str(f) and (source/f).resolve().is_relative_to(source),'Unsafe path')
            if (source/f).is_file():
                (root/f).parent.mkdir(parents=True,exist_ok=True)
                shutil.copyfile(source/f,root/f)
    memory.save(run,'copied',str(source))
    state=run/'STATE.md'
    for index in range(int((run/'repairs.json').exists()),2):
        state.write_text(f'PENDING round {index}',encoding='utf8')
        stage=run/f'round-{index}'
        if stage.exists():
            shutil.copytree(stage,run/('interrupted-'+uuid.uuid4().hex[:8]))
        stage.mkdir(exist_ok=True)
        memory.save(run,'round',index)
        for f in ('leader.json','spec.json','gemini.txt'):shutil.copyfile(run/f,stage/f)
        try:
            lead.execute(stage,root,mobile)
        except Exception as exc:
            reason=str(exc)
            state.write_text('BLOCK '+reason,encoding='utf8')
            (stage/'STATE.md').write_text('BLOCK '+reason,encoding='utf8')
            missing=[c['file'] for c in spec['checks'] if not (root/c['file']).exists()]
            if index or (not baseline and not mobile) or (reason not in ('Static checks failed','Runtime failed','Veto') and reason not in missing):raise
            # Only the fixed check list is writable, only inside this run.
            if mobile and (not baseline or baseline.resolve()==source):
                build=Path('D:/cad/mechlens/tools/build.py')
                require(digest(build)=='1a622181ce3edef88a5a79c8d055d468b8297b76d10227c90d4b264f9d819932','Review changed build script')
                baseline=run/'rebuilt'
                subprocess.run([sys.executable,'-I',str(build),'--www',str(baseline)],check=True,timeout=120)
            good=inspect(baseline,spec)
            require(all(x['passed'] for x in good['results']),'Reference failed checks')
            changes=[]
            failed=set(missing)
            if (stage/'static.json').exists():
                failed.update(r['rule']['file'] for r in lead.load(stage/'static.json')['results'] if not r['passed'])
            for r in good['results']:
                f=r['rule']['file']
                if failed and f not in failed:continue
                dest=root/f
                old=digest(dest) if dest.exists() else None
                if old==r['sha256']:continue
                dest.parent.mkdir(exist_ok=True,parents=True)
                if old:
                    backup=stage/'backup'/f
                    backup.parent.mkdir(exist_ok=True,parents=True)
                    shutil.copyfile(dest,backup)
                shutil.copyfile(baseline/f,dest)
                require(digest(dest)==r['sha256'],'Repair copy mismatch')
                changes.append(dict(file=f,before=old,after=r['sha256']))
            require(changes,'No safe repair available')
            write(run/'repairs.json',dict(reason=reason,changes=changes))
            memory.save(run,'repair',changes)
            print('REPAIR',len(changes),flush=True)
            continue
        memory.remember(run,memory.key([str(source),spec]),lead.load(stage/'decision.json'))
        memory.save(run,'complete',dict(round=index,output=memory.fingerprint(root,spec)))
        state.write_text(f'PASS round {index}\n'+(stage/'STATE.md').read_text(encoding='utf8'),encoding='utf8')
        return

def main():
    import argparse
    parser=argparse.ArgumentParser()
    parser.add_argument('--fault-test',action='store_true')
    parser.add_argument('--project',type=Path)
    parser.add_argument('--spec',type=Path)
    parser.add_argument('--reference',type=Path)
    parser.add_argument('--resume')
    args=parser.parse_args()
    if args.resume:
        require(len(args.resume)==32 and args.resume.isalnum(),'Invalid run')
        run=HOME/'runs'/args.resume
        job=memory.read(run,'job')
        require(job,'No saved job')
        spec=job['spec']
        src=Path(job['source'])
        ref=Path(job['reference']) if job['reference'] else None
        mobile=job['mobile']
        require(memory.fingerprint(src,spec)==job['inputs'],'Inputs changed, start new run')
        done=memory.read(run,'complete')
        if done:
            require(done['output']==memory.fingerprint(run/'output',spec),'Output changed')
            print('Already complete',run)
            return
    else:
        run=HOME/'runs'/uuid.uuid4().hex
        mobile=not(args.project or args.spec)
        require(mobile or (args.project and args.spec and not args.fault_test),'Supply both --project and --spec')
        spec=lead.load(HOME/'mech.json' if mobile else args.spec)
        src=HOME/'demo/www' if mobile else args.project.resolve(strict=True)
        ref=HOME/'demo/www' if mobile else args.reference.resolve(strict=True) if args.reference else None
        if mobile:spec['runtime']='Chrome mobile emulation, DXF 60mm, DWG batch, mock PDF. Repair packaging once from a validated local reference before independent review.'
        if args.fault_test:
            copy=run/'fixture'
            shutil.copytree(src,copy)
            f=copy/'index.html'
            require(b'./main.js' in f.read_bytes(),'Fixture mismatch')
            f.write_bytes(f.read_bytes().replace(b'./main.js',b'./broken.js'))
            src=copy
        memory.save(run,'job',dict(spec=spec,source=str(src),reference=str(ref) if ref else None,mobile=mobile,inputs=memory.fingerprint(src,spec)))
    print(run,flush=True)
    try:
        if not (run/'question.txt').exists():
            lead.plan(run,spec,memory.key([str(src),spec]))
        require(lead.load(run/'spec.json')==spec and lead.load(run/'leader.json')==memory.read(run,'leader'),'Checkpoint mismatch')
        research(run)
        accept(run,src,mobile,ref)
    except Exception as exc:
        memory.save(run,'blocked',str(exc)[:300])
        if run.exists():(run/'STATE.md').write_text('BLOCK '+str(exc),encoding='utf8')
        raise
if __name__=='__main__':main()
