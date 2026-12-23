from pathlib import Path
import subprocess as sp, tempfile, shutil, json, re, os

SECRET_ENV=re.compile(r'KEY|TOKEN|SECRET|PASSWORD|PASSWD|CREDENTIAL',re.I)

def clean_env(extra=None):
    """Bỏ biến giống khóa để CLI dùng gói thuê bao và mã con không đọc được khóa."""
    env={k:v for k,v in os.environ.items() if not SECRET_ENV.search(k)}
    return {**env,'PYTHONDONTWRITEBYTECODE':'1','PYTHONIOENCODING':'utf-8',**(extra or {})}

def ask(name, prompt, timeout=180, web=False):
    if web and name!='Claude': raise ValueError('Chỉ Claude được cấu hình tra cứu web')
    with tempfile.TemporaryDirectory() as tmp:
        if name == 'Codex':
            js=Path(shutil.which('codex.cmd')).parent/'node_modules/@openai/codex/bin/codex.js'
            args=[shutil.which('node.exe'),str(js),'exec','--ignore-user-config','-c','forced_login_method=chatgpt','--skip-git-repo-check','--ephemeral','--disable','shell_tool','--disable','plugins','--sandbox','read-only','-']
        elif name == 'Claude':
            args=[shutil.which('claude.exe'),'-p','--restricted','--tools','WebSearch,WebFetch' if web else '',*(['--allowedTools','WebSearch,WebFetch'] if web else []),'--strict-mcp-config','--disallowedTools','mcp__*','--max-turns','30' if web else '1','--no-session-persistence','--output-format','json']
        else:
            settings=Path(tmp)/'settings.json'
            settings.write_text(json.dumps(dict(useG1Credits=False,modelProvider='',toolPermission='strict',allowNonWorkspaceAccess=False)))
            args=[shutil.which('agy.exe'),'--mode','plan','--settings',str(settings),'--sandbox','--disable-slash-commands','--input-format','stream-json','--output-format','stream-json']
            prompt=json.dumps(dict(event='user',message=dict(content=prompt)))+'\n'
        p=sp.Popen(args,cwd=tmp,stdin=sp.PIPE,stdout=sp.PIPE,stderr=sp.PIPE,encoding='utf8',errors='replace',env=clean_env())
        try:
            out,err=p.communicate(prompt,timeout=timeout)
        except (sp.TimeoutExpired,KeyboardInterrupt):
            sp.run(['taskkill.exe','/PID',str(p.pid),'/T','/F'],capture_output=True)
            p.kill()
            raise
        if p.returncode:
            raise ValueError((err or out)[-400:])
        if name=='Claude':
            d=json.loads(out)
            if d.get('is_error') is not False or d.get('subtype')!='success':
                raise ValueError(str(d.get('result'))[:200])
            out=d['result']
        if name=='Antigravity':
            d,=[v['result'] for v in map(json.loads,filter(str.strip,out.splitlines())) if v.get('event')=='result']
            if d['status']!='SUCCESS': raise ValueError(str(d['status']))
            out=d['response']
        return json.loads(re.sub(r'(?i)^\x60{3}(?:json)?\s*|\s*\x60{3}$','',out.strip()))
