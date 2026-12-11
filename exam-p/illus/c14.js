/* 第 14 章 聯合動差：互動圖解（原創內容） */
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
.res .f{font:15px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.7}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
.tb{border-collapse:collapse;margin:8px auto;font-variant-numeric:tabular-nums}.tb td,.tb th{border:1px solid var(--rule);padding:7px 10px;text-align:center;min-width:48px}.tb th{color:var(--mut);font-weight:600}.tb small{display:block;color:var(--mut);font-size:11px}
`;
const SECS={
gtab:{title:'E[g(X, Y)]：每格 g 乘機率',html:`<h3>期望值 = 每一格的 g × 機率，再加起來</h3><p class="lede">選一個 g。表裡每一格上面是機率，下面是 g 的值；右邊算出加權總和。</p>
<div class="card"><div class="ops" data-k="ops"></div><table class="tb" data-k="tb"></table><div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const P=[[.2,.3],[.1,.4]];const GS=[['X + Y',(x,y)=>x+y],['XY',(x,y)=>x*y],['max(X, Y)',(x,y)=>Math.max(x,y)],['X²',(x,y)=>x*x]];let cur=1;
  const draw=()=>{$('ops').innerHTML=GS.map((m,i)=>`<button class="op ${i===cur?'on':''}" data-i="${i}">${m[0]}</button>`).join('');
   const g=GS[cur][1];let s=0,parts=[];
   $('tb').innerHTML='<tr><th></th><th>Y = 1</th><th>Y = 2</th></tr>'+P.map((r,i)=>`<tr><th>X = ${i+1}</th>${r.map((p,j)=>{const v=g(i+1,j+1);s+=p*v;parts.push(`${v}×${p}`);return `<td>${p.toFixed(1)}<small>g = ${v}</small></td>`}).join('')}</tr>`).join('');
   $('t').textContent=s.toFixed(2);$('f').textContent=parts.join(' + ');$('n').textContent=`E[${GS[cur][0]}] = 每格 g × 機率 的總和`;
   root.querySelectorAll('.op').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()})};draw()}},
mm:{title:'最大值與最小值：均勻正方形',html:`<h3>max 與 min 的平均</h3><p class="lede">X、Y 各自在 [0, θ] 均勻、獨立。拖動 θ，看 E[max]、E[min] 與 E[X + Y] 的關係。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div><div class="sl"><span>θ</span><input type="range" data-k="th" min="1" max="10" step="1" value="6"><b data-k="tv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const th=+$('th').value;$('tv').textContent=th;const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||230,L=26,B=22,S=Math.min(W-L-12,H-B-8);const X=v=>L+v/th*S,Y=v=>H-B-v/th*S;
   sv.innerHTML=`<polygon points="${X(0)},${Y(0)} ${X(th)},${Y(0)} ${X(th)},${Y(th)}" fill="var(--teal)" fill-opacity=".25"/><rect x="${L}" y="${Y(th)}" width="${S}" height="${S}" fill="none" stroke="var(--mut)"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(th)}" y2="${Y(th)}" stroke="var(--teal)" stroke-width="2"/><text x="${X(th*.62)}" y="${Y(th*.22)}">X &gt; Y：max = X</text><text x="${X(th*.06)}" y="${Y(th*.88)}">X &lt; Y：max = Y</text><text x="${L}" y="${H-6}">0</text><text x="${L+S-10}" y="${H-6}">${th}</text>`;
   $('t').textContent=(2*th/3).toFixed(2);$('f').textContent=`E[max] = 2θ/3 = ${(2*th/3).toFixed(2)}；E[min] = θ/3 = ${(th/3).toFixed(2)}`;$('n').textContent=`相加 = θ = ${th} = E[X + Y]。對稱，所以 X > Y 那一半就能代表全部。`};
  $('th').oninput=draw;draw()}},
exy:{title:'E[XY]：每一格乘起來再加',html:`<h3>聯合表上算 E[XY]</h3><p class="lede">X、Y 都取 1、2、3。每格的值 xy 乘上該格機率，全部加起來就是 E[XY]。拖動「相依程度」：0 是獨立，1 是 X = Y 的對角線。</p>
<div class="card"><div class="fig" style="height:240px"><svg data-k="sv"></svg></div>
<div class="sl"><span>相依程度</span><input type="range" data-k="a" min="0" max="1" step="0.05" value="0"><b data-k="av"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=+$('a').value;$('av').textContent=a.toFixed(2);const P=(i,j)=>(1-a)/9+(i===j?a/3:0);let E=0;for(let i=1;i<=3;i++)for(let j=1;j<=3;j++)E+=i*j*P(i-1,j-1);
   const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||240,L=26,B=24,S=Math.min((W-L-10)/3,(H-B-10)/3);let g='';
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){const p=P(i,j);g+=`<rect x="${L+i*S}" y="${H-B-(j+1)*S}" width="${S-3}" height="${S-3}" rx="6" fill="var(--teal)" fill-opacity="${(0.1+p*2.2).toFixed(2)}" stroke="var(--rule)"/><text x="${L+i*S+S/2-1}" y="${H-B-j*S-S/2-4}" text-anchor="middle" style="fill:var(--ink);font-weight:600">${p.toFixed(3).replace(/^0/,'')}</text><text x="${L+i*S+S/2-1}" y="${H-B-j*S-S/2+11}" text-anchor="middle">xy=${(i+1)*(j+1)}</text>`}
   for(let k=0;k<3;k++)g+=`<text x="${L+k*S+S/2}" y="${H-6}" text-anchor="middle">x=${k+1}</text><text x="${L-6}" y="${H-B-k*S-S/2+4}" text-anchor="end">${k+1}</text>`;
   sv.innerHTML=g;$('t').textContent=E.toFixed(3);$('f').textContent=`E[XY] = Σ xy·p(x,y) = ${E.toFixed(3)}；E[X]E[Y] = 2×2 = 4`;$('n').textContent=`Cov = ${(E-4).toFixed(3)}。獨立時 Cov = 0；越靠對角線，同向越強。`};
  $('a').oninput=draw;draw()}}
};
const ORDER=['gtab','mm','exy'];
ILLUS.c14={title:'14 聯合動差',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
