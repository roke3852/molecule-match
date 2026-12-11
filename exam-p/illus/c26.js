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
mx:{title:'最大值與最小值',html:`<h3>均勻 (0, 1) 的最大值與最小值</h3><p class="lede">灰線是單筆（平的），實線是 n 筆中的最大值（往右靠），虛線是最小值（往左靠）。拖 n 看它們怎麼擠向兩端。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>筆數 n</span><input type="range" data-k="n" min="1" max="12" step="1" value="4"><b data-k="nv"></b></div>
<div class="sl"><span>門檻 x</span><input type="range" data-k="x" min="0.05" max="0.95" step="0.05" value="0.7"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const n=+$('n').value,x=+$('x').value;$('nv').textContent=n;$('xv').textContent=x.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,top=Math.max(2,n*1.0),X=t=>m+t*(W-2*m),Y=y=>H-24-Math.min(y,top)/top*(H-50);
   const fmx=t=>n*Math.pow(t,n-1),fmn=t=>n*Math.pow(1-t,n-1);let a='',b='',sh='M'+X(x)+' '+(H-24);
   for(let i=0;i<=100;i++){const t=i/100;a+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(fmx(t)).toFixed(1);b+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(fmn(t)).toFixed(1)}
   for(let i=0;i<=100;i++){const t=x+(1-x)*i/100;sh+='L'+X(t).toFixed(1)+' '+Y(fmx(t)).toFixed(1)}sh+='L'+X(1)+' '+(H-24)+'Z';
   sv.innerHTML=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${sh}" fill="var(--teal)" fill-opacity=".25"/><line x1="${X(0)}" y1="${Y(1)}" x2="${X(1)}" y2="${Y(1)}" stroke="var(--mut)" stroke-width="1.4"/><path d="${b}" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="5 4"/><path d="${a}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><line x1="${X(x)}" y1="20" x2="${X(x)}" y2="${H-24}" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${X(0)}" y="${H-10}" text-anchor="middle">0</text><text x="${X(1)}" y="${H-10}" text-anchor="middle">1</text><text x="${X(x)}" y="${H-10}" text-anchor="middle">${x.toFixed(2)}</text>`;
   $('t').textContent=(1-Math.pow(x,n)).toFixed(4);
   $('f').textContent=`P(最大值 > ${x.toFixed(2)}) = 1 − ${x.toFixed(2)}^${n}`;
   $('n2').textContent=`最大值期望 ${(n/(n+1)).toFixed(3)}；最小值期望 ${(1/(n+1)).toFixed(3)}；P(最小值 > x) = ${Math.pow(1-x,n).toFixed(4)}`};
  ['n','x'].forEach(k=>$(k).oninput=draw);draw()}},
os:{title:'第 k 個順序統計量',html:`<h3>均勻 (0, 1) 的第 k 小</h3><p class="lede">n 筆均勻樣本把 (0, 1) 分成 n + 1 段，第 k 小平均落在 k/(n + 1)。曲線是它的密度。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>筆數 n</span><input type="range" data-k="n" min="1" max="12" step="1" value="5"><b data-k="nv"></b></div>
<div class="sl"><span>第 k 小</span><input type="range" data-k="k" min="1" max="12" step="1" value="3"><b data-k="kv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const lf=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s};
  const draw=()=>{const n=+$('n').value;$('k').max=n;const k=Math.min(+$('k').value,n);$('nv').textContent=n;$('kv').textContent=k;
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,c=lf(n)-lf(k-1)-lf(n-k),f=t=>t<=0||t>=1?(k===1&&t<=0?n:0):Math.exp(c+(k-1)*Math.log(t)+(n-k)*Math.log(1-t));
   let top=0;for(let i=1;i<100;i++)top=Math.max(top,f(i/100));top=Math.max(top,1);const X=t=>m+t*(W-2*m),Y=y=>H-24-Math.min(y,top)/top*(H-50);
   let d='',a='M'+X(0)+' '+(H-24);for(let i=0;i<=100;i++){const t=Math.min(Math.max(i/100,0.002),0.998);d+=(i?'L':'M')+X(i/100).toFixed(1)+' '+Y(f(t)).toFixed(1);a+='L'+X(i/100).toFixed(1)+' '+Y(f(t)).toFixed(1)}a+='L'+X(1)+' '+(H-24)+'Z';
   const mu=k/(n+1);let o=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${a}" fill="var(--teal)" fill-opacity=".2"/><path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.4"/>`;
   for(let j=1;j<=n;j++)o+=`<line x1="${X(j/(n+1))}" y1="${H-24}" x2="${X(j/(n+1))}" y2="${H-18}" stroke="var(--mut)"/>`;
   o+=`<line x1="${X(mu)}" y1="20" x2="${X(mu)}" y2="${H-24}" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${X(mu)}" y="${H-6}" text-anchor="middle">${mu.toFixed(2)}</text>`;sv.innerHTML=o;
   let pr=0;for(let j=0;j<=k-1;j++){pr+=Math.exp(lf(n)-lf(j)-lf(n-j)+j*Math.log(0.5)+(n-j)*Math.log(0.5))}
   $('t').textContent=mu.toFixed(3);
   $('f').textContent=`E[Y${k}] = ${k}/(${n} + 1)`;
   $('n2').textContent=`P(第 ${k} 小 > 0.5) = P(至多 ${k-1} 個小於 0.5) = ${pr.toFixed(4)}`};
  ['n','k'].forEach(q=>$(q).oninput=draw);draw()}}
};
const ORDER=['mx','os'];
ILLUS.c26={title:'26 順序統計量',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
