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
const H={ln:(x1,y1,x2,y2,c,o,w,da)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c||'var(--mut)'}" stroke-opacity="${o==null?.5:o}" stroke-width="${w||1}"${da?` stroke-dasharray="${da}"`:''}/>`,
 tx:(x,y,s,a,c)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||'middle'}"${c?` style="fill:${c}"`:''}>${s}</text>`,
 rc:(x,y,w,h,c,o)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${c}" fill-opacity="${o==null?.5:o}"/>`,
 pa:(d,c,w,f,o)=>`<path d="${d}" fill="${f||'none'}"${f?` fill-opacity="${o||.3}"`:''} stroke="${c||'none'}" stroke-width="${w||2}" stroke-linejoin="round"/>`,
 wh:sv=>[sv.clientWidth||320,sv.clientHeight||220],
 sel:'width:100%;height:36px;border:1px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:15px inherit;padding:0 10px'};
const SECS={
gm:{title:'伽瑪的 MGF 與動差',html:`<h3>MGF 曲線在 0 的斜率就是平均</h3><p class="lede">M(t) = (1 − θt)⁻ⁿ，只在 t &lt; 1/θ 有定義。虛線是 t = 0 的切線，斜率 nθ 就是平均。拖 θ、n 看曲線與切線。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>尺度 θ</span><input type="range" data-k="th" min="0.5" max="4" step="0.5" value="2"><b data-k="thv"></b></div>
<div class="sl"><span>個數 n</span><input type="range" data-k="n" min="1" max="6" step="1" value="3"><b data-k="nv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const th=+$('th').value,n=+$('n').value;$('thv').textContent=th.toFixed(1);$('nv').textContent=n;
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=22,tmax=0.8/th,tmin=-1.2/th,M=t=>Math.pow(1-th*t,-n),top=4;
   const X=t=>m+(t-tmin)/(tmax-tmin)*(W-2*m),Y=y=>H-26-Math.min(y,top)/top*(H-52);let d='',tg='';
   for(let i=0;i<=160;i++){const t=tmin+(tmax-tmin)*i/160;d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(M(t)).toFixed(1)}
   const mean=n*th;tg=`M${X(tmin)} ${Y(1+mean*tmin)} L${X(tmax)} ${Y(1+mean*tmax)}`;
   sv.innerHTML=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/><line x1="${X(0)}" y1="14" x2="${X(0)}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".4"/><line x1="${X(1/th)}" y1="14" x2="${X(1/th)}" y2="${H-26}" stroke="var(--ink)" stroke-dasharray="3 3"/><path d="${tg}" fill="none" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><circle cx="${X(0)}" cy="${Y(1)}" r="4" fill="var(--teal)"/><text x="${X(0)+6}" y="${H-10}">0</text><text x="${X(1/th)}" y="${H-10}" text-anchor="middle">1/θ</text>`;
   const v=n*th*th;$('t').textContent=mean.toFixed(1);
   $('f').textContent=`M′(0) = nθ = ${mean.toFixed(1)}；M″(0) = nθ²(n + 1) = ${(n*th*th*(n+1)).toFixed(1)}`;
   $('n2').textContent=`變異數 = M″(0) − M′(0)² = nθ² = ${v.toFixed(2)}；標準差 ${Math.sqrt(v).toFixed(2)}`};
  ['th','n'].forEach(k=>$(k).oninput=draw);draw()}},
nr:{title:'常態的 MGF',html:`<h3>常態的 MGF：指數是 μt + σ²t²/2</h3><p class="lede">兩個獨立常態相乘：指數相加，所以 μ 相加、σ² 相加。拖動看和的 MGF。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>X 的 μ</span><input type="range" data-k="m1" min="-2" max="3" step="0.5" value="1"><b data-k="m1v"></b></div>
<div class="sl"><span>X 的 σ²</span><input type="range" data-k="v1" min="0.5" max="4" step="0.5" value="2"><b data-k="v1v"></b></div>
<div class="sl"><span>Y 的 μ</span><input type="range" data-k="m2" min="-2" max="3" step="0.5" value="2"><b data-k="m2v"></b></div>
<div class="sl"><span>Y 的 σ²</span><input type="range" data-k="v2" min="0.5" max="4" step="0.5" value="1"><b data-k="v2v"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const m1=+$('m1').value,v1=+$('v1').value,m2=+$('m2').value,v2=+$('v2').value;
   $('m1v').textContent=m1.toFixed(1);$('v1v').textContent=v1.toFixed(1);$('m2v').textContent=m2.toFixed(1);$('v2v').textContent=v2.toFixed(1);
   const mu=m1+m2,v=v1+v2,sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=22,tmin=-1,tmax=1,top=8;
   const X=t=>m+(t-tmin)/(tmax-tmin)*(W-2*m),Y=y=>H-26-Math.min(y,top)/top*(H-52),f=(a,b)=>t=>Math.exp(a*t+b*t*t/2);
   const path=g=>{let d='';for(let i=0;i<=120;i++){const t=tmin+(tmax-tmin)*i/120;d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(g(t)).toFixed(1)}return d};
   sv.innerHTML=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/><line x1="${X(0)}" y1="14" x2="${X(0)}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".4"/><path d="${path(f(m1,v1))}" fill="none" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="5 4"/><path d="${path(f(m2,v2))}" fill="none" stroke="var(--mut)" stroke-width="1.6"/><path d="${path(f(mu,v))}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><text x="${X(0)+6}" y="${H-10}">0</text>`;
   $('t').textContent=(mu).toFixed(1);
   $('f').textContent=`和：exp((${m1.toFixed(1)} + ${m2.toFixed(1)})t + (${v1.toFixed(1)} + ${v2.toFixed(1)})t²/2)`;
   $('n2').textContent=`X + Y ~ 常態，平均 ${mu.toFixed(1)}，變異數 ${v.toFixed(1)}；E[(X+Y)²] = ${(v+mu*mu).toFixed(2)}`};
  ['m1','v1','m2','v2'].forEach(k=>$(k).oninput=draw);draw()}},
mu:{title:'獨立相加：MGF 相乘',html:`<h3>獨立相加：MGF 相乘，參數直接加</h3><p class="lede">兩個獨立變數相加，MGF 相乘。同一家族的 MGF 相乘後還在同一家族，所以看 MGF 的形狀就能認出和是誰。柱狀是和 X + Y，琥珀線是 X，紅線是 Y。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>家族</span><select data-k="fam" style="${H.sel};grid-column:2/4"><option value="p">Poisson</option><option value="b">二項（p = 0.3）</option></select></div>
<div class="sl"><span data-k="al">λ₁</span><input type="range" data-k="a" min="0.5" max="4" step="0.5" value="1.5"><b data-k="av"></b></div>
<div class="sl"><span data-k="bl">λ₂</span><input type="range" data-k="b" min="0.5" max="4" step="0.5" value="2.5"><b data-k="bv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const pm=(f,a,K)=>{const o=[];if(f==='p'){let t=Math.exp(-a);for(let k=0;k<=K;k++){o.push(t);t*=a/(k+1)}}else{const p=.3;let t=Math.pow(1-p,a);for(let k=0;k<=K;k++){o.push(k>a?0:t);t=k<a?t*(a-k)/(k+1)*p/(1-p):0}}return o};
  let last='';
  const draw=()=>{const f=$('fam').value;
   if(f!==last){last=f;const a=$('a'),b=$('b');if(f==='p'){a.min=b.min=.5;a.max=b.max=4;a.step=b.step=.5;a.value=1.5;b.value=2.5;$('al').textContent='λ₁';$('bl').textContent='λ₂'}else{a.min=b.min=1;a.max=b.max=10;a.step=b.step=1;a.value=4;b.value=6;$('al').textContent='n₁';$('bl').textContent='n₂'}}
   const a=+$('a').value,b=+$('b').value;$('av').textContent=a;$('bv').textContent=b;
   const K=f==='p'?14:20,pX=pm(f,a,K),pY=pm(f,b,K),pS=pm(f,a+b,K),sv=$('sv'),[W,Hh]=H.wh(sv),m=18,bw=(W-2*m)/(K+1),mx=Math.max(...pX,...pY,...pS)*1.12,Y=v=>Hh-24-v/mx*(Hh-44),X=k=>m+bw*(k+.5);
   let o=H.ln(m,Hh-24,W-m,Hh-24);
   pS.forEach((v,k)=>{o+=H.rc(m+bw*k+1,Y(v),bw-2,Hh-24-Y(v),'var(--teal)',.45)});
   const line=(p,c)=>H.pa(p.map((v,k)=>(k?'L':'M')+X(k).toFixed(1)+' '+Y(v).toFixed(1)).join(''),c,2);
   o+=line(pX,'var(--amb)')+line(pY,'var(--red)');
   for(let k=0;k<=K;k+=2)o+=H.tx(X(k),Hh-9,k);
   sv.innerHTML=o;
   if(f==='p'){$('f').textContent=`e^(${a}(eᵗ−1)) · e^(${b}(eᵗ−1)) = e^(${a+b}(eᵗ−1))`;$('t').textContent=`Poisson(${a+b})`;$('n').textContent=`看到 e^(λ(eᵗ−1)) 就是 Poisson；指數上的 λ 直接相加。平均 = 變異數 = ${a+b}`}
   else{$('f').textContent=`(0.7+0.3eᵗ)^${a} · (0.7+0.3eᵗ)^${b} = (0.7+0.3eᵗ)^${a+b}`;$('t').textContent=`Bin(${a+b}, 0.3)`;$('n').textContent=`括號裡的 p 要一樣，次數才能相加。平均 ${(0.3*(a+b)).toFixed(1)}，變異數 ${(0.21*(a+b)).toFixed(2)}`}};
  $('fam').onchange=draw;['a','b'].forEach(k=>$(k).oninput=draw);draw()}},
ds:{title:'離散 MGF：係數就是機率',html:`<h3>離散 MGF：e 的指數是數值，係數是機率</h3><p class="lede">M(t) = p₁e^(1t) + p₂e^(3t) + p₃e^(5t)：每一項的指數係數告訴你 X 取哪個值，前面的係數就是該值的機率。拖動機率，看 M′(0)、M″(0) 怎麼讀出動差。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>P(X = 1)</span><input type="range" data-k="p1" min="0" max="1" step=".05" value=".3"><b data-k="p1v"></b></div>
<div class="sl"><span>P(X = 3)</span><input type="range" data-k="p2" min="0" max="1" step=".05" value=".5"><b data-k="p2v"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const p1=+$('p1').value;$('p2').max=(1-p1).toFixed(2);if(+$('p2').value>1-p1)$('p2').value=(1-p1).toFixed(2);const p2=+$('p2').value,p3=Math.max(0,1-p1-p2);
   $('p1v').textContent=p1.toFixed(2);$('p2v').textContent=p2.toFixed(2);
   const xs=[1,3,5],ps=[p1,p2,p3],sv=$('sv'),[W,Hh]=H.wh(sv),m=24,X=x=>m+(x+.5)/7*(W-2*m),Y=v=>Hh-30-v*(Hh-60);
   let o=H.ln(m,Hh-30,W-m,Hh-30);
   xs.forEach((x,i)=>{o+=H.rc(X(x)-16,Y(ps[i]),32,Hh-30-Y(ps[i]),'var(--teal)',.5)+H.tx(X(x),Y(ps[i])-6,ps[i].toFixed(2))+H.tx(X(x),Hh-12,'X = '+x)});
   sv.innerHTML=o;const m1=p1+3*p2+5*p3,m2=p1+9*p2+25*p3;
   $('f').textContent=`M′(0) = ${p1.toFixed(2)}·1 + ${p2.toFixed(2)}·3 + ${p3.toFixed(2)}·5`;
   $('t').textContent=m1.toFixed(2);
   $('n').textContent=`M″(0) = Σ x²p = ${m2.toFixed(2)}；Var = ${m2.toFixed(2)} − ${m1.toFixed(2)}² = ${(m2-m1*m1).toFixed(2)}。微分一次，指數係數 x 會掉下來。`};
  ['p1','p2'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['gm','nr','mu','ds'];
ILLUS.c27={title:'27 動差母函數',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
