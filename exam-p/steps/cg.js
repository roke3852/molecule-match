/* 目的連連看：把「問題」和「工具」用點點連起來（原創遊戲） */
(function(){
const CSS=`
#cg{position:fixed;inset:0;background:var(--bg);display:none;flex-direction:column;z-index:9;color:var(--ink)}#cg.on{display:flex}
#cg .cgh{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--rule)}
#cg .cgh b{flex:1;font-size:16px}#cg .lgs{display:flex;gap:6px}#cg .lgs button{border:1.5px solid var(--rule);background:var(--card);color:inherit;border-radius:10px;padding:6px 9px;font-size:13px;min-height:34px}#cg .lgs button.on{border-color:var(--teal);background:var(--teal);color:#fff}#cg .en{font-size:.88em;opacity:.8}#cg .cgb{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 40px}
#cg .ibx{width:44px;height:44px;border-radius:12px;border:1.5px solid var(--rule);background:var(--card);color:var(--ink);display:grid;place-items:center;cursor:pointer}
#cg .ibx svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#cg .lv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:8px}#cg .lv3{grid-template-columns:repeat(3,minmax(0,1fr))}#cg .cgs{margin:18px 0 0;font-size:14.5px}
#cg .lv button{min-height:56px;border:1.5px solid var(--teal);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;text-align:left;padding:10px 12px;cursor:pointer}
#cg .lv button.done{background:var(--tint)}#cg .lv small{display:block;color:var(--mut);font-size:12px;margin-top:2px}
#cg .msg{color:var(--mut);line-height:1.7;font-size:14.5px;margin:6px 0}
#cg .area{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:46px;margin-top:12px}
#cg .col{display:flex;flex-direction:column;gap:10px;justify-content:space-around}
#cg .cd{position:relative;border:1.5px solid var(--teal);border-radius:12px;background:var(--card);padding:10px 12px;min-height:56px;display:flex;flex-direction:column;justify-content:center;line-height:1.5;font-size:14px;cursor:pointer;text-align:left;color:var(--ink);font-family:inherit}
#cg .cd small{display:block;color:var(--mut);font-size:12px;margin-top:3px}
#cg .cd .dt{position:absolute;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:var(--card);border:2.5px solid var(--teal)}
#cg .pq .dt{left:-10px}#cg .tl .dt{right:-10px}
#cg .cd.sel{background:var(--tint);box-shadow:0 0 0 2px var(--teal)}#cg .cd.sel .dt,#cg .cd.on .dt{background:var(--teal)}
#cg .cd.bad{border-color:#b5483a}#cg .cd.bad .dt{border-color:#b5483a;background:#b5483a}
#cg .cd.ok{background:var(--tint)}
#cg svg.ln{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
#cg .fb{margin-top:14px;padding:12px;border-radius:12px;background:var(--tint);border-left:3px solid var(--teal);line-height:1.75;font-size:14.5px}
#cg .fb.bd{border-left-color:#b5483a}
#cg .rc2{margin-top:10px;border:1.5px solid var(--teal);border-radius:12px;background:var(--card);overflow:hidden}#cg .rc2 .rh{display:block;width:100%;text-align:left;padding:12px;border:0;background:transparent;color:var(--ink);font:inherit;cursor:pointer;line-height:1.6}#cg .rc2 .rq{display:block;font-size:13.5px;color:var(--mut)}#cg .rc2 .rt{display:block;font-weight:700;font-size:16px;margin-top:6px}#cg .rc2 .rf2{display:block;font-size:14px;margin-top:2px}#cg .rc2 em{display:block;font-style:normal;color:var(--teal);font-size:12.5px;margin-top:6px;text-align:right}#cg .rc2 .rb{padding:2px 12px 12px;line-height:1.85;font-size:14.5px;border-top:1px dashed var(--rule)}#cg .row{display:flex;gap:10px;margin-top:12px}#cg .row button{flex:1;min-height:48px;border-radius:12px;border:1.5px solid var(--teal);background:var(--card);color:var(--ink);font:inherit;font-weight:600;cursor:pointer}#cg .row button.pri{background:var(--teal);color:#fff}
@keyframes cgs{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}#cg .cd.bad{animation:cgs .3s 2}
#cg .big{display:block;width:100%;text-align:left;border:1.5px solid var(--teal);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;padding:12px;margin-top:10px;cursor:pointer;line-height:1.6}#cg .big b{display:block;font-size:15.5px}#cg .big small{color:var(--mut);font-size:13px}#cg .big:disabled{opacity:.5}
#cg .star{width:12px;height:12px;vertical-align:-1px;margin-right:1px}#cg .star path{fill:var(--teal);stroke:var(--teal);stroke-width:1.5;stroke-linejoin:round}#cg .star.off path{fill:none;opacity:.45}
#cg .hm{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-top:8px}#cg .hm button{border:1.5px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;font-size:13px;min-height:44px;cursor:pointer;padding:2px}#cg .hm .r0{background:rgba(60,140,140,.2);border-color:var(--teal)}#cg .hm .r1{background:rgba(190,160,70,.24)}#cg .hm .r2{background:rgba(200,120,60,.32)}#cg .hm .r3{background:rgba(181,72,58,.42)}#cg .hm small{display:block;font-size:10.5px;color:var(--mut)}
#cg .lg{display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:var(--mut);margin-top:8px}#cg .lg i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-2px;margin-right:4px;border:1px solid var(--rule)}
#cg .tm{font-variant-numeric:tabular-nums;font-weight:700;color:var(--teal)}#cg .opt{display:block;width:100%;text-align:left;border:1.5px solid var(--teal);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;padding:12px;margin-top:10px;cursor:pointer;line-height:1.5}#cg .opt:active{background:var(--tint)}#cg .qq{font-size:16px;line-height:1.75;margin-top:12px}#cg .bar{height:6px;border-radius:3px;background:var(--rule);margin-top:10px;overflow:hidden}#cg .bar i{display:block;height:100%;background:var(--teal)}
#cg .rc2.w{border-color:#b5483a}#cg .tag{display:inline-block;font-size:12px;border-radius:6px;padding:1px 7px;margin-right:6px;background:var(--tint);color:var(--teal)}#cg .rc2.w .tag{background:rgba(181,72,58,.18);color:#b5483a}
#cg .row button{padding:0 6px;font-size:14px}
`;
let el,S,api,EX,tmr;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const D=()=>window.PURDATA,CD=()=>window.CGD;
const LG=()=>(api.st.cgLang||'zh');
const u=(z,e)=>LG()==='en'?e:z;
const mix=(z,e)=>{const m=LG();return m==='zh'||!e?z:m==='en'?e:z+'<br><span class="en">'+e+'</span>'};
const item=id=>{const [n,i]=id.split('.');const x=CD()[n][+i],y=(window.CGE&&window.CGE[n]&&window.CGE[n][+i])||[];return {id,n:+n,tool:mix(x[0],y[0]),fn:mix(x[1],y[1]),q:mix(x[2],y[2]),ans:mix(x[3],y[3])}};
const lgBar=()=>{const b=el.querySelector('.lgs');if(!b)return;b.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.l===LG()))};
const allIds=()=>{const o=[];for(const n in CD())CD()[n].forEach((_,i)=>o.push(n+'.'+i));return o};
const sibs=(id)=>{const n=id.split('.')[0];return CD()[n].map((_,i)=>n+'.'+i).filter(x=>x!==id)};
const DAY=864e5,INT=[1,3,7];
const MB=()=>(api.st.mb=api.st.mb||{}),ST=()=>(api.st.cgs=api.st.cgs||{}),prog=()=>(api.st.cg=api.st.cg||{});
const star=on=>`<svg class="star ${on?'':'off'}" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`;
const stars=n=>[1,2,3].map(i=>star(i<=n)).join('');
const dueIds=()=>{const m=MB(),now=Date.now();return Object.keys(m).filter(k=>m[k].d<=now)};
const noteWrong=(id)=>{MB()[id]={b:0,d:Date.now()+DAY}};
const noteStat=(id,bad)=>{const s=ST(),n=id.split('.')[0];s[n]=s[n]||{p:0,w:0};s[n].p++;if(bad)s[n].w++};
const tn=id=>CD()[id.split('.')[0]][+id.split('.')[1]][0];
function pickDis(probs,n){const pool=sh(probs.flatMap(sibs));const dis=[];for(const x of pool){if(dis.length<n&&!probs.includes(x)&&!dis.includes(x))dis.push(x)}
 if(dis.length<n){const near=sh(allIds().filter(x=>!probs.includes(x)&&!dis.includes(x)));while(dis.length<n&&near.length)dis.push(near.pop())}return dis}
/* 關卡：c1-c30 章節關、a1-a10 進階關、x1-x5 挑戰關、m 錯題複習 */
function build(key){const t=key[0],k=+key.slice(1);let probs=[],dis=[];
 if(t==='c'){probs=CD()[k].map((_,i)=>k+'.'+i);const pool=sh(allIds().filter(x=>+x.split('.')[0]!==k&&Math.abs(+x.split('.')[0]-k)<=3));dis=pool.slice(0,3)}
 else if(t==='a'){const ch=[k,k+10,k+20];probs=ch.map(n=>n+'.'+((k+n)%3));dis=pickDis(probs,3)}
 else if(t==='x'){const ch=[k,k+6,k+12,k+18,k+24];probs=ch.map(n=>n+'.'+((k*2+n)%3));dis=pickDis(probs,3)}
 else{const m=MB();let ids=dueIds();if(!ids.length)ids=Object.keys(m);probs=ids.sort((a,b)=>m[a].d-m[b].d).slice(0,5);dis=pickDis(probs,3)}
 const names=new Set(),tools=[];sh(probs.concat(dis)).forEach(x=>{const nm=tn(x);if(!names.has(nm)){names.add(nm);tools.push(x)}});
 return {key,t,k,probs:sh(probs),all:probs,tools,wr:0,hints:0,fn:false,wrongSet:new Set()}}
const title=key=>key==='m'?u('錯題複習','Mistake review'):key[0]==='c'?u('第 '+key.slice(1)+' 章','Chapter '+key.slice(1)):key[0]==='a'?u('進階 '+key.slice(1),'Advanced '+key.slice(1)):u('挑戰 '+key.slice(1),'Challenge '+key.slice(1));
function home(){stopT();lgBar();const pg=prog(),m=MB(),mb=Object.keys(m).length,due=dueIds().length,s=ST();
 const btn=(key,sub)=>`<button data-k="${key}" class="${pg[key]?'done':''}">${title(key)}<small>${pg[key]?stars(pg[key]):sub}</small></button>`;
 const cnt=Object.keys(pg).filter(k=>pg[k]).length;
 const ex=(api.st.ex||[]),best=ex.length?Math.max(...ex.map(e=>e.s)):null;
 const cell=n=>{const o=s[n];const r=!o?'':o.w/o.p<.1?'r0':o.w/o.p<.3?'r1':o.w/o.p<.6?'r2':'r3';return `<button data-k="c${n}" class="${r}">${n}<small>${o?o.w+'/'+o.p:'–'}</small></button>`};
 const weak=Object.keys(s).filter(n=>s[n].p>=3&&s[n].w>0).sort((a,b)=>s[b].w/s[b].p-s[a].w/s[a].p).slice(0,3);
 el.querySelector('.cgb').innerHTML=`<p class="msg">${u('左邊是工具，右邊是問題。點一個工具，再點它能解決的問題，連錯會告訴你原因。已過關 '+cnt+' / 45。','Tools on the left, problems on the right. Tap a tool, then the problem it solves. Cleared '+cnt+' / 45.')}</p>
 <button class="big" id="cgm1" ${mb?'':'disabled'}><b>${u('錯題複習','Mistake review')}</b><small>${mb?u('錯題本有 '+mb+' 題，其中 '+due+' 題到期。答對會拉長間隔（1、3、7 天），答錯從頭來。','You have '+mb+' in your mistake book, '+due+' due. Correct answers push the next review out (1, 3, 7 days); a miss resets it.'):u('目前沒有錯題。連錯的題目會自動記在這裡。','No mistakes yet. Wrong matches are saved here automatically.')}</small></button>
 <button class="big" id="cgex"><b>${u('模擬考','Mock exam')}</b><small>${u('10 題單選、限時 10 分鐘、做完才看答案。','10 multiple-choice questions, 10 minutes, answers shown at the end.')}${best!=null?u('　最高分 '+best+' / 10','  Best '+best+' / 10'):''}</small></button>
 <h4 class="cgs">${u('弱點統計（各章錯誤率）','Weak spots (error rate by chapter)')}</h4>
 <div class="hm">${Array.from({length:30},(_,i)=>cell(i+1)).join('')}</div>
 <div class="lg"><span><i style="background:rgba(60,140,140,.2)"></i>${u('穩','solid')}</span><span><i style="background:rgba(190,160,70,.24)"></i>${u('偶爾錯','some')}</span><span><i style="background:rgba(200,120,60,.32)"></i>${u('常錯','often')}</span><span><i style="background:rgba(181,72,58,.42)"></i>${u('很常錯','weak')}</span><span><i></i>${u('還沒玩','new')}</span></div>
 <p class="msg">${weak.length?u('最需要加強：'+weak.map(n=>'第 '+n+' 章（錯 '+s[n].w+' / '+s[n].p+'）').join('、')+'。點格子直接練。','Focus on: '+weak.map(n=>'Ch.'+n+' ('+s[n].w+'/'+s[n].p+' wrong)').join(', ')+'. Tap a cell to practise.'):u('格子裡是「錯 / 作答」次數。玩幾關之後這裡會標出弱點。','Cells show wrong / attempts. Weak chapters appear after a few levels.')}</p>
 <h4 class="cgs">${u('章節關（每章 3 題）','Chapter levels (3 per chapter)')}</h4><div class="lv lv3">${Array.from({length:30},(_,i)=>btn('c'+(i+1),u('3 題','3 problems'))).join('')}</div>
 <h4 class="cgs">${u('進階關（3 個章節混在一起，干擾項是同章的近親）','Advanced (3 chapters mixed; decoys are look-alike tools)')}</h4><div class="lv">${Array.from({length:10},(_,i)=>btn('a'+(i+1),u('混 3 章','3 chapters'))).join('')}</div>
 <h4 class="cgs">${u('挑戰關（5 題混 5 個章節、8 個工具）','Challenge (5 problems, 5 chapters, 8 tools)')}</h4><div class="lv">${Array.from({length:5},(_,i)=>btn('x'+(i+1),u('混 5 章','5 chapters'))).join('')}</div>`;
 el.querySelector('.cgh b').textContent=u('目的連連看','Purpose Match');
 el.querySelectorAll('.lv button,.hm button').forEach(b=>b.onclick=()=>play(b.dataset.k));
 const b1=el.querySelector('#cgm1');if(mb)b1.onclick=()=>play('m');el.querySelector('#cgex').onclick=exStart}
function play(key){S=build(key);if(!S.all.length){home();return}EX=null;S.link={};S.sel=null;S.hint=false;S.done=false;draw()}
const nxt=key=>{const o=[...Array.from({length:30},(_,i)=>'c'+(i+1)),...Array.from({length:10},(_,i)=>'a'+(i+1)),...Array.from({length:5},(_,i)=>'x'+(i+1))];return o[o.indexOf(key)+1]}
function draw(){lgBar();
 el.querySelector('.cgh b').textContent=title(S.key);
 const used=new Set(Object.values(S.link));
 el.querySelector('.cgb').innerHTML=`<p class="msg">${u('左邊是工具，右邊是問題。點一個工具，再點它能解決的問題；再點一次已連的卡片可取消。','Tap a tool, then the problem it solves. Tap a linked card again to undo.')}</p>
 <div class="area" id="cga"><svg class="ln" id="cgl"></svg>
  <div class="col">${S.tools.map(id=>{const x=item(id);return `<button type="button" class="cd tl ${used.has(id)?'on':''} ${S.sel===id?'sel':''}" data-t="${id}"><i class="dt"></i><span>${x.tool}</span>${S.hint?`<small>${x.fn}</small>`:''}</button>`}).join('')}</div>
  <div class="col">${S.probs.map(id=>`<button type="button" class="cd pq ${S.link[id]!=null?'on':''}" data-p="${id}"><i class="dt"></i><span>${item(id).q}</span></button>`).join('')}</div></div>
 <div class="row"><button type="button" id="cgh">${S.hint?u('隱藏作用','Hide roles'):u('顯示作用','Show roles')}</button><button type="button" id="cgt">${u('提示一條','Hint')}</button><button type="button" id="cgr">${u('重連','Reset')}</button></div><p class="msg">${u('用提示、顯示作用或連錯，各會少拿一顆星。','Hints, showing roles, or a wrong check each cost a star.')}</p><div id="cgf"></div>`;
 el.querySelectorAll('.cd.tl').forEach(b=>b.onclick=()=>{if(S.done)return;const id=b.dataset.t;const p=Object.keys(S.link).find(k=>S.link[k]===id);if(p!=null){delete S.link[p];S.sel=null;draw();return}S.sel=S.sel===id?null:id;draw()});
 el.querySelectorAll('.cd.pq').forEach(b=>b.onclick=()=>{if(S.done)return;const id=b.dataset.p;if(S.link[id]!=null){delete S.link[id];draw();return}if(S.sel==null)return;S.link[id]=S.sel;S.sel=null;draw();if(Object.keys(S.link).length===S.all.length)check()});
 el.querySelector('#cgh').onclick=()=>{if(!S.hint)S.fn=true;S.hint=!S.hint;draw()};el.querySelector('#cgr').onclick=()=>{S.link={};S.sel=null;S.done=false;draw()};
 el.querySelector('#cgt').onclick=()=>{if(S.done)return;const p=S.all.find(id=>S.link[id]!==id);if(p==null)return;Object.keys(S.link).forEach(k=>{if(S.link[k]===p||k===p)delete S.link[k]});S.link[p]=p;S.hints++;S.sel=null;draw();if(Object.keys(S.link).length===S.all.length)check()};
 requestAnimationFrame(lines)}
function lines(){const a=el.querySelector('#cga'),svg=el.querySelector('#cgl');if(!a||!svg)return;const r=a.getBoundingClientRect();let o='';
 Object.entries(S.link).forEach(([p,t])=>{const pe=a.querySelector(`[data-p="${p}"] .dt`),te=a.querySelector(`[data-t="${t}"] .dt`);if(!pe||!te)return;const x1=pe.getBoundingClientRect(),x2=te.getBoundingClientRect();const ax=x1.left+x1.width/2-r.left,ay=x1.top+x1.height/2-r.top,bx=x2.left+x2.width/2-r.left,by=x2.top+x2.height/2-r.top;const bad=S.bad&&S.bad.includes(p);const col=bad?'#b5483a':'var(--teal)';const dr=bx>ax?1:-1;o+=`<path d="M${ax},${ay} C${ax+30*dr},${ay} ${bx-30*dr},${by} ${bx},${by}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`});
 svg.innerHTML=o}
const sumEn=n=>(window.CGS&&window.CGS[n])||'';
function card(x,extra,cls){const P=D(),m=LG(),d2=m!=='en'&&P.D2&&P.D2[x.n],se=m!=='zh'&&sumEn(x.n);
 return `<div class="rc2 ${cls||''}"><button type="button" class="rh">${extra||''}<span class="rq">${x.q}</span><span class="rt">→ ${x.tool}</span><span class="rf2">${x.fn}</span><em>${u('詳細說明 ▾','Details ▾')}</em></button><div class="rb" hidden><b>${u('這題的解法與答案','Solution and answer')}</b><br>${x.ans}${d2?`<br><br><b>這個章節的完整說明</b><br>${d2[1]}<br><br><b>學會之後</b><br>${d2[2]}`:''}${se?`<br><br><b>Chapter summary</b><br>${se}`:''}</div></div>`}
function wire(f){f.querySelectorAll('.rc2 .rh').forEach(h=>h.onclick=()=>{const b=h.nextElementSibling;b.hidden=!b.hidden;h.querySelector('em').textContent=b.hidden?u('詳細說明 ▾','Details ▾'):u('收起 ▴','Close ▴')})}
function win(){const f=el.querySelector('#cgf'),sc=S.sc;
  f.innerHTML=`<div class="fb"><b>${u('過關！','Cleared!')}</b> ${S.key==='m'?'':stars(sc)}　${u('點每張卡片看詳細說明。','Tap each card for details.')}${S.key==='m'?'<br>'+u('答對的題目已延後下次複習，答錯的明天再來。','Correct ones are pushed back; missed ones return tomorrow.'):''}</div>${S.probs.map(id=>card(item(id))).join('')}<div class="row"><button type="button" id="cgm">${u('回關卡選單','Back to levels')}</button>${nxt(S.key)&&S.key!=='m'?`<button type="button" class="pri" id="cgn">${u('下一關','Next')}</button>`:''}</div>`;
  wire(f);f.querySelector('#cgm').onclick=home;const nx=f.querySelector('#cgn');if(nx)nx.onclick=()=>play(nxt(S.key));
  el.querySelectorAll('.cd').forEach(c=>c.classList.add('ok'))}
function check(){const bad=S.all.filter(id=>S.link[id]!==id);S.bad=bad;const f=el.querySelector('#cgf');
 S.all.forEach(id=>noteStat(id,bad.includes(id)));
 if(bad.length){S.wr++;bad.forEach(id=>{S.wrongSet.add(id);noteWrong(id)})}
 if(!bad.length){S.done=true;const pg=prog(),m=MB();
  let sc=3-(S.wr>0?1:0)-((S.hints>0||S.fn)?1:0);sc=Math.max(1,sc);
  if(S.key!=='m')pg[S.key]=Math.max(pg[S.key]||0,sc);
  if(S.key==='m'){S.all.forEach(id=>{if(!m[id])return;if(S.wrongSet.has(id)){m[id]={b:0,d:Date.now()+DAY}}else{const b=m[id].b+1;if(b>INT.length)delete m[id];else m[id]={b,d:Date.now()+INT[b-1]*DAY}}})}
  api.save();
  S.sc=sc;win()}
 else{api.save();el.querySelectorAll('.pq').forEach(c=>{if(bad.includes(c.dataset.p))c.classList.add('bad')});lines();
  f.innerHTML=`<div class="fb bd"><b>${u('有 '+bad.length+' 條連錯了（紅色）。','Wrong links: '+bad.length+' (red).')}</b><br>${bad.map(id=>u('・這題你連到「<b>'+item(S.link[id]).tool+'</b>」，但它的作用是：'+item(S.link[id]).fn,'• You linked this to <b>'+item(S.link[id]).tool+'</b>, whose role is: '+item(S.link[id]).fn)).join('<br>')}<br>${u('點紅色的卡片取消，再重連。已記進錯題本。','Tap the red card to undo and retry. Saved to your mistake book.')}</div>`;
  setTimeout(()=>{bad.forEach(id=>delete S.link[id]);S.bad=null;S.sel=null;const keep=f.innerHTML;draw();el.querySelector('#cgf').innerHTML=keep},1400)}}
/* 模擬考 */
function stopT(){if(tmr){clearInterval(tmr);tmr=null}}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function exStart(){const ids=sh(Object.keys(CD())).slice(0,10).map(n=>n+'.'+Math.floor(Math.random()*3));
 const qs=ids.map(id=>{const dis=pickDis([id],8);const names=new Set([tn(id)]);const opts=[id];for(const d of dis){if(!names.has(tn(d))&&opts.length<4){names.add(tn(d));opts.push(d)}}return {id,opts:sh(opts)}});
 S=null;EX={qs,i:0,ans:[],left:600};stopT();tmr=setInterval(()=>{EX.left--;const t=el.querySelector('#ext');if(t)t.textContent=fmt(Math.max(0,EX.left));if(EX.left<=0){stopT();exEnd()}},1000);exQ()}
function exQ(){const q=EX.qs[EX.i],x=item(q.id);el.querySelector('.cgh b').textContent=u('模擬考','Mock exam');
 el.querySelector('.cgb').innerHTML=`<div style="display:flex;justify-content:space-between"><span>${u('第 '+(EX.i+1)+' / 10 題','Question '+(EX.i+1)+' / 10')}</span><span class="tm" id="ext">${fmt(Math.max(0,EX.left))}</span></div><div class="bar"><i style="width:${EX.i*10}%"></i></div>
 <div class="qq">${x.q}</div><p class="msg">${u('哪個工具可以解這題？','Which tool solves this?')}</p>${q.opts.map(o=>`<button type="button" class="opt" data-o="${o}">${item(o).tool}</button>`).join('')}`;
 el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{EX.ans[EX.i]=b.dataset.o;EX.i++;if(EX.i>=10){stopT();exEnd()}else exQ()})}
function exEnd(){stopT();let s=0;const rs=EX.qs.map((q,i)=>{const ok=EX.ans[i]===q.id;if(ok)s++;else noteWrong(q.id);noteStat(q.id,!ok);return {q,ok,a:EX.ans[i]}});
 const used=600-Math.max(0,EX.left);const ex=(api.st.ex=api.st.ex||[]);ex.push({t:Date.now(),s,sec:used});if(ex.length>10)ex.shift();api.save();EX.done=true;EX.rs=rs;EX.used=used;EX.s=s;exShow()}
function exShow(){const rs=EX.rs,s=EX.s,used=EX.used;
 el.querySelector('.cgh b').textContent=u('模擬考成績','Mock exam result');
 el.querySelector('.cgb').innerHTML=`<div class="fb"><b>${s} / 10</b>　${u('用時 '+fmt(used)+'。錯的題目已加入錯題本。','Time '+fmt(used)+'. Missed questions were added to your mistake book.')}</div>${rs.map((r,i)=>{const x=item(r.q.id);const mine=r.a?item(r.a).tool:u('（未作答）','(no answer)');return card(x,`<span class="tag">${i+1}　${r.ok?u('答對','Correct'):u('答錯','Wrong')}</span>${r.ok?'':'<span class="rq">'+u('你選：','You chose: ')+mine+'</span>'}`,r.ok?'':'w')}).join('')}<div class="row"><button type="button" id="cgm">${u('回關卡選單','Back to levels')}</button><button type="button" class="pri" id="cgagain">${u('再考一次','Retake')}</button></div>`;
 const f=el.querySelector('.cgb');wire(f);f.querySelector('#cgm').onclick=home;f.querySelector('#cgagain').onclick=exStart}
window.CG={start(a){api=a;if(!el){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);el=document.createElement('section');el.id='cg';el.setAttribute('aria-label','目的連連看');el.innerHTML='<div class="cgh"><button class="ibx" id="cgx" aria-label="返回"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button><b></b><span class="lgs"><button type="button" data-l="zh">中</button><button type="button" data-l="en">EN</button><button type="button" data-l="both">中英</button></span></div><div class="cgb"></div>';document.body.appendChild(el);el.querySelectorAll('.lgs button').forEach(b=>b.onclick=()=>{api.st.cgLang=b.dataset.l;api.save();lgBar();document.querySelectorAll('.lgm button').forEach(x=>x.classList.toggle('on',x.dataset.l===b.dataset.l));window.UIEN&&UIEN.apply();if(el.querySelector('.lv'))home();else if(EX&&EX.done){exShow()}else if(EX){exQ()}else if(S){const d=S.done;draw();if(d)win()}});el.querySelector('#cgx').onclick=()=>{if(!el.querySelector('.lv')){home()}else{el.classList.remove('on');document.body.style.overflow=''}}}
 el.classList.add('on');document.body.style.overflow='hidden';home()}};
})();
