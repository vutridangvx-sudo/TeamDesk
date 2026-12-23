"""TeamDesk desktop connector for a signed-in Brave session."""
import os, sys, re, time, uuid, subprocess, json
from pathlib import Path
from pywinauto import Desktop
import win32gui

def win32handles():
    handles=[]
    win32gui.EnumWindows(lambda h,_: handles.append(h),None)
    return handles

def wait(fn,seconds,reason):
    end=time.monotonic()+seconds
    while time.monotonic()<end:
        value=fn()
        if value: return value
        time.sleep(.75)
    raise RuntimeError(reason)

def research(q):
    exe=Path(os.environ['ProgramFiles'])/'BraveSoftware/Brave-Browser/Application/brave.exe'
    desk=Desktop(backend='uia')
    print('Starting Brave',flush=True)
    old=set(win32handles())
    print('Window inventory ready',flush=True)
    subprocess.Popen([str(exe),'--new-window','https://gemini.google.com/u/1/app'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,stdin=subprocess.DEVNULL)
    def new():
        for h in win32handles():
            if h not in old and 'gemini' in win32gui.GetWindowText(h).lower() and win32gui.GetClassName(h)=='Chrome_WidgetWin_1':
                return desk.window(handle=h).wrapper_object()
    w=wait(new,25,'No new Brave Gemini window')
    print('Gemini window ready',flush=True)
    def page():
        for d in w.descendants(control_type='Document'):
            try: url=d.iface_value.CurrentValue
            except Exception: continue
            if re.match(r'^https://gemini\.google\.com/u/1/app(?:[/?#]|$)',url):return d
    d=wait(page,20,'Gemini origin unavailable')
    print('Origin confirmed',flush=True)
    email=os.environ.get('TEAMDESK_GEMINI_EMAIL','').lower().strip()
    if not re.fullmatch(r'[a-z0-9._+-]+@gmail\.com',email):raise RuntimeError('Missing Gemini identity')
    def verified():
        doc=page()
        if not doc:return False
        for link in doc.descendants(control_type='Hyperlink'):
            name=link.window_text().lower()
            if ('google account' in name or 'tài khoản google' in name) and '('+email+')' in name:return True
        return False
    wait(verified,25,'Wrong or unverified Gemini account')
    print('Account verified',flush=True)
    def editor():
        return next((e for e in d.descendants(control_type='Edit') if e.is_visible() and e.is_enabled() and 'gemini' in e.window_text().lower()),None)
    box=wait(editor,25,'Gemini editor missing')
    token='TD'+uuid.uuid4().hex[:10]
    prompt=' '.join(q.split())+' Give two specific recommendations in Vietnamese, at least 80 characters. Start your answer with '+token+'A and end with '+token+'Z.'
    print('Editor ready',flush=True)
    if not verified():raise RuntimeError('Account changed')
    box.iface_value.SetValue(prompt)
    def send_button():
        doc=page()
        if doc:
            return next((btn for btn in doc.descendants(control_type='Button') if re.match(r'^(gửi|send|submit)(\s|$)',btn.window_text(),re.I) and btn.is_enabled()),None)
    send=wait(send_button,12,'No send button')
    if not verified() or token not in box.iface_value.CurrentValue:raise RuntimeError('Prompt or account changed')
    send.invoke()
    print('Submitted',flush=True)
    def answer():
        doc=page()
        if not doc:return
        texts=[el.window_text() for el in doc.descendants(control_type='Text')]
        s=' '.join(texts)
        print('Reading',len(s),s.count(token),flush=True)
        for r in reversed(re.findall(token+'A(.*?)'+token+'Z',s,re.S)):
            if 80<len(r.strip())<8000 and not re.search('encountering an error|quota exceeded|try again later',r,re.I):
                return r.strip()
    result=wait(answer,100,'No valid tagged reply')
    if not verified():raise RuntimeError('Account changed')
    print(json.dumps(dict(provider='Gemini Web',browser='Brave',reference=token,length=len(result))),flush=True)
    return result

if __name__=='__main__':
    source,target=map(Path,sys.argv[1:])
    q=source.read_text(encoding='utf-8-sig')
    if not 0<len(q)<4000 or target.exists(): raise ValueError('Invalid input or existing reply')
    result=research(q)
    with target.open('x',encoding='utf8') as f:f.write(result)



