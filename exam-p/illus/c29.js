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
tr:{title:'單調變換 Y = Uᵃ',html:`<h3>均勻 (0, 1) 取 a 次方</h3><p class="lede">U 均勻 (0, 1)，Y = Uᵃ。反函數 h(y) = y^(1/a)，密度 f_Y = (1/a)y^(1/a − 1)。a 大時 Y 擠向 0（密度往左堆高）。陰影是 P(Y ≤ y)。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>次方 a</span><input type="range" data-k="a" min="0.25" max="4" step="0.25" value="2"><b data-k="av"></b></div>
<div class="sl"><span>門檻 y</span><input type="range" data-k="y" min="0.05" max="0.95" step="0.05" value="0.25"><b data-k="yv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=+$('a').value,y=+$('y').value;$('av').textContent=a.toFixed(2);$('yv').textContent=y.toFixed(2);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=22,top=4,X=t=>m+t*(W-2*m),Y=v=>H-26-Math.min(v,top)/top*(H-52),f=t=>(1/a)*Math.pow(t,1/a-1);
   let d='',sh='M'+X(0.004)+' '+(H-26);for(let i=1;i<=200;i++){const t=i/200;d+=(i>1?'L':'M')+X(t).toFixed(1)+' '+Y(f(t)).toFixed(1);if(t<=y)sh+='L'+X(t).toFixed(1)+' '+Y(f(t)).toFixed(1)}sh+='L'+X(y)+' '+(H-26)+'Z';
   sv.innerHTML=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${sh}" fill="var(--teal)" fill-opacity=".25"/><path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><line x1="${X(y)}" y1="16" x2="${X(y)}" y2="${H-26}" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${X(0)}" y="${H-10}" text-anchor="middle">0</text><text x="${X(1)}" y="${H-10}" text-anchor="middle">1</text><text x="${X(y)}" y="${H-10}" text-anchor="middle">${y.toFixed(2)}</text>`;
   const F=Math.pow(y,1/a);$('t').textContent=F.toFixed(4);
   $('f').textContent=`F_Y(${y.toFixed(2)}) = P(U ≤ ${y.toFixed(2)}^(1/${a.toFixed(2)})) = ${y.toFixed(2)}^${(1/a).toFixed(2)}`;
   $('n2').textContent=`密度 f_Y(${y.toFixed(2)}) = ${f(y).toFixed(3)}；E[Y] = 1/(a + 1) = ${(1/(a+1)).toFixed(3)}`};
  ['a','y'].forEach(k=>$(k).oninput=draw);draw()}},
sq:{title:'二對一：Y = X²',html:`<h3>三角形密度的平方</h3><p class="lede">X 的密度 1 − |x|（−1 到 1）。Y = X² ≤ y ⇔ X 落在 −√y 到 √y。陰影就是 P(Y ≤ y)，兩邊都要算。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>門檻 y</span><input type="range" data-k="y" min="0.02" max="1" step="0.02" value="0.25"><b data-k="yv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const y=+$('y').value;$('yv').textContent=y.toFixed(2);const r=Math.sqrt(y);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=22,X=t=>m+(t+1)/2*(W-2*m),Y=v=>H-26-v*(H-52);
   const tri=`M${X(-1)} ${Y(0)} L${X(0)} ${Y(1)} L${X(1)} ${Y(0)}`;const sh=`M${X(-r)} ${Y(0)} L${X(-r)} ${Y(1-r)} L${X(0)} ${Y(1)} L${X(r)} ${Y(1-r)} L${X(r)} ${Y(0)}Z`;
   sv.innerHTML=`<line x1="${m}" y1="${H-26}" x2="${W-m}" y2="${H-26}" stroke="var(--mut)" stroke-opacity=".5"/><path d="${sh}" fill="var(--teal)" fill-opacity=".28"/><path d="${tri}" fill="none" stroke="var(--teal)" stroke-width="2.4"/><text x="${X(-1)}" y="${H-10}" text-anchor="middle">−1</text><text x="${X(0)}" y="${H-10}" text-anchor="middle">0</text><text x="${X(1)}" y="${H-10}" text-anchor="middle">1</text><text x="${X(-r)}" y="${H-10}" text-anchor="middle">−√y</text><text x="${X(r)}" y="${H-10}" text-anchor="middle">√y</text>`;
   const F=1-(1-r)*(1-r);$('t').textContent=F.toFixed(4);
   $('f').textContent=`√y = ${r.toFixed(3)}；F_Y(${y.toFixed(2)}) = 1 − (1 − √y)²`;
   $('n2').textContent=`密度 f_Y(y) = 1/√y − 1 = ${(1/r-1).toFixed(3)}（兩邊各算一次後相加）`};
  $('y').oninput=draw;draw()}},
cd:{title:'CDF 法：Y ≤ y 對應 X 的哪一段',html:`<h3>CDF 法：把 Y ≤ y 翻成 X 的範圍</h3><p class="lede">X 均勻分布在 0 到 1。拖動 y：左圖橫線以下的部分，對應 x 軸上亮起來的那一段，它的長度就是 P(Y ≤ y)；右圖把這個長度記成 F_Y(y)。</p>
<div class="card"><div class="fig" style="height:230px"><svg data-k="sv"></svg></div>
<div class="sl"><span>變換</span><select data-k="g" style="${H.sel};grid-column:2/4"><option value="sq">Y = X²</option><option value="rt">Y = √X</option><option value="ln">Y = −ln X</option></select></div>
<div class="sl"><span>y</span><input type="range" data-k="y" min="0" max="1" step=".02" value=".5"><b data-k="yv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const g=$('g').value,ym=g==='ln'?3:1,y=+$('y').value*ym;$('yv').textContent=y.toFixed(2);
   const G={sq:x=>x*x,rt:x=>Math.sqrt(x),ln:x=>-Math.log(Math.max(x,1e-6))}[g],F={sq:v=>Math.sqrt(v),rt:v=>v*v,ln:v=>1-Math.exp(-v)}[g];
   const lo={sq:0,rt:0,ln:Math.exp(-y)}[g],hi={sq:Math.sqrt(y),rt:y*y,ln:1}[g];
   const sv=$('sv'),[W,Hh]=H.wh(sv),m=16,pw=(W-3*m)/2,x0=m,x1=2*m+pw,base=Hh-30,top=14;
   const PX=x=>x0+x*pw,PY=v=>base-Math.min(v,ym)/ym*(base-top),RX=v=>x1+v/ym*pw,RY=v=>base-v*(base-top);
   let o=H.ln(x0,base,x0+pw,base)+H.ln(x0,base,x0,top)+H.ln(x1,base,x1+pw,base)+H.ln(x1,base,x1,top);
   let d='';for(let i=0;i<=100;i++){const x=Math.max(i/100,.004);d+=(i?'L':'M')+PX(x).toFixed(1)+' '+PY(G(x)).toFixed(1)}
   o+=H.pa(d,'var(--teal)',2)+H.ln(x0,PY(y),x0+pw,PY(y),'var(--amb)',.9,1.5,'4 3');
   o+=H.rc(PX(lo),base-4,PX(hi)-PX(lo),4,'var(--red)',.9)+H.ln(PX(lo),base,PX(lo),PY(y),'var(--red)',.5,1,'2 3')+H.ln(PX(hi),base,PX(hi),PY(y),'var(--red)',.5,1,'2 3');
   o+=H.tx(x0+pw/2,Hh-8,'x：被選中的段（紅）')+H.tx(x1+pw/2,Hh-8,'y')+H.tx(x1+pw/2,10,'F_Y(y)');
   let e='';for(let i=0;i<=100;i++){const v=ym*i/100;e+=(i?'L':'M')+RX(v).toFixed(1)+' '+RY(F(v)).toFixed(1)}
   o+=H.pa(e,'var(--teal)',2)+`<circle cx="${RX(y).toFixed(1)}" cy="${RY(F(y)).toFixed(1)}" r="4.5" fill="var(--amb)"/>`+H.ln(RX(y),base,RX(y),RY(F(y)),'var(--amb)',.5,1,'2 3');
   sv.innerHTML=o;
   const txt={sq:[`P(X² ≤ y) = P(X ≤ √y)`,`√y = ${F(y).toFixed(3)}`,'平方會把 0 到 1 的值壓小，所以 Y 偏向 0；對 F 微分得密度 1/(2√y)。'],rt:[`P(√X ≤ y) = P(X ≤ y²)`,`y² = ${F(y).toFixed(3)}`,'開根號把值推大，所以 Y 偏向 1；對 F 微分得密度 2y。'],ln:[`P(−ln X ≤ y) = P(X ≥ e^(−y))`,`1 − e^(−y) = ${F(y).toFixed(3)}`,'因為 −ln 是遞減，不等號翻向，選中的是 x 軸右邊那段；結果是指數分配。']}[g];
   $('f').textContent=txt[0];$('t').textContent=F(y).toFixed(2);$('n').textContent=txt[1]+'。'+txt[2]};
  $('g').onchange=()=>{$('y').value=.5;draw()};$('y').oninput=draw;draw()}}
};
const ORDER=['tr','sq','cd'];
ILLUS.c29={title:'29 變數變換',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
