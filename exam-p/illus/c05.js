/* 第 5 章 隨機變數：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const f4=x=>(Math.round(x*10000)/10000).toString();
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:220px}.fig svg{position:absolute;inset:0;width:100%;height:100%}
.fig .ax{stroke:var(--mut);stroke-width:1}.fig .bar{fill:var(--mut)}.fig .bar.hi{fill:var(--teal)}
.fig .stp{stroke:var(--teal);stroke-width:2.5;fill:none}.fig .dot{fill:var(--teal)}.fig .hol{fill:var(--card);stroke:var(--teal);stroke-width:2}
.fig .area{fill:var(--teal);opacity:.35}.fig .crv{stroke:var(--ink);stroke-width:2;fill:none}
.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:7em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.pm{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:8px 0}
.pm label{display:flex;flex-direction:column;align-items:center;font-size:13px;gap:2px}.pm input{width:100%;accent-color:var(--teal)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.why{font-size:15px;background:var(--tint);border-radius:12px;padding:12px 14px;margin-top:10px;line-height:1.65}
.tips{margin:0;padding-left:1.2em}.tips li{margin:6px 0;line-height:1.6}.tips b{font-family:"Libre Caslon Text",serif}
`;
const ro=(el,fn)=>{const o=new ResizeObserver(fn);o.observe(el);fn()};
const SECS={
pmf:{title:'機率函數 ↔ 分配函數（離散）',html:`<h3>機率函數 ↔ 分配函數（離散）</h3>
 <p class="lede">拉動每個值的機率（會自動調成總和 1）。下面的階梯就是 F(x)：每一階跳的高度等於那個值的機率。</p>
 <div class="card"><div class="pm" data-r="pm"></div><div class="fig"><svg data-r="sv"></svg></div>
 <div class="sl"><span>a</span><input type="range" data-r="a" min="0" max="4" step="1" value="1"><b data-r="av"></b></div>
 <div class="sl"><span>b</span><input type="range" data-r="b" min="0" max="4" step="1" value="3"><b data-r="bv"></b></div>
 <div class="ops"><button class="op on" data-m="le">P(a ≤ X ≤ b)</button><button class="op" data-m="lt">P(a < X ≤ b)</button></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note">離散型時等號有差：包含 a 就要用 F(a⁻)。</span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);let w=[3,2,2,2,1],mode='le';
  $('pm').innerHTML=w.map((v,i)=>`<label>x=${i}<input type="range" min="0" max="5" step="0.5" value="${v}" data-i="${i}"><b data-p="${i}"></b></label>`).join('');
  const draw=()=>{const s=w.reduce((a,b)=>a+b,0)||1,p=w.map(v=>v/s);p.forEach((v,i)=>root.querySelector(`[data-p="${i}"]`).textContent=f4(v));
   const a=+$('a').value,b=+$('b').value;$('av').textContent=a;$('bv').textContent=b;
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||220,x0=30,x1=W-10,y0=H-20,y1=10,sx=i=>x0+(x1-x0)*(i+.5)/5,sy=v=>y0-(y0-y1)*v;
   let F=0,h=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><text x="4" y="${sy(1)+4}">1</text>`;
   p.forEach((v,i)=>{const inR=mode==='le'?i>=a&&i<=b:i>a&&i<=b;h+=`<rect class="bar ${inR?'hi':''}" x="${sx(i)-10}" y="${sy(v)}" width="20" height="${y0-sy(v)}" opacity=".35"/>`;
    const nx=i<4?sx(i+1):x1;F+=v;h+=`<line class="stp" x1="${sx(i)}" y1="${sy(F)}" x2="${nx}" y2="${sy(F)}"/><circle class="dot" cx="${sx(i)}" cy="${sy(F)}" r="4"/>`;if(i<4)h+=`<circle class="hol" cx="${sx(i+1)}" cy="${sy(F)}" r="4"/>`;h+=`<text x="${sx(i)-3}" y="${H-4}">${i}</text>`});
   sv.innerHTML=h;const cum=k=>p.slice(0,k+1).reduce((x,y)=>x+y,0);const Fb=cum(b),Fa=mode==='le'?(a>0?cum(a-1):0):cum(a);
   $('f').textContent=mode==='le'?`F(${b}) − F(${a}⁻) = ${f4(Fb)} − ${f4(Fa)}`:`F(${b}) − F(${a}) = ${f4(Fb)} − ${f4(Fa)}`;$('t').textContent=f4(Math.max(0,Fb-Fa))};
  root.addEventListener('input',e=>{if(e.target.dataset.i!=null)w[+e.target.dataset.i]=+e.target.value;draw()});
  root.addEventListener('click',e=>{const m=e.target.closest('[data-m]');if(!m)return;mode=m.dataset.m;root.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===m));draw()});
  ro($('sv'),draw)}},
pdf:{title:'密度與面積（連續）',html:`<h3>密度與面積（連續）</h3>
 <p class="lede">密度 f(x) = c·xᵃ，0 < x < L。c 由總面積 1 決定；拉動 a、L 和區間，看陰影面積（機率）怎麼變。</p>
 <div class="card"><div class="fig"><svg data-r="sv"></svg></div>
 <div class="sl"><span>次方 a</span><input type="range" data-r="a" min="0" max="4" step="0.5" value="2"><b data-r="av"></b></div>
 <div class="sl"><span>上限 L</span><input type="range" data-r="L" min="1" max="10" step="1" value="5"><b data-r="Lv"></b></div>
 <div class="sl"><span>從</span><input type="range" data-r="lo" min="0" max="1" step="0.01" value="0.6"><b data-r="lov"></b></div>
 <div class="sl"><span>到</span><input type="range" data-r="hi" min="0" max="1" step="0.01" value="1"><b data-r="hiv"></b></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n"></span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const draw=()=>{const a=+$('a').value,L=+$('L').value;let lo=+$('lo').value*L,hi=+$('hi').value*L;if(lo>hi)[lo,hi]=[hi,lo];
   $('av').textContent=a;$('Lv').textContent=L;$('lov').textContent=f4(lo);$('hiv').textContent=f4(hi);
   const c=(a+1)/Math.pow(L,a+1),f=x=>c*Math.pow(x,a),F=x=>Math.pow(x/L,a+1);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||220,x0=30,x1=W-10,y0=H-20,y1=10,mx=f(L)||1,sx=x=>x0+(x1-x0)*x/L,sy=v=>y0-(y0-y1)*v/mx;
   let pts='',area=`M${sx(lo)},${y0}`;for(let i=0;i<=80;i++){const x=L*i/80;pts+=`${sx(x)},${sy(f(x))} `}
   for(let i=0;i<=40;i++){const x=lo+(hi-lo)*i/40;area+=` L${sx(x)},${sy(f(x))}`}area+=` L${sx(hi)},${y0} Z`;
   sv.innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><path class="area" d="${area}"/><polyline class="crv" points="${pts}"/><text x="${x0}" y="${H-4}">0</text><text x="${x1-10}" y="${H-4}">${L}</text>`;
   $('f').textContent=`F(x) = (x/${L})^${a+1}；P = F(${f4(hi)}) − F(${f4(lo)})`;$('t').textContent=f4(F(hi)-F(lo));$('n').textContent=`c = ${a+1}/${L}^${a+1} = ${f4(c)}，讓總面積等於 1`};
  ['a','L','lo','hi'].forEach(k=>$(k).addEventListener('input',draw));ro($('sv'),draw)}},
cdf:{title:'混合型：跳躍加斜坡',html:`<h3>混合型：跳躍加斜坡</h3>
 <p class="lede">0 有一個點機率，0 到 2 是均勻的密度，2 又有一個點機率，之後是指數衰減。拉動 F(a) 的目標值，看 a 落在哪裡。</p>
 <div class="card"><div class="fig"><svg data-r="sv"></svg></div>
 <div class="sl"><span>P(X = 0)</span><input type="range" data-r="p0" min="0" max="0.5" step="0.05" value="0.3"><b data-r="p0v"></b></div>
 <div class="sl"><span>目標 F(a)</span><input type="range" data-r="q" min="0.05" max="0.95" step="0.01" value="0.6"><b data-r="qv"></b></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n"></span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const draw=()=>{const p0=+$('p0').value,q=+$('q').value,dens=.2,p2=.05;const pre2=p0+2*dens,after2=pre2+p2,rest=1-after2;
   $('p0v').textContent=p0;$('qv').textContent=q;
   const F=x=>x<0?0:x<2?p0+dens*x:after2+rest*(1-Math.exp(-(x-2)));
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||220,x0=30,x1=W-10,y0=H-20,y1=10,X=6,sx=x=>x0+(x1-x0)*(x+.5)/(X+.5),sy=v=>y0-(y0-y1)*v;
   let h=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><line class="ax" x1="${x0}" y1="${sy(q)}" x2="${x1}" y2="${sy(q)}" stroke-dasharray="4 4"/>`;
   h+=`<line class="stp" x1="${sx(-.5)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(0)}"/><circle class="hol" cx="${sx(0)}" cy="${sy(0)}" r="4"/>`;
   let pts='';for(let i=0;i<=40;i++){const x=2*i/40;pts+=`${sx(x)},${sy(F(x<2?x:1.9999))} `}h+=`<polyline class="stp" points="${pts}"/><circle class="dot" cx="${sx(0)}" cy="${sy(p0)}" r="4"/><circle class="hol" cx="${sx(2)}" cy="${sy(pre2)}" r="4"/>`;
   pts='';for(let i=0;i<=60;i++){const x=2+(X-2)*i/60;pts+=`${sx(x)},${sy(F(x))} `}h+=`<polyline class="stp" points="${pts}"/><circle class="dot" cx="${sx(2)}" cy="${sy(after2)}" r="4"/>`;
   for(let i=0;i<=X;i+=2)h+=`<text x="${sx(i)-3}" y="${H-4}">${i}</text>`;sv.innerHTML=h;
   let a,n;if(q<=p0){a=0;n='目標落在 0 的跳躍上，所以 a = 0'}else if(q<=pre2){a=(q-p0)/dens;n=`落在斜坡上：${p0} + 0.2a = ${q}`}else if(q<=after2){a=2;n='落在 2 的跳躍上，所以 a = 2'}else{a=2-Math.log(1-(q-after2)/rest);n='落在指數段，解 F(a) = 目標'}
   $('f').textContent=`F(a) = ${q} ⇒ a`;$('t').textContent=f4(a);$('n').textContent=n};
  ['p0','q'].forEach(k=>$(k).addEventListener('input',draw));ro($('sv'),draw)}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li><b>F(x) = P(X ≤ x)</b>；P(a < X ≤ b) = F(b) − F(a)。</li>
 <li>離散或有跳躍：<b>P(X = a) = F(a) − F(a⁻)</b>，包含 a 要用 F(a⁻)。</li>
 <li>「正比於 g(x)」：f = c·g，<b>c 用總和（面積）= 1</b> 求。</li>
 <li>無窮多項的 p(x) 常是<b>等比級數</b> a/(1 − r)。</li>
 <li>自負額 d：<b>理賠 ≥ y ⇔ 損失 ≥ d + y</b>。</li>
 <li>找 F(a) = q：先判斷 q 落在<b>跳躍還是斜坡</b>。</li>
 <li>取整數（如 Y = ⌈X⌉）：P(Y = y) = P(y − 1 < X ≤ y)。</li></ul></div>`,init(){}},
};
const ORDER=['pmf','pdf','cdf','tips'];
ILLUS.c05={title:'05 隨機變數',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
