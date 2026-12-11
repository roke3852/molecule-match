/* 第 17 章 條件動差：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:220px;margin-bottom:6px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6.5em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:15px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.7}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
`;
const H={ln:(x1,y1,x2,y2,c,o,w,da)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c||'var(--mut)'}" stroke-opacity="${o==null?.5:o}" stroke-width="${w||1}"${da?` stroke-dasharray="${da}"`:''}/>`,
 tx:(x,y,s,a,c)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||'middle'}"${c?` style="fill:${c}"`:''}>${s}</text>`,
 rc:(x,y,w,h,c,o)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${c}" fill-opacity="${o==null?.5:o}"/>`,
 pa:(d,c,w,f,o)=>`<path d="${d}" fill="${f||'none'}"${f?` fill-opacity="${o||.3}"`:''} stroke="${c||'none'}" stroke-width="${w||2}" stroke-linejoin="round"/>`,
 wh:sv=>[sv.clientWidth||320,sv.clientHeight||220],
 sel:'width:100%;height:36px;border:1px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:15px inherit;padding:0 10px'};
const SECS={
cm:{title:'條件平均與條件變異數',html:`<h3>x 變，條件分配跟著變</h3><p class="lede">密度 1.2(x² + y)，0 &lt; x、y &lt; 1。拖動 x：曲線是 f(y | x)，直線是平均，淡色帶是平均 ± 一個標準差。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>x</span><input type="range" data-k="x" min="0" max="1" step=".05" value=".2"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const x=+$('x').value;$('xv').textContent=x.toFixed(2);
   const fx=x*x+0.5,m1=(x*x/2+1/3)/fx,m2=(x*x/3+1/4)/fx,v=m2-m1*m1,sd=Math.sqrt(v);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||220,L=30,R=W-14,T=H-28,B=14;
   const px=y=>L+y*(R-L),dmax=(x*x+1)/fx*1.1,py=d=>T-(d/dmax)*(T-B);
   let pts='';for(let i=0;i<=40;i++){const y=i/40;pts+=`${px(y)},${py((x*x+y)/fx)} `}
   let o=`<rect x="${px(Math.max(0,m1-sd))}" y="${B}" width="${px(Math.min(1,m1+sd))-px(Math.max(0,m1-sd))}" height="${T-B}" fill="var(--teal)" fill-opacity=".14"/>`;
   o+=`<line x1="${L}" y1="${T}" x2="${R}" y2="${T}" stroke="var(--mut)" stroke-opacity=".5"/>`;
   o+=`<polyline points="${pts}" fill="none" stroke="var(--teal)" stroke-width="2"/>`;
   o+=`<line x1="${px(m1)}" y1="${B}" x2="${px(m1)}" y2="${T}" stroke="var(--teal)" stroke-width="2" stroke-dasharray="4 3"/>`;
   o+=`<text x="${L}" y="${T+14}">0</text><text x="${R}" y="${T+14}" text-anchor="end">1</text><text x="${px(m1)}" y="${T+14}" text-anchor="middle">${m1.toFixed(2)}</text><text x="${L}" y="${B+2}">f(y | x)</text>`;
   sv.innerHTML=o;
   $('t').textContent=v.toFixed(4);
   $('f').textContent=`f_X = ${fx.toFixed(3)}；E[Y|x] = ${m1.toFixed(4)}；E[Y²|x] = ${m2.toFixed(4)}；Var = ${m2.toFixed(4)} − ${(m1*m1).toFixed(4)}`;
   $('n').textContent=`x = 0.20 就是例題 17A：Var ≈ 0.0595。`};
  $('x').oninput=draw;draw()}},
cl:{title:'條件期望曲線：沿著 x 切一片',html:`<h3>E[Y | X = x] 是 x 的函數</h3><p class="lede">在 x = x₀ 切一條窄帶，只看帶子裡的點：它們的平均高度就是 E[Y | X = x₀]，在直線 y = ρx 上；帶子裡點的上下分散，就是條件變異數 1 − ρ²。換 x₀，條件平均會跟著走，條件變異數不變。</p>
<div class="card"><div class="fig" style="height:250px"><svg data-k="sv"></svg></div>
<div class="sl"><span>ρ</span><input type="range" data-k="r" min="-1" max="1" step=".05" value=".7"><b data-k="rv"></b></div>
<div class="sl"><span>切在 x₀</span><input type="range" data-k="x" min="-2" max="2" step=".25" value="1"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const rng=(()=>{let s=11;return()=>{s=(s*16807)%2147483647;return s/2147483647}})();const Z=[];for(let i=0;i<90;i++){const u=rng()+1e-6,v=rng(),q=Math.sqrt(-2*Math.log(u));Z.push([q*Math.cos(6.2832*v),q*Math.sin(6.2832*v)])}
  const draw=()=>{const r=+$('r').value,x0=+$('x').value;$('rv').textContent=r.toFixed(2);$('xv').textContent=x0.toFixed(2);const sv=$('sv'),[W,Hh]=H.wh(sv),cx=W/2,cy=Hh/2,k=Math.min(W,Hh)/7.4,sd=Math.sqrt(Math.max(0,1-r*r));
   let o=H.ln(8,cy,W-8,cy)+H.ln(cx,6,cx,Hh-6)+H.rc(cx+(x0-.25)*k,6,.5*k,Hh-12,'var(--amb)',.18);
   Z.forEach(([a,b])=>{const x=a,y=r*a+sd*b,inn=Math.abs(x-x0)<=.25;o+=`<circle cx="${(cx+x*k).toFixed(1)}" cy="${(cy-y*k).toFixed(1)}" r="3.4" fill="${inn?'var(--amb)':'var(--teal)'}" fill-opacity="${inn?.95:.4}"/>`});
   o+=H.ln(cx-3.2*k,cy+3.2*k*r,cx+3.2*k,cy-3.2*k*r,'var(--red)',.9,2)+H.ln(cx+x0*k,cy-(r*x0+sd)*k,cx+x0*k,cy-(r*x0-sd)*k,'var(--red)',.9,2)+`<circle cx="${(cx+x0*k).toFixed(1)}" cy="${(cy-r*x0*k).toFixed(1)}" r="5" fill="var(--red)"/>`;
   sv.innerHTML=o;
   $('f').textContent=`E[Y | X = ${x0.toFixed(2)}] = ρ·x₀ = ${(r*x0).toFixed(2)}`;$('t').textContent=(1-r*r).toFixed(2);
   $('n').textContent=`Var(Y | X) = 1 − ρ² = ${(1-r*r).toFixed(2)}（紅色豎線是上下各一個標準差）。|ρ| 越大，帶子越窄。`};
  ['r','x'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['cm','cl'];
ILLUS.c17={title:'17 條件動差',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
