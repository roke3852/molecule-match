#!/usr/bin/env python3
"""Exam P 讀書架：唯一的原始碼是 exam-p/（GitHub 版，直接可用）。
這支程式從它產生另外兩個版本：
  --claude DIR   Claude App 版（雲端自動載入講義；pdf/ 已在 Artifact 上，不在 repo）
  --single FILE  單一 HTML 檔（所有程式與函式庫內嵌，可離線、可放任何資料夾）
標記：<!--@pub-->…<!--@/pub--> 只留在公開版；<!--@claude …@/claude--> 與 /*@claude …@/claude*/ 只在 Claude 版啟用。"""
import os,re,sys,json,shutil,subprocess,tempfile
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SRC=os.path.join(ROOT,'exam-p')
def rd(p):return open(p,encoding='utf8').read()
def claude_html(h):
    h=re.sub(r'<!--@pub-->.*?<!--@/pub-->','',h,flags=re.S)
    h=re.sub(r'<!--@claude (.*?) @/claude-->',r'\1',h,flags=re.S)
    h=re.sub(r'/\*@claude (.*?) @/claude\*/',r'\1',h,flags=re.S)
    return h
def build_claude(out):
    os.makedirs(out,exist_ok=True)
    for r,_,fs in os.walk(SRC):
        for f in fs:
            rel=os.path.relpath(os.path.join(r,f),SRC)
            if rel in('README.md',):continue
            d=os.path.join(out,rel);os.makedirs(os.path.dirname(d),exist_ok=True);shutil.copy2(os.path.join(r,f),d)
    open(os.path.join(out,'index.html'),'w',encoding='utf8').write(claude_html(rd(os.path.join(SRC,'index.html'))))
def libs():
    t=os.environ.get('EXAMP_LIBS') or tempfile.mkdtemp()
    need={'jszip':('jszip@3.10.1','package/dist/jszip.min.js'),'pdf':('pdfjs-dist@3.11.174','package/build/pdf.min.js'),'worker':('pdfjs-dist@3.11.174','package/build/pdf.worker.min.js')}
    out={}
    for k,(pkg,path) in need.items():
        d=os.path.join(t,pkg.replace('@','-'))
        if not os.path.exists(os.path.join(d,path)):
            os.makedirs(d,exist_ok=True);tgz=subprocess.check_output(['npm','pack',pkg,'--silent'],cwd=d).decode().strip().splitlines()[-1]
            subprocess.check_call(['tar','xzf',tgz],cwd=d)
        out[k]=os.path.join(d,path)
    return out
def build_single(outf):
    L=libs();h=re.sub(r'<!--@claude .*? @/claude-->','',rd(os.path.join(SRC,'index.html')),flags=re.S)
    h=re.sub(r'<!--@pub--><script>/\*offline\*/.*?</script><!--@/pub-->','',h,flags=re.S)
    h=re.sub(r'<!--@/?pub-->','',h)
    F={}
    for r,_,fs in os.walk(SRC):
        for f in fs:
            rel=os.path.relpath(os.path.join(r,f),SRC).replace(os.sep,'/')
            if rel.endswith(('.js','.json')):F[rel]=rd(os.path.join(r,f))
    js=lambda s:s.replace('</script','<\\/script').replace('<!--','<\\!--')
    for u in ['jszip/3.10.1/jszip.min.js','pdf.js/3.11.174/pdf.min.js','pdf.js/3.11.174/pdf.worker.min.js']:
        pat=re.compile(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/'+re.escape(u)+'"></script>\n?');assert pat.search(h),u;h=pat.sub('',h)
    icon=rd(os.path.join(SRC,'icon.svg')).strip().replace('"',"'").replace('<','%3C').replace('>','%3E').replace('#','%23')
    h=h.replace('<link rel="icon" href="icon.svg" type="image/svg+xml">','<link rel="icon" href="data:image/svg+xml,'+icon+'">')
    hook=("<script>(function(){var F=JSON.parse(document.getElementById('__fx').textContent),C={},base=location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,'');"
     "function rel(u){try{u=new URL(String(u),location.href).href.replace(/[?#].*$/,'')}catch(e){return ''}return u.indexOf(base)===0?u.slice(base.length):''}"
     "var d=Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype,'src');Object.defineProperty(HTMLScriptElement.prototype,'src',{configurable:true,get:d.get,set:function(v){var k=rel(v);if(k&&F[k]!=null){if(!C[k])C[k]=URL.createObjectURL(new Blob([F[k]],{type:'text/javascript'}));d.set.call(this,C[k])}else d.set.call(this,v)}});"
     "var of=window.fetch;window.fetch=function(u,o){var k=rel(u);if(k&&F[k]!=null)return Promise.resolve(new Response(F[k],{status:200,headers:{'Content-Type':/\\.json$/.test(k)?'application/json':'text/javascript'}}));return of.apply(this,arguments)};})();</script>\n")
    inj='<script type="application/json" id="__fx">'+js(json.dumps(F,ensure_ascii=False))+'</script>\n'+hook+''.join('<script>'+js(rd(L[k]))+'</script>\n' for k in ('jszip','pdf','worker'))
    i=h.index('<script');h=h[:i]+inj+h[i:]
    open(outf,'w',encoding='utf8').write(h);print(outf,round(os.path.getsize(outf)/1e6,2),'MB')
a=sys.argv[1:]
if '--claude' in a:build_claude(a[a.index('--claude')+1])
if '--single' in a:build_single(a[a.index('--single')+1])
if not a:print(__doc__)
