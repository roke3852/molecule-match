/* 第 22 章 指數分配：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:210px;margin-bottom:6px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6.5em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:15px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.7}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
`;
const curve=(sv,fn,xmax,ymax,marks,fillFrom)=>{const W=sv.clientWidth||320,H=sv.clientHeight||210,mx=22,my=22,pw=W-2*mx,ph=H-my-24;
 const X=x=>mx+x/xmax*pw,Y=y=>H-24-Math.min(y/ymax,1)*ph;
 let d='',N=120;for(let i=0;i<=N;i++){const x=i/N*xmax;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(fn(x)).toFixed(1)}
 let o=`<line x1="${mx}" y1="${H-24}" x2="${W-mx}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/>`;
 if(fillFrom!=null){let a='M'+X(fillFrom).toFixed(1)+' '+(H-24);for(let i=0;i<=N;i++){const x=fillFrom+(xmax-fillFrom)*i/N;a+='L'+X(x).toFixed(1)+' '+Y(fn(x)).toFixed(1)}a+='L'+X(xmax).toFixed(1)+' '+(H-24)+'Z';o+=`<path d="${a}" fill="var(--teal)" fill-opacity=".3"/>`}
 o+=`<path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.2"/>`;
 (marks||[]).forEach(([x,t])=>{o+=`<line x1="${X(x)}" y1="${H-24}" x2="${X(x)}" y2="${Y(fn(x))}" stroke="var(--teal)" stroke-dasharray="3 3"/><text x="${X(x)}" y="${H-10}" text-anchor="middle">${t}</text>`});
 sv.innerHTML=o};
const H={ln:(x1,y1,x2,y2,c,o,w,da)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c||'var(--mut)'}" stroke-opacity="${o==null?.5:o}" stroke-width="${w||1}"${da?` stroke-dasharray="${da}"`:''}/>`,
 tx:(x,y,s,a,c)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||'middle'}"${c?` style="fill:${c}"`:''}>${s}</text>`,
 rc:(x,y,w,h,c,o)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${c}" fill-opacity="${o==null?.5:o}"/>`,
 pa:(d,c,w,f,o)=>`<path d="${d}" fill="${f||'none'}"${f?` fill-opacity="${o||.3}"`:''} stroke="${c||'none'}" stroke-width="${w||2}" stroke-linejoin="round"/>`,
 wh:sv=>[sv.clientWidth||320,sv.clientHeight||220],
 sel:'width:100%;height:36px;border:1px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:15px inherit;padding:0 10px'};
const SECS={
ex:{title:'指數：密度與中位數',html:`<h3>指數分配長什麼樣</h3><p class="lede">曲線是密度 f(x)。陰影是 x 以後的尾巴 S(x)，也就是「還沒發生」的機率。拖 x：陰影的面積永遠是 e^(−x/θ)。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>平均 θ</span><input type="range" data-k="th" min="1" max="10" step="0.5" value="5"><b data-k="thv"></b></div>
<div class="sl"><span>x</span><input type="range" data-k="x" min="0" max="30" step="0.5" value="10"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const th=+$('th').value,x=+$('x').value;$('thv').textContent=th.toFixed(1);$('xv').textContent=x.toFixed(1);
   const xm=Math.max(30,th*6);curve($('sv'),t=>Math.exp(-t/th)/th,xm,1/th,[[x,'x'],[th*Math.LN2,'中位']],x);
   $('t').textContent=Math.exp(-x/th).toFixed(4);
   $('f').textContent=`S(${x.toFixed(1)}) = e^(−x/θ) = ${Math.exp(-x/th).toFixed(4)}；F = ${(1-Math.exp(-x/th)).toFixed(4)}`;
   $('n2').textContent=`中位數 θ ln 2 = ${(th*Math.LN2).toFixed(2)}；已等 x 後再等 y，機率與從頭等 y 一樣。`};
  $('th').oninput=draw;$('x').oninput=draw;draw()}},
dd:{title:'免賠額：付款機率與期望',html:`<h3>免賠額 d</h3><p class="lede">損失是指數。損失超過 d 時才付款，而且付款本身還是同一個指數（無記憶）。拖 d：付款機率縮小，每筆損失的期望給付 = θ × 付款機率。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>平均 θ</span><input type="range" data-k="th" min="500" max="2000" step="100" value="1000"><b data-k="thv"></b></div>
<div class="sl"><span>免賠額 d</span><input type="range" data-k="d" min="0" max="3000" step="100" value="500"><b data-k="dv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const th=+$('th').value,d=+$('d').value;$('thv').textContent=th;$('dv').textContent=d;
   const q=Math.exp(-d/th);curve($('sv'),t=>Math.exp(-t/th),th*5,1,[[d,'d']],d);
   $('t').textContent=(th*q).toFixed(0);
   $('f').textContent=`付款機率 q = e^(−d/θ) = ${q.toFixed(4)}；每筆付款平均 θ = ${th}`;
   $('n2').textContent=`每筆損失期望給付 ${(th*q).toFixed(1)}；含 0 的付款變異數 θ²(2q − q²) = ${(th*th*(2*q-q*q)).toFixed(0)}`};
  $('th').oninput=draw;$('d').oninput=draw;draw()}},
ga:{title:'伽瑪：兩段指數相加',html:`<h3>兩段時間相加</h3><p class="lede">兩段獨立的指數（各平均 θ）相加，總時間的分配叫伽瑪（n = 2）。陰影是「在 t 以內全部完成」的機率。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>每段 θ</span><input type="range" data-k="th" min="1" max="6" step="0.5" value="3"><b data-k="thv"></b></div>
<div class="sl"><span>期限 t</span><input type="range" data-k="t" min="1" max="20" step="0.5" value="5"><b data-k="tv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="r"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const th=+$('th').value,t=+$('t').value;$('thv').textContent=th.toFixed(1);$('tv').textContent=t.toFixed(1);
   const f=x=>x*Math.exp(-x/th)/(th*th);const xm=th*8;
   const sv=$('sv');curve(sv,f,xm,0.4/th,[[t,'t']],null);
   const F=1-Math.exp(-t/th)*(1+t/th);$('r').textContent=F.toFixed(4);
   $('f').textContent=`P(總時間 ≤ ${t.toFixed(1)}) = 1 − e^(−t/θ)(1 + t/θ) = ${F.toFixed(4)}`;
   $('n2').textContent=`平均 2θ = ${(2*th).toFixed(1)}；變異數 2θ² = ${(2*th*th).toFixed(1)}；尾巴 ${(1-F).toFixed(4)}`};
  $('th').oninput=draw;$('t').oninput=draw;draw()}},
mn:{title:'指數賽跑：誰先發生',html:`<h3>獨立指數取最小值：速率相加</h3><p class="lede">三個獨立的等待時間，速率分別是 λ₁、λ₂、λ₃。每個存活函數是 e^(−λt)；「全部都還沒發生」的機率是三條相乘，等於速率加起來的指數。誰先發生的機率，就是自己的速率占總速率的比例。</p>
<div class="card"><div class="fig" style="height:230px"><svg data-k="sv"></svg></div>
<div class="sl"><span>λ₁</span><input type="range" data-k="l1" min="0.5" max="3" step="0.5" value="1"><b data-k="l1v"></b></div>
<div class="sl"><span>λ₂</span><input type="range" data-k="l2" min="0.5" max="3" step="0.5" value="2"><b data-k="l2v"></b></div>
<div class="sl"><span>λ₃</span><input type="range" data-k="l3" min="0.5" max="3" step="0.5" value="0.5"><b data-k="l3v"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const L=['l1','l2','l3'].map(k=>+$(k).value);['l1','l2','l3'].forEach(k=>$(k+'v').textContent=$(k).value);const S=L[0]+L[1]+L[2],cs=['var(--amb)','var(--red)','var(--mut)'];
   const sv=$('sv'),[W,Hh]=H.wh(sv),m=18,tmax=3,base=Hh-66,X=t=>m+t/tmax*(W-2*m),Y=v=>base-v*(base-12);
   let o=H.ln(m,base,W-m,base)+H.ln(m,base,m,12);
   L.forEach((l,i)=>{let d='';for(let j=0;j<=80;j++){const t=tmax*j/80;d+=(j?'L':'M')+X(t).toFixed(1)+' '+Y(Math.exp(-l*t)).toFixed(1)}o+=H.pa(d,cs[i],1.5)});
   let d='';for(let j=0;j<=80;j++){const t=tmax*j/80;d+=(j?'L':'M')+X(t).toFixed(1)+' '+Y(Math.exp(-S*t)).toFixed(1)}o+=H.pa(d,'var(--teal)',3)+H.tx(W-m,22,'粗線 = 全部都還沒發生','end','var(--teal)');
   for(let t=0;t<=3;t++)o+=H.tx(X(t),base+13,t);
   const bw=W-2*m;let x=m;L.forEach((l,i)=>{const w=l/S*bw;o+=H.rc(x,Hh-30,w,16,cs[i],.6)+H.tx(x+w/2,Hh-18,(l/S*100).toFixed(0)+'%');x+=w});o+=H.tx(W/2,Hh-4,'誰先發生的機率');
   sv.innerHTML=o;
   $('f').textContent=`P(最小值 > t) = e^(−${L[0]}t)·e^(−${L[1]}t)·e^(−${L[2]}t) = e^(−${S}t)`;$('t').textContent=(1/S).toFixed(2);
   $('n').textContent=`最小值 ~ 指數(速率 ${S})，平均 1/${S} = ${(1/S).toFixed(2)}。第 1 個先發生的機率 = ${L[0]}/${S} = ${(L[0]/S).toFixed(2)}。`};
  ['l1','l2','l3'].forEach(k=>$(k).oninput=draw);draw()}},
pe:{title:'指數與 Poisson：同一條時間軸',html:`<h3>等待時間與計數是同一件事</h3><p class="lede">黑點是事件發生的時刻，相鄰兩點的間隔是指數（速率 λ）。數到時間 t 為止有幾個點，就是 Poisson(λt)。「t 內一個點都沒有」和「第一個點在 t 之後」是同一件事。拖 λ 看點變密，拖 t 看窗口。</p>
<div class="card"><div class="fig" style="height:150px"><svg data-k="sv"></svg></div>
<div class="sl"><span>速率 λ</span><input type="range" data-k="l" min="0.5" max="3" step="0.5" value="1"><b data-k="lv"></b></div>
<div class="sl"><span>窗口 t</span><input type="range" data-k="t" min="0.5" max="6" step="0.5" value="2"><b data-k="tv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="r"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const U=[.62,.35,.81,.14,.47,.93,.29,.71,.55,.2,.88,.4,.67,.09,.76,.52,.31,.84,.18,.6,.45,.97,.25,.73];
  const draw=()=>{const l=+$('l').value,t=+$('t').value;$('lv').textContent=l;$('tv').textContent=t;
   const T=[];let s=0;for(const u of U){s+=-Math.log(u)/l;T.push(s)}
   const sv=$('sv'),[W,Hh]=H.wh(sv),m=16,tmax=8,X=v=>m+v/tmax*(W-2*m),y=70;
   let o=H.rc(X(0),y-34,X(Math.min(t,tmax))-X(0),68,'var(--teal)',.15)+H.ln(m,y,W-m,y);
   for(let k=0;k<=8;k++)o+=H.ln(X(k),y,X(k),y+5)+H.tx(X(k),y+20,k);
   let n=0;T.forEach(v=>{if(v<=tmax){const inn=v<=t;if(inn)n++;o+=`<circle cx="${X(v).toFixed(1)}" cy="${y}" r="5" fill="${inn?'var(--teal)':'var(--mut)'}"/>`}});
   o+=H.ln(X(t),y-38,X(t),y+38,'var(--amb)',.9,2)+H.tx(X(t),y-42,'t');
   o+=H.tx(m,18,'點之間的距離：指數','start')+H.tx(W-m,18,'窗口內的點數：Poisson','end');
   sv.innerHTML=o;const T1=T[0];
   $('f').textContent=`N(t) = ${n}；第一個點在 T₁ = ${T1.toFixed(2)}`;$('r').textContent=`e^(−${(l*t).toFixed(1)}) = ${Math.exp(-l*t).toFixed(3)}`;
   $('n').textContent=`P(N(t) = 0) = P(T₁ > t) = e^(−λt)。${T1>t?'這組點：窗口內沒有點，T₁ 在 t 右邊。':'這組點：窗口內有點，T₁ 在 t 左邊。'}`};
  ['l','t'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['ex','dd','ga','mn','pe'];
ILLUS.c22={title:'22 指數分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
