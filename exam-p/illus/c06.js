/* 第 6 章 隨機變數的條件機率：互動圖解（原創內容） */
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
const DIST={tri:{n:'三角形 f=0.02(10−x)',L:10,f:x=>.02*(10-x),F:x=>1-Math.pow(10-x,2)/100},
 exp:{n:'指數（平均 3）',L:12,f:x=>Math.exp(-x/3)/3,F:x=>1-Math.exp(-x/3)},
 par:{n:'f=3x⁻⁴, x>1',L:5,lo:1,f:x=>x<1?0:3*Math.pow(x,-4),F:x=>x<1?0:1-Math.pow(x,-3)}};
const SECS={
cond:{title:'條件機率 = 兩塊面積相除',html:`<h3>條件機率 = 兩塊面積相除</h3>
 <p class="lede">黃色是條件範圍 X > a，綠色是「X > b 且 X > a」。P(X > b | X > a) 就是綠色面積 ÷ 黃色面積 = S(b)/S(a)。</p>
 <div class="card"><div class="ops" data-r="ops"></div><div class="fig"><svg data-r="sv"></svg></div>
 <div class="lg"><span style="--c:var(--amb)">條件 X > a</span><span style="--c:var(--teal)">也大於 b</span></div>
 <div class="sl"><span>a</span><input type="range" data-r="a" min="0" max="1" step="0.01" value="0.3"><b data-r="av"></b></div>
 <div class="sl"><span>b</span><input type="range" data-r="b" min="0" max="1" step="0.01" value="0.6"><b data-r="bv"></b></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n"></span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);let k='tri';
  $('ops').innerHTML=Object.entries(DIST).map(([id,d])=>`<button class="op ${id===k?'on':''}" data-d="${id}">${d.n}</button>`).join('');
  const draw=()=>{const D=DIST[k],lo=D.lo||0,L=D.L;let a=lo+(L-lo)*+$('a').value,b=lo+(L-lo)*+$('b').value;if(b<a)b=a;
   $('av').textContent=f4(a);$('bv').textContent=f4(b);const S=x=>1-D.F(x);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||220,x0=30,x1=W-10,y0=H-20,y1=10;let mx=0;for(let i=0;i<=100;i++)mx=Math.max(mx,D.f(lo+(L-lo)*i/100+1e-9));
   const sx=x=>x0+(x1-x0)*(x-0)/L,sy=v=>y0-(y0-y1)*v/mx;
   const area=(p,q,c)=>{let d=`M${sx(p)},${y0}`;for(let i=0;i<=40;i++){const x=p+(q-p)*i/40;d+=` L${sx(x)},${sy(D.f(x+1e-9))}`}return `<path class="${c}" d="${d} L${sx(q)},${y0} Z"/>`};
   let pts='';for(let i=0;i<=100;i++){const x=lo+(L-lo)*i/100;pts+=`${sx(x)},${sy(D.f(x+1e-9))} `}
   $('sv').innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/>${area(a,L,'cnd')}${area(b,L,'num')}<polyline class="crv" points="${pts}"/><text x="${sx(a)-3}" y="${H-4}">a</text><text x="${sx(b)-3}" y="${H-4}">b</text>`;
   $('f').textContent=`S(b)/S(a) = ${f4(S(b))} / ${f4(S(a))}`;$('t').textContent=S(a)>0?f4(S(b)/S(a)):'—';
   $('n').textContent=k==='exp'?`指數分配：結果只跟 b − a = ${f4(b-a)} 有關，等於 S(${f4(b-a)}) = ${f4(Math.exp(-(b-a)/3))}（無記憶）`:'把 a 往右拉，看條件機率怎麼變。'};
  root.addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(!d)return;k=d.dataset.d;root.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('on',x===d));draw()});
  ['a','b'].forEach(x=>$(x).addEventListener('input',draw));ro($('sv'),draw)}},
pay:{title:'有理賠時的給付分配',html:`<h3>有理賠時的給付分配</h3>
 <p class="lede">損失 X 的密度（灰線），自負額 d。只看 X > d 的部分，往左移 d、再除以 S(d)，就是給付 Y 的密度（綠線）。</p>
 <div class="card"><div class="ops" data-r="ops"></div><div class="fig"><svg data-r="sv"></svg></div>
 <div class="sl"><span>自負額 d</span><input type="range" data-r="d" min="0" max="0.7" step="0.01" value="0.2"><b data-r="dv"></b></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n"></span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);let k='exp';
  $('ops').innerHTML=Object.entries(DIST).map(([id,D])=>`<button class="op ${id===k?'on':''}" data-d="${id}">${D.n}</button>`).join('');
  const draw=()=>{const D=DIST[k],lo=D.lo||0,L=D.L,d=lo+(L-lo)*+$('d').value;$('dv').textContent=f4(d);const S=x=>1-D.F(x),Sd=S(d);
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||220,x0=30,x1=W-10,y0=H-20,y1=10;let mx=0;for(let i=0;i<=100;i++){const x=lo+(L-lo)*i/100+1e-9;mx=Math.max(mx,D.f(x),D.f(x+d)/Sd)}
   const sx=x=>x0+(x1-x0)*x/L,sy=v=>y0-(y0-y1)*Math.min(v,mx)/mx;
   let p1='',p2='';for(let i=0;i<=100;i++){const x=lo+(L-lo)*i/100;p1+=`${sx(x)},${sy(D.f(x+1e-9))} `}for(let i=0;i<=100;i++){const y=(L-d)*i/100;p2+=`${sx(y)},${sy(D.f(y+d+1e-9)/Sd)} `}
   $('sv').innerHTML=`<line class="ax" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><polyline class="crv" points="${p1}" opacity=".5"/><polyline class="crv2" points="${p2}"/><text x="${sx(d)-3}" y="${H-4}">d</text>`;
   const y=(L-d)/4;$('f').textContent=`G(${f4(y)}) = [F(${f4(y+d)}) − F(d)] / S(d)`;$('t').textContent=f4((D.F(y+d)-D.F(d))/Sd);
   $('n').textContent=k==='exp'?'指數分配：綠線形狀跟原本一模一樣（無記憶性）。':'其他分配：給付的分配形狀會隨 d 改變。'};
  root.addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(!d)return;k=d.dataset.d;root.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('on',x===d));draw()});
  $('d').addEventListener('input',draw);ro($('sv'),draw)}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li><b>P(X∈A | X∈B) = P(X∈A∩B) / P(X∈B)</b>，分子一定要取交集。</li>
 <li>尾端條件：<b>P(X > b | X > a) = S(b)/S(a)</b>；常數 c 會約掉。</li>
 <li>指數分配<b>無記憶</b>：已超過 a，再多 t 的機率 = S(t)。</li>
 <li>給付 Y = X − d（有理賠時）：<b>g(y) = f(y + d)/S(d)</b>。</li>
 <li>給付金額換回損失金額，再用損失的分配算。</li>
 <li>「至多 4 件時至少 1 件」：分子分母都只算 0–4 件。</li></ul></div>`,init(){}},
};
const ORDER=['cond','pay','tips'];
ILLUS.c06={title:'06 隨機變數的條件機率',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
