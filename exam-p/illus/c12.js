/* 第 12 章 均勻分配：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:230px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.6}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
`;
const SECS={
line:{title:'均勻分配：拖動區間，看平均和變異數',html:`<h3>均勻分配的平頂長方形</h3><p class="lede">X 在 [a, c] 均勻。拖動 a、c，再拖 b：已知 X &gt; b，X 會變成 [b, c] 均勻。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>左端 a</span><input type="range" data-k="a" min="0" max="40" step="1" value="0"><b data-k="av"></b></div>
<div class="sl"><span>右端 c</span><input type="range" data-k="c" min="50" max="100" step="1" value="100"><b data-k="cv"></b></div>
<div class="sl"><span>已知 X &gt; b</span><input type="range" data-k="b" min="0" max="90" step="1" value="40"><b data-k="bv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=+$('a').value,c=+$('c').value;let b=Math.max(a,Math.min(c-1,+$('b').value));$('av').textContent=a;$('cv').textContent=c;$('bv').textContent=b;
   const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||230,L=20,B=24,top=24;const X=x=>L+x/100*(W-L-12);const h=H-B-top;
   const dens=1/(c-a);const hh=Math.min(h,h*dens/(1/50));
   sv.innerHTML=`<line x1="${L}" y1="${H-B}" x2="${W-8}" y2="${H-B}" stroke="var(--mut)"/><rect x="${X(a)}" y="${H-B-hh}" width="${X(c)-X(a)}" height="${hh}" fill="var(--teal)" fill-opacity=".18" stroke="var(--teal)"/><rect x="${X(b)}" y="${H-B-hh}" width="${X(c)-X(b)}" height="${hh}" fill="var(--teal)" fill-opacity=".42"/><text x="${X(a)}" y="${H-6}" text-anchor="middle">${a}</text><text x="${X(c)}" y="${H-6}" text-anchor="middle">${c}</text><text x="${X(b)}" y="${H-6}" text-anchor="middle">${b}</text><text x="${(X(a)+X(c))/2}" y="${H-B-hh-6}" text-anchor="middle">密度 = 1/${c-a}</text>`;
   $('t').textContent=((a+c)/2).toFixed(1);$('f').textContent=`平均 (a + c)/2 = ${(a+c)/2}；變異數 ${(c-a)}²/12 = ${((c-a)**2/12).toFixed(1)}`;
   $('n').textContent=`已知 X > ${b}：新區間 [${b}, ${c}]，條件平均 ${((b+c)/2).toFixed(1)}；P(X > ${b}) = ${((c-b)/(c-a)).toFixed(3)}`};
  ['a','c','b'].forEach(k=>$(k).oninput=draw);draw()}},
sq:{title:'兩個均勻：畫正方形，量面積',html:`<h3>兩個獨立均勻：機率 = 面積比</h3><p class="lede">X、Y 各自在 0 到 1 均勻，獨立。選一種事件，亮區面積就是機率。拖動 c 改界線。</p>
<div class="card"><div class="ops" data-k="ops"></div><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>界線 c</span><input type="range" data-k="c" min="0.1" max="1.9" step=".05" value=".5"><b data-k="cv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const M=[['|X − Y| > c',c=>(x,y)=>Math.abs(x-y)>c,'兩個角落三角形，邊長 1 − c'],['X + Y < c',c=>(x,y)=>x+y<c,'左下三角形（c ≤ 1 時）'],['X + Y > c',c=>(x,y)=>x+y>c,'右上三角形（c ≥ 1 時）'],['Y < X − c',c=>(x,y)=>y<x-c,'一個三角形，邊長 1 − c']];let cur=0;
  const draw=()=>{const c=+$('c').value;$('cv').textContent=c.toFixed(2);const ok=M[cur][1](c);
   $('ops').innerHTML=M.map((m,i)=>`<button class="op ${i===cur?'on':''}" data-i="${i}">${m[0]}</button>`).join('');
   const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||230,L=28,B=22,S=Math.min(W-L-12,H-B-8),N=40;let cells='',cnt=0;
   for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=(i+.5)/N,y=(j+.5)/N,on=ok(x,y);if(on)cnt++;cells+=`<rect x="${L+i*S/N}" y="${H-B-(j+1)*S/N}" width="${S/N+.5}" height="${S/N+.5}" fill="var(--teal)" fill-opacity="${on?.45:.06}"/>`}
   sv.innerHTML=cells+`<rect x="${L}" y="${H-B-S}" width="${S}" height="${S}" fill="none" stroke="var(--mut)"/><text x="${L}" y="${H-6}">0</text><text x="${L+S-6}" y="${H-6}">1</text><text x="${L-12}" y="${H-B-S+10}">1</text>`;
   $('t').textContent=(cnt/N/N).toFixed(3);$('f').textContent='機率 = 亮區面積 ÷ 正方形面積（= 1）';$('n').textContent=M[cur][2];
   root.querySelectorAll('.op').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()})};
  $('c').oninput=draw;draw()}},
tri:{title:'三角形上的均勻：切一刀看邊際與條件',html:`<h3>三角形區域上的均勻</h3><p class="lede">(X, Y) 在 0 &lt; y &lt; x &lt; 1 的三角形上均勻，密度是 2。拖動 x：這一刀的長度就是邊際密度，刀上仍是均勻。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>切在 x =</span><input type="range" data-k="x" min="0.05" max="1" step="0.05" value="0.6"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const x=+$('x').value;$('xv').textContent=x.toFixed(2);const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||230,L=24,B=22,S=Math.min(W-L-12,H-B-10);const X=v=>L+v*S,Y=v=>H-B-v*S;
   sv.innerHTML=`<path d="M${X(0)} ${Y(0)}L${X(1)} ${Y(0)}L${X(1)} ${Y(1)}Z" fill="var(--teal)" fill-opacity=".16" stroke="var(--teal)"/><path d="M${X(0)} ${Y(0)}H${X(1.05)}M${X(0)} ${Y(0)}V${Y(1.05)}" stroke="var(--mut)"/><line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(x)}" stroke="var(--amb)" stroke-width="3"/><circle cx="${X(x)}" cy="${Y(x/2)}" r="4" fill="var(--red)"/><text x="${X(1)}" y="${H-6}" text-anchor="middle">1</text><text x="${X(x)}" y="${H-6}" text-anchor="middle">x</text><text x="${X(x)+6}" y="${Y(x/2)-6}">平均 x/2</text>`;
   $('t').textContent=(2*x).toFixed(2);$('f').textContent=`邊際密度 f_X(x) = 2x；這一刀長度 = x`;$('n').textContent=`條件：Y 在 (0, ${x.toFixed(2)}) 均勻，平均 ${(x/2).toFixed(3)}，變異數 x²/12 = ${(x*x/12).toFixed(4)}。邊際不是均勻，條件才是。`};
  $('x').oninput=draw;draw()}}
};
const ORDER=['line','sq','tri'];
ILLUS.c12={title:'12 均勻分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
