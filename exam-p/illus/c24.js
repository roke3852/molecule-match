/* 第 23 章 常態分配：互動圖解（原創內容） */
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
function erf(x){const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y}
const Phi=z=>0.5*(1+erf(z/Math.SQRT2)),phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const bell=(sv,mu,sg,lo,hi,extra)=>{const W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,xmin=mu-4*sg,xmax=mu+4*sg;
 const X=x=>m+(x-xmin)/(xmax-xmin)*(W-2*m),pk=1/(sg*Math.sqrt(2*Math.PI)),Y=y=>H-24-y/pk*(H-50);
 const f=x=>pk*Math.exp(-(x-mu)*(x-mu)/(2*sg*sg));let d='',a='';const N=140;
 for(let i=0;i<=N;i++){const x=xmin+(xmax-xmin)*i/N;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}
 const a0=Math.max(lo,xmin),a1=Math.min(hi,xmax);
 if(a1>a0){a='M'+X(a0).toFixed(1)+' '+(H-24);for(let i=0;i<=N;i++){const x=a0+(a1-a0)*i/N;a+='L'+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}a+='L'+X(a1).toFixed(1)+' '+(H-24)+'Z'}
 let o=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/>`;
 if(a)o+=`<path d="${a}" fill="var(--teal)" fill-opacity=".3"/>`;
 o+=`<path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.2"/>`;
 for(let k=-3;k<=3;k++){const x=mu+k*sg;o+=`<text x="${X(x)}" y="${H-10}" text-anchor="middle">${k===0?'μ':(k>0?'+':'−')+Math.abs(k)+'σ'}</text>`}
 if(extra)o+=extra(X,Y,f);sv.innerHTML=o};
const SECS={
bv:{title:'二元常態的橢圓',html:`<h3>相關係數怎麼改變形狀</h3><p class="lede">兩圈橢圓是 1 與 2 個標準差的等密度線，斜線是 E[Y | X = x]。ρ 越大，橢圓越扁、直線越陡。</p>
<div class="card"><div class="fig" style="height:260px"><svg data-k="sv"></svg></div>
<div class="sl"><span>相關 ρ</span><input type="range" data-k="r" min="-0.95" max="0.95" step="0.05" value="0.7"><b data-k="rv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const r=+$('r').value,sv=$('sv');const W=sv.clientWidth||320,H=sv.clientHeight||260,cx=W/2,cy=H/2,u=Math.min(W,H)/6.4;
   $('rv').textContent=r.toFixed(2);const q=Math.sqrt(1-r*r);let o=`<line x1="10" y1="${cy}" x2="${W-10}" y2="${cy}" stroke="var(--mut)" stroke-opacity=".4"/><line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="var(--mut)" stroke-opacity=".4"/>`;
   for(const k of [1,2]){let d='';for(let i=0;i<=72;i++){const t=i/72*2*Math.PI,x=k*Math.cos(t),y=k*(r*Math.cos(t)+q*Math.sin(t));d+=(i?'L':'M')+(cx+x*u).toFixed(1)+' '+(cy-y*u).toFixed(1)}o+=`<path d="${d}Z" fill="var(--teal)" fill-opacity="${k===1?.18:.07}" stroke="var(--teal)" stroke-width="1.6"/>`}
   o+=`<line x1="${cx-3*u}" y1="${cy+3*r*u}" x2="${cx+3*u}" y2="${cy-3*r*u}" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="${W-12}" y="${H-8}" text-anchor="end">X</text><text x="${cx+6}" y="16">Y</text>`;
   sv.innerHTML=o;
   $('t').textContent=(1-r*r).toFixed(2);
   $('f').textContent=`斜率 = ρ（兩者標準化後）= ${r.toFixed(2)}`;
   $('n2').textContent=`條件變異數是原本的 1 − ρ² = ${(1-r*r).toFixed(2)} 倍`};
  $('r').oninput=draw;draw()}},
cd:{title:'條件分配 vs 原分配',html:`<h3>知道 Y 之後，X 變窄、也被推動</h3><p class="lede">灰線是 X 原本的分配（平均 160、標準差 20，代表體重）；實線是已知 Y（身高 z 值）後的 X。要看的是 P(X &lt; 180)。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>相關 ρ</span><input type="range" data-k="r" min="-0.95" max="0.95" step="0.05" value="0.7"><b data-k="rv"></b></div>
<div class="sl"><span>Y 的 z 值</span><input type="range" data-k="z" min="-3" max="3" step="0.1" value="0.6"><b data-k="zv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const r=+$('r').value,z=+$('z').value;$('rv').textContent=r.toFixed(2);$('zv').textContent=z.toFixed(1);
   const mu=160,sg=20,m=mu+r*sg*z,s=sg*Math.sqrt(1-r*r),sv=$('sv');
   const W=sv.clientWidth||320,H=sv.clientHeight||210,mg=18,xmin=80,xmax=240,X=x=>mg+(x-xmin)/(xmax-xmin)*(W-2*mg),pk=1/(s*Math.sqrt(2*Math.PI)),pk0=1/(sg*Math.sqrt(2*Math.PI)),top=Math.max(pk,pk0),Y=y=>H-24-y/top*(H-50);
   const cur=(mm,ss)=>{let d='';for(let i=0;i<=140;i++){const x=xmin+(xmax-xmin)*i/140;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(Math.exp(-(x-mm)*(x-mm)/(2*ss*ss))/(ss*Math.sqrt(2*Math.PI))).toFixed(1)}return d};
   let a='M'+X(xmin)+' '+(H-24);for(let i=0;i<=100;i++){const x=xmin+(180-xmin)*i/100;a+='L'+X(x).toFixed(1)+' '+Y(Math.exp(-(x-m)*(x-m)/(2*s*s))/(s*Math.sqrt(2*Math.PI))).toFixed(1)}a+='L'+X(180)+' '+(H-24)+'Z';
   sv.innerHTML=`<line x1="${mg}" y1="${H-24}" x2="${W-mg}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${a}" fill="var(--teal)" fill-opacity=".28"/><path d="${cur(mu,sg)}" fill="none" stroke="var(--mut)" stroke-width="1.8" stroke-dasharray="5 4"/><path d="${cur(m,s)}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><line x1="${X(180)}" y1="20" x2="${X(180)}" y2="${H-24}" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${X(180)}" y="${H-10}" text-anchor="middle">180</text><text x="${X(160)}" y="${H-10}" text-anchor="middle">160</text>`;
   const p=0.5*(1+(function(x){const sgn=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);return sgn*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))})(((180-m)/s)/Math.SQRT2));
   $('t').textContent=p.toFixed(4);
   $('f').textContent=`條件平均 ${mu} + ${r.toFixed(2)}×${sg}×${z.toFixed(1)} = ${m.toFixed(1)}；標準差 ${sg}√(1 − ρ²) = ${s.toFixed(2)}`;
   $('n2').textContent=`P(X < 180 | Y) = Φ((180 − ${m.toFixed(1)})/${s.toFixed(2)})`};
  ['r','z'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['bv','cd'];
ILLUS.c24={title:'24 二元常態',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
