import os, ssl, time, threading, smtplib, re
from email.message import EmailMessage
from datetime import date
from fastapi import APIRouter, Request, HTTPException

router=APIRouter()
hits=[]
lock=threading.Lock()
origins={'https://chat.justiceoncall.ca','http://localhost:5173','http://127.0.0.1:5173'}

@router.post('/api/v1/professional-request')
def submit(data:dict,request:Request):
    if request.headers.get('origin') not in origins:
        raise HTTPException(403)
    if set(data)!=set('service size stage person contact due'.split()) or any(
        not isinstance(x,str) or len(x)>150 or not x.isprintable() for x in data.values()):
        raise HTTPException(400)
    if data['service'] not in ('Document review','Drafting and correspondence','Research and comparisons','Records and timelines','Document assembly','Other administrative support'):
        raise HTTPException(400)
    if data['size'] not in ('Unsure','1–5 pages','6–20 pages','21+ pages') or data['stage'] not in ('Notes or ideas','Existing draft','Multiple records','New project'):
        raise HTTPException(400)
    if not data['person'].strip() or len(data['person'])>80 or not re.fullmatch(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}",data['contact']):
        raise HTTPException(400)
    if data['due']:
        try: date.fromisoformat(data['due'])
        except ValueError: raise HTTPException(400)
    env=os.environ
    user=env.get('SMTP_USERNAME') or env.get('SMTP_USER') or env.get('SMTP_FROM_EMAIL')
    pwd=env.get('SMTP_PASSWORD') or env.get('SMTP_PASS')
    target=env.get('CONTACT_RECIPIENT')
    if not all((user,pwd,target)): raise HTTPException(503)
    with lock:
        now=time.monotonic()
        hits[:]=[t for t in hits if t>now-3600]
        if len(hits)>=20 or sum(t>now-60 for t in hits)>=3: raise HTTPException(429)
        hits.append(now)
    try:
        msg=EmailMessage()
        msg['From']=env.get('SMTP_FROM_EMAIL') or user
        msg['To']=target
        msg['Reply-To']=data['contact']
        msg['Subject']='Justice On Call | '+data['service']
        msg.set_content('\n'.join(k.title()+': '+data[k] for k in ('person','contact','service','stage','size','due')))
        port=int(env.get('SMTP_PORT','587'))
        ctx=ssl.create_default_context()
        host=env.get('SMTP_HOST','smtp.gmail.com')
        with (smtplib.SMTP_SSL(host,port,timeout=12,context=ctx) if port==465 else smtplib.SMTP(host,port,timeout=12)) as smtp:
            if port!=465: smtp.starttls(context=ctx)
            smtp.login(user,pwd)
            smtp.send_message(msg)
    except Exception:
        raise HTTPException(502,detail='Request could not be sent') from None
    return {'sent':True}
