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
pg:{title:'Poisson 的 PGF 與機率',html:`<h3>長條是機率，曲線是 PGF</h3><p class="lede">Poisson 的 P(z) = e^(λ(z − 1))。曲線在 z = 1 一定是 1，斜率就是平均 λ；長條 pₙ 是 zⁿ 的係數。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>平均 λ</span><input type="range" data-k="l" min="0.5" max="4" step="0.5" value="2"><b data-k="lv"></b></div>
<div class="sl"><span>代入 z</span><input type="range" data-k="z" min="0" max="2" step="0.1" value="0.5"><b data-k="zv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const l=+$('l').value,z=+$('z').value;$('lv').textContent=l.toFixed(1);$('zv').textContent=z.toFixed(1);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=22,N=9,pm=[];let p=Math.exp(-l);for(let n=0;n<=N;n++){pm.push(p);p*=l/(n+1)}
   const X=n=>m+(n+0.5)/(N+1)*(W-2*m),bw=(W-2*m)/(N+1),top=0.4;const Y=y=>H-26-Math.min(y,top)/top*(H-52);let o=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/>`;
   for(let n=0;n<=N;n++)o+=`<rect x="${X(n)-bw/2+1}" y="${Y(pm[n])}" width="${bw-2}" height="${H-26-Y(pm[n])}" fill="var(--teal)" fill-opacity=".35"/><text x="${X(n)}" y="${H-10}" text-anchor="middle">${n}</text>`;
   sv.innerHTML=o;const P=Math.exp(l*(z-1));
   $('t').textContent=P.toFixed(4);
   $('f').textContent=`P(${z.toFixed(1)}) = e^(${l.toFixed(1)}(${z.toFixed(1)} − 1))`;
   $('n2').textContent=`P′(1) = ${l.toFixed(1)}（平均）；P″(1) = ${(l*l).toFixed(2)}；p₂ = ${pm[2].toFixed(4)}`};
  ['l','z'].forEach(k=>$(k).oninput=draw);draw()}},
bn:{title:'二項的 PGF 與階乘動差',html:`<h3>二項：P(z) = (1 − p + pz)ⁿ</h3><p class="lede">曲線的斜率 P′(1) = np，彎曲 P″(1) = n(n − 1)p²。拖動看階乘動差怎麼組成變異數。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>試驗 n</span><input type="range" data-k="n" min="1" max="8" step="1" value="4"><b data-k="nv"></b></div>
<div class="sl"><span>機率 p</span><input type="range" data-k="p" min="0.1" max="0.9" step="0.05" value="0.3"><b data-k="pv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const n=+$('n').value,p=+$('p').value;$('nv').textContent=n;$('pv').textContent=p.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=22,zmin=0,zmax=1.5,P=z=>Math.pow(1-p+p*z,n),top=P(zmax);
   const X=z=>m+(z-zmin)/(zmax-zmin)*(W-2*m),Y=y=>H-26-y/top*(H-52);let d='',tg='';
   for(let i=0;i<=120;i++){const z=zmin+(zmax-zmin)*i/120;d+=(i?'L':'M')+X(z).toFixed(1)+' '+Y(P(z)).toFixed(1)}
   const s=n*p;tg=`M${X(zmin)} ${Y(1+s*(zmin-1))} L${X(zmax)} ${Y(1+s*(zmax-1))}`;
   sv.innerHTML=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/><line x1="${X(1)}" y1="14" x2="${X(1)}" y2="${H-26}" stroke="var(--ink)" stroke-dasharray="3 3"/><path d="${tg}" fill="none" stroke="var(--mut)" stroke-dasharray="5 4"/><path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><circle cx="${X(1)}" cy="${Y(1)}" r="4" fill="var(--teal)"/><text x="${X(0)}" y="${H-10}" text-anchor="middle">0</text><text x="${X(1)}" y="${H-10}" text-anchor="middle">1</text>`;
   const f1=n*p,f2=n*(n-1)*p*p,v=f2+f1-f1*f1;$('t').textContent=v.toFixed(3);
   $('f').textContent=`P′(1) = ${f1.toFixed(2)}；P″(1) = ${f2.toFixed(3)}`;
   $('n2').textContent=`Var = P″(1) + P′(1) − P′(1)² = ${v.toFixed(3)}（= np(1 − p)）`};
  ['n','p'].forEach(k=>$(k).oninput=draw);draw()}},
mu:{title:'PGF 相乘：多項式乘法',html:`<h3>PGF 相乘＝多項式相乘，係數是機率</h3><p class="lede">PGF 的 zᵏ 係數是 P(N = k)。兩個獨立變數相加，PGF 相乘；乘出來的 zᵏ 係數就是和等於 k 的機率。拖動 X 與 Y 的機率，看右邊的係數怎麼由左邊的係數「交叉相乘」湊出來。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>P(X = 0)</span><input type="range" data-k="p0" min="0" max="1" step=".05" value=".3"><b data-k="p0v"></b></div>
<div class="sl"><span>P(X = 1)</span><input type="range" data-k="p1" min="0" max="1" step=".05" value=".5"><b data-k="p1v"></b></div>
<div class="sl"><span>P(Y = 0)</span><input type="range" data-k="q0" min="0" max="1" step=".05" value=".6"><b data-k="q0v"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const p0=+$('p0').value;$('p1').max=(1-p0).toFixed(2);if(+$('p1').value>1-p0)$('p1').value=(1-p0).toFixed(2);const p1=+$('p1').value,p2=Math.max(0,1-p0-p1),q0=+$('q0').value,q1=1-q0;
   $('p0v').textContent=p0.toFixed(2);$('p1v').textContent=p1.toFixed(2);$('q0v').textContent=q0.toFixed(2);
   const A=[p0,p1,p2],B=[q0,q1],C=[0,0,0,0];A.forEach((a,i)=>B.forEach((b,j)=>C[i+j]+=a*b));
   const sv=$('sv'),[W,Hh]=H.wh(sv),pw=(W-20)/3,Y=v=>Hh-34-v*(Hh-60);let o='';
   [[A,'X'],[B,'Y'],[C,'X + Y']].forEach(([arr,nm],g)=>{const x0=10+g*pw,bw=(pw-14)/4;o+=H.ln(x0,Hh-34,x0+pw-8,Hh-34);
    arr.forEach((v,k)=>{o+=H.rc(x0+bw*k+2,Y(v),bw-4,Hh-34-Y(v),g===2?'var(--teal)':'var(--amb)',.5)+H.tx(x0+bw*k+bw/2,Hh-20,['1','z','z²','z³'][k])+H.tx(x0+bw*k+bw/2,Y(v)-4,v.toFixed(2).replace(/^0/,''))});
    o+=H.tx(x0+(pw-8)/2,Hh-4,nm)});
   sv.innerHTML=o;
   $('f').textContent=`z² 的係數 = p₁q₁ + p₂q₀ = ${(p1*q1).toFixed(3)} + ${(p2*q0).toFixed(3)}`;
   $('t').textContent=C[2].toFixed(3);
   $('n').textContent=`這就是 P(X + Y = 2)。每個和的組合，就是「指數加起來等於 2」的那幾對相乘再相加。`};
  ['p0','p1','q0'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['pg','bn','mu'];
ILLUS.c28={title:'28 機率母函數',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
