/* 第 10 章 眾數：互動圖解（原創內容） */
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

const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const SECS={
mode:{title:'眾數 = 密度的最高點',html:`<h3>眾數：密度曲線的最高點</h3><p class="lede">f(x) ∝ x^a(1 − x)^b，0 < x < 1。拖動次方 a、b，看最高點（眾數）、中位數、平均怎麼排。ln f 微分：a/x − b/(1 − x) = 0 ⇒ 眾數 = a/(a + b)。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div><div class="lg"><span style="--c:var(--amb)">眾數</span><span style="--c:var(--teal)">中位數</span><span style="--c:var(--ink)">平均</span></div>
<div class="sl"><span>a（x 的次方）</span><input type="range" data-k="a" min="0" max="8" step=".5" value="5"><b data-k="av"></b></div>
<div class="sl"><span>b（1−x 的次方）</span><input type="range" data-k="b" min="0" max="8" step=".5" value="2"><b data-k="bv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const a=+$('a').value,b=+$('b').value;$('av').textContent=a;$('bv').textContent=b;
   const N=400,g=x=>Math.pow(x,a)*Math.pow(1-x,b);let ys=[],tot=0,mx=0;for(let i=0;i<=N;i++){const x=(i+.0001)/N*.9998+.0001;const y=g(x);ys.push([x,y]);tot+=y/N;mx=Math.max(mx,y)}
   let cum=0,med=0,mean=0;for(const [x,y] of ys){cum+=y/N/tot;if(!med&&cum>=.5)med=x;mean+=x*y/N/tot}
   const mode=a+b>0?(a===0?0:b===0?1:a/(a+b)):.5;
   const sv=$('sv'),W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-12,y0=H-20,y1=12,sx=x=>x0+(x1-x0)*x,sy=v=>y0-(y0-y1)*v/(mx||1);
   const vl=(x,c,w)=>`<line x1="${sx(x)}" y1="${y0}" x2="${sx(x)}" y2="${y1}" stroke="${c}" stroke-width="${w}" stroke-dasharray="4 3"/>`;
   sv.innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><polyline class="crv2" points="${ys.map(([x,y])=>`${sx(x)},${sy(y)}`).join(' ')}"/>${vl(mode,'var(--amb)',2.5)}${vl(med,'var(--teal)',2)}${vl(mean,'var(--ink)',1.5)}<text x="${x0}" y="${H-4}">0</text><text x="${x1-6}" y="${H-4}">1</text>`;
   $('f').textContent=a===0&&b===0?'均勻分配：沒有唯一眾數':a===0?'只有 (1 − x)^b：一路下降，眾數在左端 0':b===0?'只有 x^a：一路上升，眾數在右端 1':`a/(a + b) = ${a}/${a+b}`;
   $('t').textContent=mode.toFixed(3);$('n').textContent=`中位數 ${med.toFixed(3)}；平均 ${mean.toFixed(3)}。左偏時 平均 < 中位數 < 眾數。`};
  root.addEventListener('input',draw);ro($('sv'),draw)}},
disc:{title:'離散眾數：最高的那根',html:`<h3>離散分配：找最高的那根長條</h3><p class="lede">盒中有藍球與紅球，不放回抽 4 顆，看藍球個數的分配。分母都一樣，只比 C(藍, k)·C(紅, 4 − k)。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>藍球數</span><input type="range" data-k="B" min="1" max="10" value="5"><b data-k="Bv"></b></div>
<div class="sl"><span>紅球數</span><input type="range" data-k="R" min="1" max="10" value="4"><b data-k="Rv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note">長條上的數字是分子（組合數）。</span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const B=+$('B').value,R=+$('R').value;$('Bv').textContent=B;$('Rv').textContent=R;
   const ks=[0,1,2,3,4],w=ks.map(k=>C(B,k)*C(R,4-k)),mx=Math.max(...w),best=w.indexOf(mx);
   const sv=$('sv'),W=sv.clientWidth,H=sv.clientHeight,x0=24,x1=W-16,y0=H-26,sx=k=>x0+(x1-x0)*(k+.5)/5;
   sv.innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/>`+ks.map(k=>{const h=mx?(y0-24)*w[k]/mx:0;return `<rect x="${sx(k)-16}" y="${y0-h}" width="32" height="${h}" rx="3" fill="${k===best?'var(--amb)':'var(--teal)'}" opacity="${k===best?.8:.5}"/><text x="${sx(k)-8}" y="${y0-h-4}">${w[k]}</text><text x="${sx(k)-3}" y="${H-8}">${k}</text>`}).join('');
   $('f').textContent=`分子：${w.join('、')}（共 ${C(B+R,4)}）`;$('t').textContent=best};
  root.addEventListener('input',draw);ro($('sv'),draw)}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li>連續：<b>解 f′(x) = 0</b>；先取 ln 再微分最快，常數可以直接丟掉。</li>
 <li>x^a e^(−bx)：<b>眾數 a/b</b>；x^a(1 − x)^b：<b>眾數 a/(a + b)</b>。</li>
 <li>密度單調（一路升或降）⇒ 眾數在<b>端點</b>。</li>
 <li>題目給 F 時先<b>微分</b>得 f 再找最高點。</li>
 <li>離散：列機率比大小；<b>兩人相加先捲積</b>；g(X) 先合併相同的值。</li>
 <li>混合分配：<b>點質量</b>勝過連續部分。</li>
 <li>樣本眾數：出現次數最多的觀察值。</li></ul></div>`,init(){}},
};
const ORDER=['mode','disc','tips'];
ILLUS.c10={title:'10 眾數',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
