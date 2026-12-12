/*!
 * note-ball 筆記浮球 v1.0（Jim Lu）
 * 任何 app 加一行 <script src="../kit/note-ball.js" data-app="應用代號"></script> 就會出現一顆浮球。
 * 按下去：寫筆記、問 AI（只有 Claude App 版有）、存檔、回頭看。
 * 全部畫在 Shadow DOM 裡，不會動到宿主 app 的 CSS／DOM。
 * 進階設定：NoteBall.init({app, title, context(), key(), onGoto(note), theme:'auto|dark|light', hidden:false})
 */
(function(){
if(window.NoteBall)return;
const sc=document.currentScript,A=sc&&sc.dataset||{};
const O={app:A.app||location.pathname.replace(/[^\w]+/g,'_'),title:A.title||document.title||'筆記',theme:A.theme||'auto',
  context:null,key:null,onGoto:null,store:null,hidden:false,lang:A.lang||'zh'};
const SK=()=>'nb:'+O.app,PK=()=>'nbpos:'+O.app;
let notes=[],hist=[],host,root,SM=null,cloud=null,open=false,scope='page',busy=0,lastAns='';
const $=s=>root.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const curKey=()=>{try{return String(O.key?O.key():(location.hash||'')||'main')}catch(e){return'main'}};
const curCtx=()=>{try{let c=O.context?O.context():'';if(!c)c=(document.body.innerText||'').replace(/\n{2,}/g,'\n').slice(0,1500);return String(c).slice(0,2000)}catch(e){return''}};
/* ---------- 儲存：本機 localStorage，Claude App 版再多一份雲端 ---------- */
function loadLocal(){try{notes=JSON.parse(localStorage.getItem(SK())||'[]')}catch(e){notes=[]}}
function save(){try{localStorage.setItem(SK(),JSON.stringify(notes))}catch(e){}
  if(cloud){clearTimeout(save._t);save._t=setTimeout(()=>{try{cloud.set({notes:JSON.stringify(notes),t:Date.now()}).catch(()=>{})}catch(e){}},800)}}
async function initCloud(){try{if(!window.claude||!claude.use)return;
  const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;
  const id=await user.id();if(!id)return;const d=db.collection('data/users/'+id).doc('nb_'+O.app);
  const sn=await Promise.race([d.get(),new Promise((_,r)=>setTimeout(r,8000))]);if(sn.metadata&&sn.metadata.fromCache)return;
  if(sn.exists){try{const r=JSON.parse(sn.data().notes||'[]'),m=new Map();notes.concat(r).forEach(n=>{const o=m.get(n.id);if(!o||(n.at||0)>(o.at||0))m.set(n.id,n)});notes=[...m.values()].filter(n=>!n.del||1);}catch(e){}}
  cloud=d;save();draw()}catch(e){}}
async function initSample(){try{if(window.claude&&claude.use)SM=await claude.use('sample')}catch(e){}hint()}
/* ---------- AI ---------- */
function prompt(kind,q){const c=curCtx(),old=notes.filter(n=>n.key===curKey()).map(n=>n.t).join('；').slice(0,400);
  const head='【App】'+O.title+'\n【目前畫面】\n'+c+(old?'\n【他之前在這裡寫的筆記】'+old:'');
  if(kind==='polish')return head+'\n\n請把下面這段話整理成一則清楚的筆記：保留原意、用繁體中文、2 到 4 句內。如果它是問題，仍保持問題的寫法，不要替他回答。只輸出整理後的文字。\n\n'+q;
  return head+'\n\n請用繁體中文簡短回答他的問題（先給結論，再用 2 到 4 句說明，必要時舉一個小例子）。他有財會背景、記性不好，請用比喻或圖像幫助記憶。\n\n問題：'+q}
async function ai(kind){const ta=$('#ta'),q=ta.value.trim();if(!q){toast('先寫點東西');return}
  const p=prompt(kind,q);
  if(!SM){try{await navigator.clipboard.writeText(p);toast('網頁版沒有內建 AI：提示詞已複製，貼給 Claude 就行')}catch(e){toast('複製失敗，請改用 Claude App 版')}return}
  if(busy)return;busy=1;setBusy(1);
  try{if(kind==='polish'){const r=await SM(p,{cache:false,modelTier:'quick'});const t=String(r.text||'').trim();if(t)ta.value=t}
    else{const box=$('#ans');box.hidden=false;$('#aq').textContent='問：'+q;const ab=$('#ab');ab.textContent='…';let full='';
      const r=await SM(p,{cache:false,modelTier:'default',onText:({text})=>{full=text;ab.innerHTML=fm(text)}});full=String(r.text||full).trim();ab.innerHTML=fm(full);lastAns=full;hist.push({k:curKey(),q,a:full});box.scrollIntoView({block:'nearest'})}
  }catch(e){toast('AI 暫時沒回應，再試一次')}
  busy=0;setBusy(0)}
const fm=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
function setBusy(b){root.querySelectorAll('.act').forEach(x=>x.disabled=!!b)}
function hint(){const h=$('#hint');if(h)h.textContent=SM?'AI 會參考你現在看的畫面。':'網頁版沒有內建 AI：按「問 AI」會複製提示詞，貼給 Claude 就行。'}
/* ---------- 筆記 ---------- */
function add(t,extra){t=String(t||'').trim();if(!t)return;notes.unshift(Object.assign({id:uid(),key:curKey(),h:(O.heading?O.heading():'')||'',t,at:Date.now()},extra||{}));save();draw()}
function del(id){notes=notes.filter(n=>n.id!==id);save();draw()}
function draw(){const L=$('#list');if(!L)return;const k=curKey();
  const rows=notes.filter(n=>scope==='all'||n.key===k);
  $('#cnt').textContent=notes.length?String(notes.length):'';$('#ball .n').textContent=notes.filter(n=>n.key===k).length||'';
  L.innerHTML=rows.length?rows.map(n=>`<div class="nt" data-id="${n.id}"><div class="m"><span>${esc(new Date(n.at).toLocaleDateString('zh-TW',{month:'numeric',day:'numeric'}))}${scope==='all'&&n.h?'・'+esc(n.h):''}</span>${O.onGoto&&n.key!==k?'<button data-go="'+n.id+'">前往</button>':''}<button data-cp="${n.id}">複製</button><button data-del="${n.id}">刪除</button></div><div class="t">${esc(n.t).replace(/\n/g,'<br>')}</div></div>`).join(''):'<p class="em">'+(scope==='all'?'還沒有任何筆記。':'這一頁還沒有筆記。')+'</p>';
  root.querySelectorAll('.tb button').forEach(b=>b.classList.toggle('on',b.dataset.sc===scope))}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('on'),2600)}
function show(on){open=on;$('#panel').classList.toggle('on',on);$('#ball').style.display=on?'none':'';if(on){draw();setTimeout(()=>{const ta=$('#ta');ta&&ta.focus&&0},0)}}
/* ---------- UI ---------- */
const CSS=`:host{all:initial}*{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC",sans-serif}
.w{--bg:#fff;--fg:#1d2425;--mut:#6b7678;--ln:#d9dfe0;--ac:#4f8a8b;--ac2:#e6f0f0;--card:#f4f6f6}
.w.dark{--bg:#1a2123;--fg:#e6ecec;--mut:#93a1a3;--ln:#33403f;--ac:#6ba7a8;--ac2:#243234;--card:#222b2d}
@media(prefers-color-scheme:dark){.w.auto{--bg:#1a2123;--fg:#e6ecec;--mut:#93a1a3;--ln:#33403f;--ac:#6ba7a8;--ac2:#243234;--card:#222b2d}}
#ball{position:fixed;z-index:2147483000;width:48px;height:48px;border-radius:50%;background:var(--ac);color:#fff;border:0;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(0,0,0,.28);touch-action:none;cursor:pointer;padding:0;opacity:.92}
#ball svg{width:24px;height:24px;stroke:#fff;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#ball .n{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:var(--bg);color:var(--ac);font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 4px;border:1px solid var(--ac)}
#ball .n:empty{display:none}
#panel{position:fixed;z-index:2147483001;left:0;right:0;bottom:0;max-height:82vh;display:none;flex-direction:column;background:var(--bg);color:var(--fg);border-radius:16px 16px 0 0;border-top:1px solid var(--ln);box-shadow:0 -6px 24px rgba(0,0,0,.28);padding:10px 14px calc(12px + env(safe-area-inset-bottom));max-width:720px;margin:0 auto}
#panel.on{display:flex}
.hd{display:flex;align-items:center;gap:8px;margin-bottom:8px}.hd b{font-size:15px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
button{font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--ln);border-radius:9px;padding:7px 11px;font-size:13px;cursor:pointer}
button.on,button.pri{background:var(--ac);color:#fff;border-color:var(--ac)}button:disabled{opacity:.45}
.sc{overflow:auto;-webkit-overflow-scrolling:touch;min-height:0;flex:1}
textarea{width:100%;min-height:76px;max-height:30vh;resize:vertical;font:inherit;font-size:15px;line-height:1.5;color:var(--fg);background:var(--card);border:1px solid var(--ln);border-radius:10px;padding:9px 10px}
.bt{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}
.hint{font-size:12px;color:var(--mut);margin:0 0 6px}
#ans{border:1.5px solid var(--ac);border-radius:12px;padding:10px;margin:8px 0;background:var(--ac2)}
#ans .r{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--mut)}#ans .r span{flex:1}
#ab{font-size:15px;line-height:1.6;margin:6px 0}
.tb{display:flex;gap:6px;margin:10px 0 6px}
.nt{border:1px solid var(--ln);background:var(--card);border-radius:10px;padding:8px 10px;margin-bottom:7px}
.nt .m{display:flex;gap:6px;font-size:12px;color:var(--mut);align-items:center}.nt .m span{flex:1}
.nt .m button{padding:2px 8px;font-size:12px}.nt .t{font-size:15px;line-height:1.55;margin-top:4px;word-break:break-word}
.em{color:var(--mut);font-size:13px;text-align:center;margin:14px 0}
#toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#222;color:#fff;font-size:13px;padding:8px 14px;border-radius:18px;opacity:0;pointer-events:none;transition:opacity .2s;z-index:2147483002;max-width:86vw;text-align:center}#toast.on{opacity:1}`;
const IC='<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>';
function build(){host=document.createElement('div');host.id='note-ball-host';document.body.appendChild(host);
  root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>${CSS}</style><div class="w ${O.theme}"><button id="ball" aria-label="筆記">${IC}<span class="n"></span></button>
  <div id="panel"><div class="hd"><b>${esc(O.title)}・筆記<small id="cnt" style="color:var(--mut);font-weight:400;margin-left:6px"></small></b><button id="x">收起</button></div>
  <div class="sc"><textarea id="ta" placeholder="寫筆記，或直接問 AI：這裡哪裡不懂？"></textarea>
  <p class="hint" id="hint"></p>
  <div class="bt"><button class="act" id="bask">問 AI</button><button class="act" id="bpol">AI 修飾</button><button class="pri" id="bsave">存檔</button></div>
  <div id="ans" hidden><div class="r"><span id="aq"></span><button id="asave">存成筆記</button><button id="aclr">清除</button></div><div id="ab"></div></div>
  <div class="tb"><button data-sc="page">這一頁</button><button data-sc="all">全部</button><button id="cpall" style="margin-left:auto">複製全部</button></div>
  <div id="list"></div></div></div><div id="toast"></div></div>`;
  hint();
  const ball=$('#ball');let pos={};try{pos=JSON.parse(localStorage.getItem(PK())||'{}')}catch(e){}
  const place=()=>{const W=innerWidth,H=innerHeight;let x=pos.x==null?W-62:pos.x,y=pos.y==null?H-150:pos.y;x=Math.max(6,Math.min(W-54,x));y=Math.max(6,Math.min(H-54,y));ball.style.left=x+'px';ball.style.top=y+'px';pos={x,y}};place();addEventListener('resize',place);
  let d=null,moved=0;ball.addEventListener('pointerdown',e=>{d={x:e.clientX-pos.x,y:e.clientY-pos.y,sx:e.clientX,sy:e.clientY};moved=0;try{ball.setPointerCapture(e.pointerId)}catch(_){}});
  ball.addEventListener('pointermove',e=>{if(!d)return;if(Math.abs(e.clientX-d.sx)+Math.abs(e.clientY-d.sy)>6)moved=1;if(moved){pos.x=e.clientX-d.x;pos.y=e.clientY-d.y;place()}});
  ball.addEventListener('pointerup',()=>{if(!d)return;d=null;if(moved){/* 吸到左右邊 */pos.x=pos.x<innerWidth/2-24?6:innerWidth-54;place();try{localStorage.setItem(PK(),JSON.stringify(pos))}catch(e){}}else show(true)});
  $('#x').onclick=()=>show(false);
  $('#bsave').onclick=()=>{const ta=$('#ta');if(!ta.value.trim()){toast('先寫點東西');return}add(ta.value);ta.value='';toast('已存檔')};
  $('#bask').onclick=()=>ai('ask');$('#bpol').onclick=()=>ai('polish');
  $('#asave').onclick=()=>{if(lastAns){add(lastAns.replace(/\*\*/g,''),{ai:1});toast('已把答案存成筆記')}};$('#aclr').onclick=()=>{$('#ans').hidden=true;lastAns=''};
  root.querySelectorAll('.tb button[data-sc]').forEach(b=>b.onclick=()=>{scope=b.dataset.sc;draw()});
  $('#cpall').onclick=async()=>{const t=notes.map(n=>'['+new Date(n.at).toLocaleDateString('zh-TW')+(n.h?' '+n.h:'')+'] '+n.t).join('\n\n');try{await navigator.clipboard.writeText(t);toast('已複製全部筆記')}catch(e){toast('複製失敗')}};
  $('#list').onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=k=>notes.find(n=>n.id===b.dataset[k]);
    if(b.dataset.del){if(b.dataset.arm){del(b.dataset.del)}else{b.dataset.arm=1;b.textContent='確定刪除？';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='刪除'}},2500)}}
    else if(b.dataset.cp){const n=f('cp');navigator.clipboard&&navigator.clipboard.writeText(n.t).then(()=>toast('已複製'))}
    else if(b.dataset.go){const n=f('go');show(false);try{O.onGoto&&O.onGoto(n)}catch(_){}}};
  /* 宿主換頁時更新「這一頁」的筆記數 */
  addEventListener('hashchange',draw);addEventListener('popstate',draw);setInterval(()=>{if(!open&&root)draw._k!==curKey()&&(draw._k=curKey(),draw())},1500);
  panelGuard();draw()}
function panelGuard(){/* 面板開著時，不讓宿主的手勢（滑動、縮放）搶走觸控 */['touchstart','touchmove','touchend'].forEach(t=>$('#panel').addEventListener(t,e=>e.stopPropagation(),{passive:true}))}
window.NoteBall={init(o){Object.assign(O,o||{});if(host){$('#panel').querySelector('b').firstChild.textContent=O.title+'・筆記';return}
    loadLocal();const go=()=>{build();initSample();initCloud()};document.body?go():addEventListener('DOMContentLoaded',go)},
  add,open:()=>show(true),close:()=>show(false),notes:()=>notes.slice(),refresh:()=>draw()};
if(sc&&!A.manual)NoteBall.init();
})();
