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
zr:{title:'Z = X/Y 的範圍',html:`<h3>w 的範圍會隨 z 變</h3><p class="lede">X 均勻 (0, 1)，Y 均勻 (1, 2)，Z = X/Y，W = Y。w 要同時滿足 1 < w < 2 與 w < 1/z。拉 z 看積分的上限怎麼換。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>門檻 z</span><input type="range" data-k="z" min="0.05" max="1" step="0.05" value="0.3"><b data-k="zv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const dens=z=>{const u=Math.min(2,1/z);return u>1?(u*u-1)/2:0};
  const draw=()=>{const z=+$('z').value;$('zv').textContent=z.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=24,X=t=>m+t*(W-2*m),Y=v=>H-26-v/2.2*(H-52);
   let d='';for(let i=1;i<=100;i++){const t=i/100;d+=(i>1?'L':'M')+X(t).toFixed(1)+' '+Y(dens(t)).toFixed(1)}
   const u=Math.min(2,1/z);
   sv.innerHTML=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><circle cx="${X(z)}" cy="${Y(dens(z))}" r="5" fill="var(--teal)"/><line x1="${X(z)}" y1="${Y(dens(z))}" x2="${X(z)}" y2="${H-26}" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${X(0)}" y="${H-10}" text-anchor="middle">0</text><text x="${X(0.5)}" y="${H-10}" text-anchor="middle">0.5</text><text x="${X(1)}" y="${H-10}" text-anchor="middle">1</text>`;
   $('t').textContent=dens(z).toFixed(4);
   $('f').textContent=`w 從 1 到 ${u.toFixed(2)}，f_Z(${z.toFixed(2)}) = ∫ w dw`;
   $('n2').textContent=z<0.5?'z < 0.5：上限卡在 2，密度固定 1.5':'z ≥ 0.5：上限是 1/z，密度 (1/z² − 1)/2'};
  $('z').oninput=draw;draw()}},
sm:{title:'Z = Y − X 的邊際',html:`<h3>兩個指數相減</h3><p class="lede">X、Y 獨立，都是平均 1 的指數；Z = Y − X。邊際密度是對 w 積分，結果是對稱的雙邊指數 e^(−|z|)/2。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>門檻 z</span><input type="range" data-k="z" min="-3" max="3" step="0.25" value="1"><b data-k="zv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const f=z=>Math.exp(-Math.abs(z))/2;
  const draw=()=>{const z=+$('z').value;$('zv').textContent=z.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=22,X=t=>m+(t+3)/6*(W-2*m),Y=v=>H-26-v/0.55*(H-52);
   let d='',sh='M'+X(z)+' '+(H-26);for(let i=0;i<=120;i++){const t=-3+i*0.05;d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(f(t)).toFixed(1);if(t>=z)sh+='L'+X(t).toFixed(1)+' '+Y(f(t)).toFixed(1)}sh+='L'+X(3)+' '+(H-26)+'Z';
   sv.innerHTML=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${sh}" fill="var(--teal)" fill-opacity=".25"/><path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><line x1="${X(z)}" y1="12" x2="${X(z)}" y2="${H-26}" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${X(-3)}" y="${H-10}" text-anchor="middle">−3</text><text x="${X(0)}" y="${H-10}" text-anchor="middle">0</text><text x="${X(3)}" y="${H-10}" text-anchor="middle">3</text>`;
   const P=z>=0?Math.exp(-z)/2:1-Math.exp(z)/2;$('t').textContent=P.toFixed(4);
   $('f').textContent=`P(Z > ${z.toFixed(2)})`;
   $('n2').textContent=`密度 f_Z(${z.toFixed(2)}) = ${f(z).toFixed(3)}`};
  $('z').oninput=draw;draw()}},
jc:{title:'Jacobian：面積放大倍率',html:`<h3>Jacobian ＝ 變換把面積放大幾倍</h3><p class="lede">U、V 均勻分布在邊長 1 的正方形（密度 1）。令 X = aU + bV、Y = cU + dV，正方形變成平行四邊形。面積被放大 |ad − bc| 倍，同樣的總機率 1 攤得更開，所以密度要除以這個倍數。</p>
<div class="card"><div class="fig" style="height:230px"><svg data-k="sv"></svg></div>
<div class="sl"><span>a</span><input type="range" data-k="a" min="-3" max="3" step=".5" value="2"><b data-k="av"></b></div>
<div class="sl"><span>b</span><input type="range" data-k="b" min="-3" max="3" step=".5" value="1"><b data-k="bv"></b></div>
<div class="sl"><span>c</span><input type="range" data-k="c" min="-3" max="3" step=".5" value="0"><b data-k="cv"></b></div>
<div class="sl"><span>d</span><input type="range" data-k="d" min="-3" max="3" step=".5" value="1.5"><b data-k="dv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=+$('a').value,b=+$('b').value,c=+$('c').value,d=+$('d').value;['a','b','c','d'].forEach(k=>$(k+'v').textContent=$(k).value);
   const J=a*d-b*c,P=[[0,0],[a,c],[a+b,c+d],[b,d]],sv=$('sv'),[W,Hh]=H.wh(sv),m=14,pw=(W-3*m)*.38,rw=(W-3*m)-pw;
   const xs=P.map(p=>p[0]).concat([0,1]),ys=P.map(p=>p[1]).concat([0,1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),sc=Math.min(rw/(x1-x0||1),(Hh-30)/(y1-y0||1)),ox=2*m+pw+(rw-(x1-x0)*sc)/2,oy=Hh-18-((Hh-30)-(y1-y0)*sc)/2;
   const RX=x=>ox+(x-x0)*sc,RY=y=>oy-(y-y0)*sc,ss=Math.min(pw,Hh-40),LX=u=>m+u*ss,LY=v=>Hh-18-v*ss;
   let o=H.rc(LX(0),LY(1),ss,ss,'var(--teal)',.3)+H.pa(`M${LX(0)} ${LY(0)}L${LX(1)} ${LY(0)}L${LX(1)} ${LY(1)}L${LX(0)} ${LY(1)}Z`,'var(--teal)',1.5)+H.tx(m+ss/2,Hh-3,'(U, V) 面積 1');
   o+=H.pa(`M${RX(0)} ${RY(0)}L${RX(1)} ${RY(0)}L${RX(1)} ${RY(1)}L${RX(0)} ${RY(1)}Z`,'var(--mut)',1)+'';
   if(Math.abs(J)>1e-9){o+=H.pa('M'+P.map(p=>RX(p[0]).toFixed(1)+' '+RY(p[1]).toFixed(1)).join('L')+'Z','var(--amb)',2,'var(--amb)',.28)}
   else o+=H.ln(RX(0),RY(0),RX(a+b),RY(c+d),'var(--amb)',.9,2.5);
   o+=H.tx(2*m+pw+rw/2,Hh-3,'(X, Y)：灰線是原來的單位正方形');
   sv.innerHTML=o;
   $('f').textContent=`|J| = |ad − bc| = |${a}·${d} − ${b}·${c}| = ${Math.abs(J).toFixed(2)}`;
   $('t').textContent=Math.abs(J)>1e-9?(1/Math.abs(J)).toFixed(3):'—';
   $('n').textContent=Math.abs(J)>1e-9?`平行四邊形面積 = ${Math.abs(J).toFixed(2)}，所以 f(x, y) = 1/|J| = ${(1/Math.abs(J)).toFixed(3)}（在平行四邊形內）`:'面積為 0：整個壓成一條線，不再有二維密度。這時 X、Y 不能同時當作獨立的兩個變數。'};
  ['a','b','c','d'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['zr','sm','jc'];
ILLUS.c30={title:'30 多變數變換',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
