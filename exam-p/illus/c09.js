/* 第 9 章 百分位數：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const f4=x=>(Math.round(x*10000)/10000).toString();
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:220px}.fig svg{position:absolute;inset:0;width:100%;height:100%}
.fig .ax{stroke:var(--mut);stroke-width:1}.fig .crv{stroke:var(--ink);stroke-width:2;fill:none}.fig .crv2{stroke:var(--teal);stroke-width:2.5;fill:none}
.fig .cnd{fill:var(--amb);opacity:.25}.fig .num{fill:var(--teal);opacity:.55}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:7em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
.lg{display:flex;gap:14px;font-size:13px;color:var(--mut);margin:6px 0}.lg span::before{content:'';display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px;background:var(--c)}
.tips{margin:0;padding-left:1.2em}.tips li{margin:6px 0;line-height:1.6}.tips b{font-family:"Libre Caslon Text",serif}
`;
const ro=(el,fn)=>{const o=new ResizeObserver(fn);o.observe(el);fn()};
const num=(g,a,b,n=400)=>{const h=(b-a)/n;let s=(g(a)+g(b))/2;for(let i=1;i<n;i++)s+=g(a+i*h);return s*h};

const PD={exp:{n:'指數（平均 2）',L:10,F:x=>x<0?0:1-Math.exp(-x/2)},
 par:{n:'S = (2/(2+x))³',L:10,F:x=>x<0?0:1-Math.pow(2/(2+x),3)},
 jump:{n:'在 1 有跳點',L:2.4,lo:0,F:x=>x<1?0:x<2?((x*x-2*x+2)/2):1}};
const inv=(F,p,lo,hi)=>{for(let i=0;i<80;i++){const m=(lo+hi)/2;if(F(m)>=p)hi=m;else lo=m}return hi};
const SECS={
pctl:{title:'百分位數：從 F 的高度往下找',html:`<h3>百分位數：在 F(x) 的高度 p 畫橫線</h3><p class="lede">第 100p 百分位數就是 F(x) 第一次到達 p 的位置。F 在某點跳過 p 的時候（第三個例子 p 在 0 到 0.5 之間），答案就是跳點本身。</p>
<div class="card"><div class="ops"><button class="op on" data-d="exp">指數（平均 2）</button><button class="op" data-d="par">Pareto 型</button><button class="op" data-d="jump">有跳點</button></div>
<div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>p</span><input type="range" data-k="p" min="1" max="99" value="75"><b data-k="pv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);let k='exp';
  const draw=()=>{const D=PD[k],L=D.L,p=$('p').value/100;$('pv').textContent=p.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-12,y0=H-20,y1=12,sx=x=>x0+(x1-x0)*x/L,sy=v=>y0-(y0-y1)*v;
   let q='';for(let i=0;i<=400;i++){const x=L*i/400;q+=`${sx(x)},${sy(D.F(x))} `}
   const xp=inv(D.F,p,0,L*5);
   sv.innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><line class="ax" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}"/><polyline class="crv" points="${q}"/>
    <line x1="${x0}" y1="${sy(p)}" x2="${sx(Math.min(xp,L))}" y2="${sy(p)}" stroke="var(--amb)" stroke-width="2"/><line x1="${sx(Math.min(xp,L))}" y1="${sy(p)}" x2="${sx(Math.min(xp,L))}" y2="${y0}" stroke="var(--teal)" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="${x0+4}" y="${sy(p)-4}">p</text><text x="${sx(Math.min(xp,L))+4}" y="${y0-6}">x_p</text>`;
   $('t').textContent=xp.toFixed(3);
   if(k==='exp'){$('f').textContent=`x = −2 ln(1 − ${p.toFixed(2)})`;$('n').textContent='指數分配：x_p = −θ ln(1 − p)。'}
   else if(k==='par'){$('f').textContent=`(2/(2 + x))³ = ${(1-p).toFixed(2)}`;$('n').textContent='用 S(x) = 1 − p 解比較快。'}
   else{$('f').textContent=p<=.5?'F 在 1 從 0 跳到 0.5':`(x − 1)² = 2(${p.toFixed(2)}) − 1`;$('n').textContent=p<=.5?'p 落在跳躍的範圍內，百分位數就是跳點 1。':'p 超過 0.5，在連續的那段解方程式。'}};
  root.addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(!d)return;k=d.dataset.d;root.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('on',x===d));draw()});
  $('p').addEventListener('input',draw);ro($('sv'),draw)}},
smed:{title:'樣本中位數與未知數',html:`<h3>樣本中位數：把 x 插進排序</h3><p class="lede">樣本 {2, 7, 9, 15, x}。拖動 x，看它排到哪裡、中位數怎麼變。下面的折線就是 g(x)：兩端平、中間斜率 1。</p>
<div class="card"><div data-k="chips" style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px"></div>
<div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>x</span><input type="range" data-k="x" min="0" max="20" step=".5" value="5"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note">換成最大值變大：中位數不動，平均會變。</span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`),B=[2,7,9,15];
  const g=x=>[...B,x].sort((a,b)=>a-b)[2];
  const draw=()=>{const x=+$('x').value;$('xv').textContent=x;const s=[...B,x].sort((a,b)=>a-b);let used=false;
   $('chips').innerHTML=s.map((v,i)=>{const isx=v===x&&!used&&(used=true);return `<span style="min-width:40px;text-align:center;padding:6px 10px;border-radius:10px;border:1px solid var(--rule);${i===2?'background:var(--teal);color:#fff;':''}${isx?'outline:2px solid var(--amb);':''}">${v}</span>`}).join('');
   const sv=$('sv'),W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-12,y0=H-20,y1=12,sx=v=>x0+(x1-x0)*v/20,sy=v=>y0-(y0-y1)*v/20;
   let q='';for(let i=0;i<=200;i++){const v=20*i/200;q+=`${sx(v)},${sy(g(v))} `}
   sv.innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><line class="ax" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}"/><polyline class="crv2" points="${q}"/><circle cx="${sx(x)}" cy="${sy(g(x))}" r="6" fill="var(--amb)"/><text x="${x0+4}" y="${y1+10}">g(x)</text><text x="${sx(7)-3}" y="${H-4}">7</text><text x="${sx(9)-3}" y="${H-4}">9</text>`;
   $('f').textContent=x<=7?'x ≤ 7：中位數是 7':x<=9?'7 ≤ x ≤ 9：中位數就是 x':'x ≥ 9：中位數是 9';$('t').textContent=g(x)};
  $('x').addEventListener('input',draw);ro($('sv'),draw)}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li>第 100p 百分位數：<b>F(x_p) = p</b>，尾端型分配改解 <b>S(x_p) = 1 − p</b>。</li>
 <li>指數：<b>x_p = −θ ln(1 − p)</b>；中位數 θ ln 2。</li>
 <li>Pareto 型 S = (θ/(θ + x))^α：<b>x_p = θ[(1 − p)^(−1/α) − 1]</b>。</li>
 <li>對稱於 c：<b>x_(1−p) = 2c − x_p</b>。</li>
 <li>F 在某點跳過 p ⇒ 百分位數就是那個跳點。</li>
 <li>自負額後的給付百分位數：先求給付的條件分配（指數仍是指數）。</li>
 <li>樣本中位數：<b>偶數個取中間兩個平均</b>；改最大值不影響中位數。</li>
 <li>從 1..n 抽 3 個：<b>P(中位數 = k) = (k−1)(n−k)/C(n,3)</b>。</li></ul></div>`,init(){}},
};
const ORDER=['pctl','smed','tips'];
ILLUS.c09={title:'09 百分位數',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
