/* 第 16 章 條件分配：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:230px;margin-bottom:6px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6.5em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:15px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.7}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
`;
const SECS={
cd:{title:'條件密度：切一片、除以面積',html:`<h3>固定 x，切一片</h3><p class="lede">三角形 0 &lt; x &lt; y &lt; 1，密度 2(x + y)。左圖拖 x，右圖是切下來的條件密度；亮的部分是 Y 大於 c 的機率。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>x</span><input type="range" data-k="x" min="0.05" max="0.9" step=".05" value=".1"><b data-k="xv"></b></div>
<div class="sl"><span>c</span><input type="range" data-k="c" min="0" max="1" step=".05" value=".5"><b data-k="cv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const x=+$('x').value,c0=+$('c').value;const c=Math.max(c0,x);$('xv').textContent=x.toFixed(2);$('cv').textContent=c0.toFixed(2);
   const fx=1+2*x-3*x*x,P=2*(x*(1-c)+(1-c*c)/2)/fx;
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||230,m=26,half=(W-3*m)/2,s=Math.min(half,H-2*m);
   const L=m,T=H-m;let o='';
   o+=`<polygon points="${L},${T} ${L+s},${T-s} ${L},${T-s}" fill="var(--teal)" fill-opacity=".12" stroke="var(--teal)"/>`;
   o+=`<line x1="${L+x*s}" y1="${T-x*s}" x2="${L+x*s}" y2="${T-s}" stroke="var(--teal)" stroke-width="3"/>`;
   o+=`<line x1="${L}" y1="${T}" x2="${L+s}" y2="${T}" stroke="var(--mut)" stroke-opacity=".5"/><line x1="${L}" y1="${T}" x2="${L}" y2="${T-s}" stroke="var(--mut)" stroke-opacity=".5"/>`;
   o+=`<text x="${L+s+2}" y="${T+12}">x</text><text x="${L-12}" y="${T-s+4}">y</text><text x="${L+x*s}" y="${T+12}" text-anchor="middle">${x.toFixed(2)}</text>`;
   // right: conditional density
   const R=2*m+half,ymax=2*(x+1)/fx*1.1;const px=y=>R+(y)*half,py=v=>T-(v/ymax)*s;
   let pts='',area='';for(let i=0;i<=40;i++){const y=x+(1-x)*i/40,v=2*(x+y)/fx;pts+=`${px(y)},${py(v)} `;if(y>=c-1e-9)area+=`${px(y)},${py(v)} `}
   o+=`<line x1="${R}" y1="${T}" x2="${R+half}" y2="${T}" stroke="var(--mut)" stroke-opacity=".5"/>`;
   if(area)o+=`<polygon points="${px(c)},${T} ${area} ${px(1)},${T}" fill="var(--teal)" fill-opacity=".35"/>`;
   o+=`<polyline points="${pts}" fill="none" stroke="var(--teal)" stroke-width="2"/>`;
   o+=`<text x="${R}" y="${T+12}">0</text><text x="${R+half}" y="${T+12}" text-anchor="end">1</text><text x="${R}" y="${T-s-6}">條件密度 f(y | x)</text>`;
   sv.innerHTML=o;
   $('t').textContent=P.toFixed(3);
   $('f').textContent=`f_X(${x.toFixed(2)}) = 1 + 2x − 3x² = ${fx.toFixed(3)}；P(Y > ${c.toFixed(2)} | X = ${x.toFixed(2)}) = 分子 ÷ ${fx.toFixed(3)}`;
   $('n').textContent=`x = 0.10、c = 0.50 就是例題 16A：0.85 ÷ 1.17 ≈ 0.7265。`};
  $('x').oninput=draw;$('c').oninput=draw;draw()}},
sl:{title:'切片：x 越大，這一片越短',html:`<h3>條件分配就是一片切片</h3><p class="lede">(X, Y) 在 x + y &lt; 1 的三角形上均勻。固定 x，Y 只能在 0 到 1 − x。這一片重新壓成面積 1，密度變成 1/(1 − x)。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>已知 X =</span><input type="range" data-k="x" min="0" max="0.9" step="0.05" value="0.3"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const x=+$('x').value,m=1-x;$('xv').textContent=x.toFixed(2);const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||230,L=24,B=22,S=Math.min(W-L-12,H-B-10);const X=v=>L+v*S,Y=v=>H-B-v*S;
   sv.innerHTML=`<path d="M${X(0)} ${Y(0)}L${X(1)} ${Y(0)}L${X(0)} ${Y(1)}Z" fill="var(--teal)" fill-opacity=".16" stroke="var(--teal)"/><path d="M${X(0)} ${Y(0)}H${X(1.05)}M${X(0)} ${Y(0)}V${Y(1.05)}" stroke="var(--mut)"/><line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(m)}" stroke="var(--amb)" stroke-width="3"/><circle cx="${X(x)}" cy="${Y(m/2)}" r="4" fill="var(--red)"/><text x="${X(x)}" y="${H-6}" text-anchor="middle">x</text><text x="${X(x)+6}" y="${Y(m)}">1 − x</text>`;
   $('t').textContent=(1/m).toFixed(2);$('f').textContent=`f(y | x) = 1/(1 − x)，0 < y < 1 − x`;$('n').textContent=`條件平均 (1 − x)/2 = ${(m/2).toFixed(3)}；條件變異數 (1 − x)²/12 = ${(m*m/12).toFixed(4)}。`};
  $('x').oninput=draw;draw()}}
};
const ORDER=['cd','sl'];
ILLUS.c16={title:'16 條件分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
