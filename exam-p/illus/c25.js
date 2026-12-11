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
mn:{title:'樣本平均越多越像常態',html:`<h3>指數樣本平均：精確 vs 常態近似</h3><p class="lede">每筆是平均 1 的指數（很偏）。實線是 n 筆平均的真實分配（Gamma），虛線是常態近似。拖 n，看兩條線越靠越近。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>筆數 n</span><input type="range" data-k="n" min="1" max="100" step="1" value="10"><b data-k="nv"></b></div>
<div class="sl"><span>門檻 x</span><input type="range" data-k="x" min="1" max="2" step="0.05" value="1.3"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const lg=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s};
  const draw=()=>{const n=+$('n').value,x=+$('x').value;$('nv').textContent=n;$('xv').textContent=x.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,xmin=0,xmax=Math.max(2.2,1+4/Math.sqrt(n));
   const sd=1/Math.sqrt(n),gam=t=>t<=0?0:Math.exp(n*Math.log(n)+(n-1)*Math.log(t)-n*t-lg(n-1)),nor=t=>Math.exp(-(t-1)*(t-1)/(2*sd*sd))/(sd*Math.sqrt(2*Math.PI));
   let top=0;for(let i=0;i<=200;i++){const t=xmin+(xmax-xmin)*i/200;if(t>0.05)top=Math.max(top,gam(t),nor(t))}
   const X=t=>m+(t-xmin)/(xmax-xmin)*(W-2*m),Y=y=>H-24-Math.min(y,top)/top*(H-50);
   let g='',h='';for(let i=0;i<=200;i++){const t=xmin+(xmax-xmin)*i/200;g+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(gam(t)).toFixed(1);h+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(nor(t)).toFixed(1)}
   sv.innerHTML=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${g}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><path d="${h}" fill="none" stroke="var(--mut)" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="${X(x)}" y1="20" x2="${X(x)}" y2="${H-24}" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${X(1)}" y="${H-10}" text-anchor="middle">1</text><text x="${X(x)}" y="${H-10}" text-anchor="middle">${x.toFixed(2)}</text>`;
   let ex=0,tm=Math.exp(-n*x),term=tm;for(let k=0;k<n;k++){ex+=term;term*=n*x/(k+1)}
   const z=(x-1)*Math.sqrt(n);const erf=v=>{const s=v<0?-1:1;v=Math.abs(v);const t=1/(1+0.3275911*v);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-v*v))};
   const ap=1-0.5*(1+erf(z/Math.SQRT2));
   $('t').textContent=ap.toFixed(4);
   $('f').textContent=`X̄ 平均 1、標準差 1/√${n} = ${sd.toFixed(3)}；z = ${z.toFixed(2)}`;
   $('n2').textContent=`P(X̄ > ${x.toFixed(2)}) 常態近似 ${ap.toFixed(4)}；精確 ${ex.toFixed(4)}`};
  ['n','x'].forEach(k=>$(k).oninput=draw);draw()}},
cc:{title:'連續性校正',html:`<h3>二項：長條 vs 常態曲線</h3><p class="lede">長條是真實的整數機率，曲線是常態近似。深色長條是 N ≥ k。曲線要從 k − 0.5 開始算才對得準。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>試驗 n</span><input type="range" data-k="n" min="10" max="100" step="1" value="40"><b data-k="nv"></b></div>
<div class="sl"><span>機率 p</span><input type="range" data-k="p" min="0.1" max="0.9" step="0.05" value="0.5"><b data-k="pv"></b></div>
<div class="sl"><span>門檻 k</span><input type="range" data-k="k" min="0" max="100" step="1" value="24"><b data-k="kv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const erf=v=>{const s=v<0?-1:1;v=Math.abs(v);const t=1/(1+0.3275911*v);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-v*v))};
  const Ph=z=>0.5*(1+erf(z/Math.SQRT2));
  const draw=()=>{const n=+$('n').value,p=+$('p').value;$('k').max=n;let k=Math.min(+$('k').value,n);
   $('nv').textContent=n;$('pv').textContent=p.toFixed(2);$('kv').textContent=k;
   const mu=n*p,sd=Math.sqrt(n*p*(1-p)),pm=[];let lc=n*Math.log(1-p);pm[0]=Math.exp(lc);for(let j=1;j<=n;j++)pm[j]=pm[j-1]*(n-j+1)/j*p/(1-p);
   const lo=Math.max(0,Math.floor(mu-4*sd)),hi=Math.min(n,Math.ceil(mu+4*sd)),sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=18;
   const X=j=>m+(j-lo+0.5)/(hi-lo+1)*(W-2*m),bw=(W-2*m)/(hi-lo+1);let top=0;for(let j=lo;j<=hi;j++)top=Math.max(top,pm[j]);top=Math.max(top,1/(sd*Math.sqrt(2*Math.PI)));
   const Y=y=>H-24-y/top*(H-50);let o=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/>`;
   for(let j=lo;j<=hi;j++)o+=`<rect x="${X(j)-bw/2+0.5}" y="${Y(pm[j])}" width="${Math.max(bw-1,1)}" height="${H-24-Y(pm[j])}" fill="var(--teal)" fill-opacity="${j>=k?.55:.18}"/>`;
   let d='';for(let i=0;i<=160;i++){const t=lo-0.5+(hi-lo+1)*i/160;d+=(i?'L':'M')+(m+(t-lo+0.5)/(hi-lo+1)*(W-2*m)).toFixed(1)+' '+Y(Math.exp(-(t-mu)*(t-mu)/(2*sd*sd))/(sd*Math.sqrt(2*Math.PI))).toFixed(1)}
   o+=`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="${X(Math.round(mu))}" y="${H-10}" text-anchor="middle">${Math.round(mu)}</text>`;sv.innerHTML=o;
   let ex=0;for(let j=k;j<=n;j++)ex+=pm[j];const c1=1-Ph((k-0.5-mu)/sd),c0=1-Ph((k-mu)/sd);
   $('t').textContent=c1.toFixed(4);
   $('f').textContent=`平均 ${mu.toFixed(1)}，標準差 ${sd.toFixed(2)}；精確 P(N ≥ ${k}) = ${ex.toFixed(4)}`;
   $('n2').textContent=`校正（k − 0.5）${c1.toFixed(4)}；沒校正 ${c0.toFixed(4)}`};
  ['n','p','k'].forEach(q=>$(q).oninput=draw);draw()}}
};
const ORDER=['mn','cc'];
ILLUS.c25={title:'25 中央極限定理',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
