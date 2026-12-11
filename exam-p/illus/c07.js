/* 第 7 章 期望值：互動圖解（原創內容） */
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
const CD={exp:{n:'指數（平均 2）',L:10,f:x=>Math.exp(-x/2)/2,S:x=>Math.exp(-x/2)},
 tri:{n:'f = x/8，0<x<4',L:4.5,f:x=>x<4?x/8:0,S:x=>x<4?1-x*x/16:0},
 par:{n:'f = 3(1+x)⁻⁴',L:6,f:x=>3*Math.pow(1+x,-4),S:x=>Math.pow(1+x,-3)}};
const SECS={
mean:{title:'期望值 = 平衡點',html:`<h3>期望值 = 平衡點</h3><p class="lede">把機率想成重量放在數線上，E[X] 就是讓整條數線平衡的支點。拖動三個機率，看支點怎麼移動。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>P(X = 1)</span><input type="range" data-k="a" min="0" max="100" value="20"><b data-k="av"></b></div>
<div class="sl"><span>P(X = 3)</span><input type="range" data-k="b" min="0" max="100" value="50"><b data-k="bv"></b></div>
<div class="sl"><span>P(X = 6)</span><input type="range" data-k="c" min="0" max="100" value="30"><b data-k="cv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note">三個滑桿會自動換算成總和 1 的機率。</span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`),X=[1,3,6];
  const draw=()=>{let w=['a','b','c'].map(k=>+$(k).value);const s=w.reduce((a,b)=>a+b,0)||1;const p=w.map(v=>v/s);
   ['a','b','c'].forEach((k,i)=>$(k+'v').textContent=p[i].toFixed(2));
   const E=X.reduce((a,x,i)=>a+x*p[i],0);const sv=$('sv'),W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-16,y0=H-46;
   const sx=x=>x0+(x1-x0)*x/7;let g=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/>`;
   for(let t=0;t<=7;t++)g+=`<text x="${sx(t)-3}" y="${H-6}">${t}</text>`;
   X.forEach((x,i)=>{const h=(y0-12)*p[i];g+=`<rect class="num" x="${sx(x)-14}" y="${y0-h}" width="28" height="${h}" rx="3"/><text x="${sx(x)-10}" y="${y0-h-4}">${p[i].toFixed(2)}</text>`});
   g+=`<polygon points="${sx(E)},${y0+2} ${sx(E)-11},${y0+22} ${sx(E)+11},${y0+22}" fill="var(--amb)"/>`;sv.innerHTML=g;
   $('f').textContent=`E[X] = 1(${p[0].toFixed(2)}) + 3(${p[1].toFixed(2)}) + 6(${p[2].toFixed(2)})`;$('t').textContent=E.toFixed(2)};
  root.addEventListener('input',draw);ro($('sv'),draw)}},
surv:{title:'期望值 = S(x) 下的面積',html:`<h3>期望值 = 存活函數下的面積</h3><p class="lede">X 不取負值時，F(x) 上方、1 下方那一塊（也就是 S(x) 下的面積）剛好等於 E[X]。階梯狀的離散分配也一樣，只是變成一塊塊長方形。</p>
<div class="card"><div class="ops"><button class="op on" data-d="exp">指數（平均 2）</button><button class="op" data-d="tri">f = x/8</button><button class="op" data-d="step">離散 0,1,2,3</button></div>
<div class="fig"><svg data-k="sv"></svg></div><div class="lg"><span style="--c:var(--teal)">S(x) 下的面積</span></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);let k='exp';
  const STEP={P:[.2,.3,.4,.1],S:x=>x<0?1:x<1?.8:x<2?.5:x<3?.1:0,L:4};
  const draw=()=>{const sv=$('sv'),W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-12,y0=H-20,y1=12;
   const D=k==='step'?STEP:CD[k],L=D.L,sx=x=>x0+(x1-x0)*x/L,sy=v=>y0-(y0-y1)*v;
   let p=`${sx(0)},${sy(0)} `;for(let i=0;i<=300;i++){const x=L*i/300;p+=`${sx(x)},${sy(D.S(x))} `}p+=`${sx(L)},${sy(0)}`;
   let g=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><line class="ax" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}"/><line class="ax" x1="${x0}" y1="${sy(1)}" x2="${x1}" y2="${sy(1)}" stroke-dasharray="3 3"/>`;
   g+=`<polygon class="num" points="${p}"/>`;let q='';for(let i=0;i<=300;i++){const x=L*i/300;q+=`${sx(x)},${sy(1-D.S(x))} `}g+=`<polyline class="crv" points="${q}"/><text x="${x1-30}" y="${sy(1)-4}">F(x)</text><text x="${x0+4}" y="${sy(1)-4}">1</text>`;
   for(let t=0;t<=L;t++)g+=`<text x="${sx(t)-3}" y="${H-4}">${t}</text>`;sv.innerHTML=g;
   if(k==='step'){$('f').textContent='0.8 + 0.5 + 0.1（三塊長方形）';$('t').textContent='1.4';$('n').textContent='直接算 Σx·p(x) = 0(0.2) + 1(0.3) + 2(0.4) + 3(0.1) = 1.4，結果一樣。'}
   else{const E=num(D.S,0,k==='exp'?60:L,3000);$('f').textContent='∫₀^∞ S(x) dx';$('t').textContent=f4(E);$('n').textContent=k==='exp'?'S(x) = e^(−x/2)，積起來就是平均 2。':'S(x) = 1 − x²/16，從 0 積到 4 = 8/3。'}};
  root.addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(!d)return;k=d.dataset.d;root.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('on',x===d));draw()});ro($('sv'),draw)}},
limit:{title:'限額與自負額：切開 S 的面積',html:`<h3>限額與自負額：把面積切成兩塊</h3><p class="lede">在 x = u 切一刀：左邊那塊是 E[min(X, u)]（有限額時的期望給付，或有自負額時保戶自付的部分），右邊那塊是 E[(X − u)₊]（有自負額時保險公司的期望給付）。兩塊加起來就是 E[X]。</p>
<div class="card"><div class="ops"><button class="op on" data-d="exp">指數（平均 2）</button><button class="op" data-d="tri">f = x/8</button><button class="op" data-d="par">f = 3(1+x)⁻⁴</button></div>
<div class="fig"><svg data-k="sv"></svg></div><div class="lg"><span style="--c:var(--teal)">E[min(X, u)]</span><span style="--c:var(--amb)">E[(X − u)₊]</span></div>
<div class="sl"><span>切點 u</span><input type="range" data-k="u" min="0" max="100" value="30"><b data-k="uv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);let k='exp';
  const draw=()=>{const D=CD[k],L=D.L,u=L*$('u').value/100;$('uv').textContent=u.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-12,y0=H-20,y1=12,sx=x=>x0+(x1-x0)*x/L,sy=v=>y0-(y0-y1)*v;
   const poly=(a,b)=>{let p=`${sx(a)},${sy(0)} `;for(let i=0;i<=150;i++){const x=a+(b-a)*i/150;p+=`${sx(x)},${sy(D.S(x))} `}return p+`${sx(b)},${sy(0)}`};
   sv.innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><line class="ax" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}"/><polygon class="num" points="${poly(0,u)}"/><polygon class="cnd" style="opacity:.45" points="${poly(u,L)}"/><line x1="${sx(u)}" y1="${y0}" x2="${sx(u)}" y2="${y1}" stroke="var(--ink)" stroke-dasharray="4 3"/><text x="${sx(u)+4}" y="${y1+10}">u</text><text x="${x0+4}" y="${y1+10}">S(x)</text>`;
   const a=num(D.S,0,u,800),tot=num(D.S,0,k==='exp'?60:k==='par'?400:L,4000);
   $('f').textContent=`E[min(X, u)] = ${f4(a)}　E[(X − u)₊] = ${f4(tot-a)}`;$('t').textContent=f4(tot);$('n').textContent='右邊大字是兩塊相加 = E[X]。';};
  root.addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(!d)return;k=d.dataset.d;root.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('on',x===d));draw()});
  $('u').addEventListener('input',draw);ro($('sv'),draw)}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li>離散 <b>E[X] = Σ x p(x)</b>；連續 <b>E[X] = ∫ x f(x) dx</b>。</li>
 <li>X ≥ 0 時 <b>E[X] = ∫₀^∞ S(x) dx</b>，F 有跳點也能用，一定從 0 開始積。</li>
 <li>限額 u：<b>E[min(X, u)] = ∫₀ᵘ S(x) dx</b>。</li>
 <li>自負額 d：<b>E[(X − d)₊] = ∫_d^∞ S(x) dx = E[X] − E[min(X, d)]</b>。</li>
 <li>給付是分段或很怪的函數時：先列<b>給付表</b>，再乘機率加總。</li>
 <li>常用積分：<b>∫₀^∞ x e^(−ax) dx = 1/a²</b>；Pareto 型 <b>f = (p−1)x^(−p)</b>，平均 (p−1)/(p−2)。</li>
 <li>期望值永遠可以拆：<b>E[X + Y] = E[X] + E[Y]</b>，不需要獨立。</li></ul></div>`,init(){}},
};
const ORDER=['mean','surv','limit','tips'];
ILLUS.c07={title:'07 期望值',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
