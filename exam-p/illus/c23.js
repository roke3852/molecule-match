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
nm:{title:'常態：μ、σ 與面積',html:`<h3>常態曲線與面積</h3><p class="lede">陰影是 P(a < X < b)。拖 μ 和 σ：曲線平移、變胖變瘦，但面積永遠由 z 值決定。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>平均 μ</span><input type="range" data-k="mu" min="0" max="100" step="5" value="50"><b data-k="muv"></b></div>
<div class="sl"><span>標準差 σ</span><input type="range" data-k="sg" min="2" max="20" step="1" value="10"><b data-k="sgv"></b></div>
<div class="sl"><span>下界 a</span><input type="range" data-k="a" min="0" max="100" step="1" value="40"><b data-k="av"></b></div>
<div class="sl"><span>上界 b</span><input type="range" data-k="b" min="0" max="100" step="1" value="65"><b data-k="bv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const mu=+$('mu').value,sg=+$('sg').value;let a=+$('a').value,b=+$('b').value;if(a>b){[a,b]=[b,a]}
   $('muv').textContent=mu;$('sgv').textContent=sg;$('av').textContent=a;$('bv').textContent=b;
   bell($('sv'),mu,sg,a,b);
   const za=(a-mu)/sg,zb=(b-mu)/sg,p=Phi(zb)-Phi(za);
   $('t').textContent=p.toFixed(4);
   $('f').textContent=`z 值：(${a} − ${mu})/${sg} = ${za.toFixed(2)}；(${b} − ${mu})/${sg} = ${zb.toFixed(2)}`;
   $('n2').textContent=`P(${a} < X < ${b}) = Φ(${zb.toFixed(2)}) − Φ(${za.toFixed(2)})`};
  ['mu','sg','a','b'].forEach(k=>$(k).oninput=draw);draw()}},
sm:{title:'兩個常態相加',html:`<h3>獨立常態的和</h3><p class="lede">X 與 Y 獨立。和 S = X + Y 的平均相加，變異數也相加（不是標準差相加）。拖動看和的曲線與 P(S &lt; 90)。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>X 平均</span><input type="range" data-k="mx" min="40" max="100" step="5" value="80"><b data-k="mxv"></b></div>
<div class="sl"><span>X 標準差</span><input type="range" data-k="sx" min="1" max="10" step="0.5" value="5.5"><b data-k="sxv"></b></div>
<div class="sl"><span>Y 平均</span><input type="range" data-k="my" min="0" max="60" step="5" value="20"><b data-k="myv"></b></div>
<div class="sl"><span>Y 標準差</span><input type="range" data-k="sy" min="1" max="10" step="0.5" value="3.2"><b data-k="syv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const mx=+$('mx').value,sx=+$('sx').value,my=+$('my').value,sy=+$('sy').value;
   $('mxv').textContent=mx;$('sxv').textContent=sx.toFixed(1);$('myv').textContent=my;$('syv').textContent=sy.toFixed(1);
   const mu=mx+my,v=sx*sx+sy*sy,sg=Math.sqrt(v);
   bell($('sv'),mu,sg,-1e9,90);
   const z=(90-mu)/sg;$('t').textContent=Phi(z).toFixed(4);
   $('f').textContent=`和：平均 ${mu}；變異數 ${sx*sx} + ${sy*sy} = ${v.toFixed(1)}；標準差 ${sg.toFixed(2)}`;
   $('n2').textContent=`P(S < 90) = Φ((90 − ${mu})/${sg.toFixed(2)}) = Φ(${z.toFixed(3)})`};
  ['mx','sx','my','sy'].forEach(k=>$(k).oninput=draw);draw()}},
st:{title:'標準化：換成 z 再查表',html:`<h3>標準化：把任何常態拉成標準常態</h3><p class="lede">上圖是原來的常態 N(μ, σ²)，下圖是標準常態。z = (x − μ)/σ 只是把座標重新量過：平均換成 0、σ 換成 1。兩張圖陰影面積一模一樣，所以查標準常態表就行。</p>
<div class="card"><div class="fig" style="height:125px"><svg data-k="s1"></svg></div><div class="fig" style="height:125px"><svg data-k="s2"></svg></div>
<div class="sl"><span>平均 μ</span><input type="range" data-k="mu" min="50" max="150" step="10" value="100"><b data-k="muv"></b></div>
<div class="sl"><span>標準差 σ</span><input type="range" data-k="sg" min="5" max="30" step="5" value="15"><b data-k="sgv"></b></div>
<div class="sl"><span>x</span><input type="range" data-k="x" min="40" max="160" step="1" value="120"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const mu=+$('mu').value,sg=+$('sg').value,x=+$('x').value;$('muv').textContent=mu;$('sgv').textContent=sg;$('xv').textContent=x;
   const z=(x-mu)/sg;bell($('s1'),mu,sg,-1e9,x,(X,Y)=>`<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="12" stroke="var(--amb)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${X(x)}" y="10" text-anchor="middle" style="fill:var(--amb)">x = ${x}</text>`);
   bell($('s2'),0,1,-1e9,z,(X,Y)=>`<line x1="${X(Math.max(-4,Math.min(4,z)))}" y1="${Y(0)}" x2="${X(Math.max(-4,Math.min(4,z)))}" y2="12" stroke="var(--amb)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${X(Math.max(-4,Math.min(4,z)))}" y="10" text-anchor="middle" style="fill:var(--amb)">z = ${z.toFixed(2)}</text>`);
   const zr=Math.round(z*100)/100;
   $('f').textContent=`z = (${x} − ${mu}) / ${sg} = ${z.toFixed(2)}`;$('t').textContent=Phi(zr).toFixed(4);
   $('n').textContent=`P(X ≤ ${x}) = Φ(${zr.toFixed(2)})。查表只查正的 z；負的用 Φ(−z) = 1 − Φ(z)。`};
  ['mu','sg','x'].forEach(k=>$(k).oninput=draw);draw()}},
tc:{title:'截尾常態：只看一段，面積重新分配',html:`<h3>條件在 X &gt; a：切掉左邊，剩下的重新放大</h3><p class="lede">標準常態，只留下 X &gt; a 的部分。淡色是原來的密度，剩下那塊的面積只有 P(X &gt; a)，不到 1；要成為合法的條件密度，整條曲線除以這個面積，所以變高。</p>
<div class="card"><div class="fig" style="height:220px"><svg data-k="sv"></svg></div>
<div class="sl"><span>門檻 a</span><input type="range" data-k="a" min="-1.5" max="2" step=".25" value=".5"><b data-k="av"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=+$('a').value;$('av').textContent=a.toFixed(2);const P=1-Phi(a),cm=phi(a)/P,sv=$('sv'),[W,Hh]=H.wh(sv),m=16,xa=-3.5,xb=4.5,ym=Math.max(.42,phi(a)/P*1.08),X=x=>m+(x-xa)/(xb-xa)*(W-2*m),Y=v=>Hh-26-v/ym*(Hh-46);
   let o=H.ln(m,Hh-26,W-m,Hh-26);let d='',e='M'+X(a)+' '+Y(0);
   for(let i=0;i<=160;i++){const x=xa+(xb-xa)*i/160;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(phi(x)).toFixed(1);if(x>=a)e+='L'+X(x).toFixed(1)+' '+Y(phi(x)/P).toFixed(1)}
   e+='L'+X(xb)+' '+Y(0)+'Z';
   o+=H.pa(d,'var(--mut)',1.5)+H.pa(e,'var(--teal)',2,'var(--teal)',.28);
   let t='M'+X(a)+' '+Y(0);for(let i=0;i<=60;i++){const x=a+(xb-a)*i/60;t+='L'+X(x).toFixed(1)+' '+Y(phi(x)).toFixed(1)}t+='L'+X(xb)+' '+Y(0)+'Z';o+=H.pa(t,'none',0,'var(--mut)',.2);
   o+=H.ln(X(a),Y(0),X(a),14,'var(--amb)',.9,1.5,'4 3')+H.tx(X(a),10,'a');o+=H.ln(X(cm),Y(0),X(cm),Y(0)-26,'var(--red)',.9,2)+H.tx(X(cm),Y(0)-30,'E[X|X&gt;a]','middle','var(--red)');
   for(let k=-3;k<=4;k++)o+=H.tx(X(k),Hh-10,k);
   sv.innerHTML=o;
   $('f').textContent=`P(X > a) = 1 − Φ(${a.toFixed(2)}) = ${P.toFixed(3)}；條件密度 = φ(x)/${P.toFixed(3)}`;$('t').textContent=cm.toFixed(2);
   $('n').textContent=`E[X | X > a] = φ(a)/(1 − Φ(a)) = ${cm.toFixed(3)}，一定比 a 大。a 越往右，剩下的越窄、越高。`};
  $('a').oninput=draw;draw()}}
};
const ORDER=['nm','sm','st','tc'];
ILLUS.c23={title:'23 常態分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
