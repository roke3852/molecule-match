/* 第 8 章 變異數與動差：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const f4=x=>(Math.round(x*10000)/10000).toString();
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:220px}.fig svg{position:absolute;inset:0;width:100%;height:100%}
.fig .ax{stroke:var(--mut);stroke-width:1}.fig .crv{stroke:var(--ink);stroke-width:2;fill:none}.fig .crv2{stroke:var(--teal);stroke-width:2.5;fill:none}
.fig .cnd{fill:var(--amb);opacity:.25}.fig .num{fill:var(--teal);opacity:.55}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:7em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
.lg{display:flex;gap:14px;font-size:13px;color:var(--mut);margin:6px 0}.lg span::before{content:'';display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px;background:var(--c)}
.tips{margin:0;padding-left:1.2em}.tips li{margin:6px 0;line-height:1.6}.tips b{font-family:"Libre Caslon Text",serif}
`;
const ro=(el,fn)=>{const o=new ResizeObserver(fn);o.observe(el);fn()};
const num=(g,a,b,n=400)=>{const h=(b-a)/n;let s=(g(a)+g(b))/2;for(let i=1;i<n;i++)s+=g(a+i*h);return s*h};

const bars=(sv,xs,ps,lo,hi,mu,sd)=>{const W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-16,y0=H-26;const sx=x=>x0+(x1-x0)*(x-lo)/(hi-lo);
 const mx=Math.max(...ps,.01);let g=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/>`;
 if(sd!=null)g+=`<rect class="cnd" x="${sx(mu-sd)}" y="10" width="${Math.max(0,sx(mu+sd)-sx(mu-sd))}" height="${y0-10}"/>`;
 xs.forEach((x,i)=>{const h=(y0-24)*ps[i]/mx;g+=`<rect class="num" x="${sx(x)-12}" y="${y0-h}" width="24" height="${h}" rx="3"/><text x="${sx(x)-6}" y="${H-8}">${x}</text>`});
 g+=`<line x1="${sx(mu)}" y1="10" x2="${sx(mu)}" y2="${y0}" stroke="var(--ink)" stroke-dasharray="4 3"/><text x="${sx(mu)+4}" y="20">μ</text>`;sv.innerHTML=g};
const mom=(xs,ps)=>{const m=xs.reduce((a,x,i)=>a+x*ps[i],0),c=k=>xs.reduce((a,x,i)=>a+Math.pow(x-m,k)*ps[i],0);return{m,v:c(2),m3:c(3),m4:c(4)}};
const SECS={
spread:{title:'變異數 = 離平均多遠（平方）的平均',html:`<h3>變異數 = 距離平方的平均</h3><p class="lede">平均相同的分配，機率越往兩端推，變異數越大。橘色帶是 μ ± σ。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>往兩端推</span><input type="range" data-k="s" min="0" max="100" value="30"><b data-k="sv2"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note">Var = E[X²] − μ²；右邊大字是標準差 σ。</span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`),xs=[1,2,3,4,5];
  const draw=()=>{const s=$('s').value/100;$('sv2').textContent=s.toFixed(2);const e=s*.45,m=(1-2*e)*(1-s)*.6,o=(1-2*e-m)/2;const ps=[e,o,m,o,e];
   const M=mom(xs,ps);bars($('sv'),xs,ps,0,6,M.m,Math.sqrt(M.v));const E2=xs.reduce((a,x,i)=>a+x*x*ps[i],0);
   $('f').textContent=`Var = ${E2.toFixed(3)} − 3² = ${M.v.toFixed(3)}`;$('t').textContent=Math.sqrt(M.v).toFixed(3)};
  $('s').addEventListener('input',draw);ro($('sv'),draw)}},
lin:{title:'Var(aX + b) = a²Var(X)',html:`<h3>平移不變、伸縮平方</h3><p class="lede">加 b 只是整個分配搬家，寬度不變；乘 a 時寬度變 |a| 倍，變異數變 a² 倍。原本 X 取 1、2、3 機率 0.25、0.5、0.25（Var = 0.5）。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>乘 a</span><input type="range" data-k="a" min="-30" max="30" value="20"><b data-k="av"></b></div>
<div class="sl"><span>加 b</span><input type="range" data-k="b" min="-6" max="6" value="0"><b data-k="bv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note">b 怎麼拉，右邊的數字都不會變。</span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=$('a').value/10,b=+$('b').value;$('av').textContent=a.toFixed(1);$('bv').textContent=b;
   const xs=[1,2,3].map(x=>+(a*x+b).toFixed(2)),ps=[.25,.5,.25],M=mom(xs,ps);bars($('sv'),xs,ps,-12,14,M.m,Math.sqrt(M.v));
   $('f').textContent=`Var(${a.toFixed(1)}X + ${b}) = ${a.toFixed(1)}² × 0.5`;$('t').textContent=(a*a*.5).toFixed(3)};
  root.addEventListener('input',draw);ro($('sv'),draw)}},
bern:{title:'兩點分配捷徑',html:`<h3>只有兩個值：(b − a)²p(1 − p)</h3><p class="lede">X 只可能是 a 或 b 時，不用算 E[X²]。拉動 p，看變異數在 p = 0.5 時最大。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>a</span><input type="range" data-k="a" min="0" max="10" value="2"><b data-k="av"></b></div>
<div class="sl"><span>b</span><input type="range" data-k="b" min="0" max="10" value="7"><b data-k="bv"></b></div>
<div class="sl"><span>p = P(X = b)</span><input type="range" data-k="p" min="0" max="100" value="30"><b data-k="pv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note">驗算：E[X²] − μ² 會得到一樣的數字。</span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=+$('a').value,b=+$('b').value,p=$('p').value/100;$('av').textContent=a;$('bv').textContent=b;$('pv').textContent=p.toFixed(2);
   const M=mom([a,b],[1-p,p]);bars($('sv'),[a,b],[1-p,p],-1,11,M.m,Math.sqrt(M.v));
   $('f').textContent=`(${b} − ${a})² × ${p.toFixed(2)} × ${(1-p).toFixed(2)}`;$('t').textContent=((b-a)*(b-a)*p*(1-p)).toFixed(3)};
  root.addEventListener('input',draw);ro($('sv'),draw)}},
shape:{title:'偏態與峰態',html:`<h3>偏態：哪一邊的尾巴比較長</h3><p class="lede">把機率移到右邊遠處，第三中心動差變正（右偏）；移到左邊遠處變負。偏態 = E[(X − μ)³]/σ³，峰態 = E[(X − μ)⁴]/σ⁴。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>左尾 P(X=0)</span><input type="range" data-k="l" min="0" max="60" value="10"><b data-k="lv"></b></div>
<div class="sl"><span>右尾 P(X=8)</span><input type="range" data-k="r" min="0" max="60" value="10"><b data-k="rv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`),xs=[0,3,4,5,8];
  const draw=()=>{let l=$('l').value/100,r=$('r').value/100;if(l+r>.9){const k=.9/(l+r);l*=k;r*=k}const c=1-l-r;const ps=[l,c*.3,c*.4,c*.3,r];$('lv').textContent=l.toFixed(2);$('rv').textContent=r.toFixed(2);
   const M=mom(xs,ps);bars($('sv'),xs,ps,-1,9,M.m,Math.sqrt(M.v));const sk=M.v>1e-9?M.m3/Math.pow(M.v,1.5):0,ku=M.v>1e-9?M.m4/M.v/M.v:0;
   $('f').textContent=`偏態 = ${M.m3.toFixed(3)} / ${Math.pow(M.v,1.5).toFixed(3)}`;$('t').textContent=sk.toFixed(3);
   $('n').textContent=`峰態 ${ku.toFixed(2)}；CV = σ/μ = ${(Math.sqrt(M.v)/M.m).toFixed(3)}`};
  root.addEventListener('input',draw);ro($('sv'),draw)}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li><b>Var(X) = E[X²] − μ²</b>；E[(X + c)²] = Var(X) + (μ + c)²。</li>
 <li><b>Var(aX + b) = a²Var(X)</b>：漲價 20% ⇒ 變異數 × 1.44。</li>
 <li>獨立：<b>Var(aX ± bY) = a²Var(X) + b²Var(Y)</b>（減號也是加）。</li>
 <li><b>CV = σ/μ</b>；偏態 <b>E[(X−μ)³]/σ³</b>；峰態 <b>E[(X−μ)⁴]/σ⁴</b>。</li>
 <li><b>E[(X − μ)³] = E[X³] − 3μE[X²] + 2μ³</b>。</li>
 <li>兩點分配：<b>(b − a)²p(1 − p)</b>。</li>
 <li>Beta 型密度：<b>∫₀¹ x^(a−1)(1−x)^(b−1) dx = (a−1)!(b−1)!/(a+b−1)!</b>。</li>
 <li>有限額的第二動差：<b>E[min(X,u)²] = ∫₀ᵘ 2x S(x) dx</b>。</li></ul></div>`,init(){}},
};
const ORDER=['spread','lin','bern','shape','tips'];
ILLUS.c08={title:'08 變異數與動差',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
