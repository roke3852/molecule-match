/* 第 3 章 條件機率：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const f4=x=>(Math.round(x*10000)/10000).toString();
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.sl{display:grid;grid-template-columns:7em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif;overflow-wrap:anywhere}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}
.res .note{font-size:14px;color:var(--mut)}
.sq{position:relative;width:100%;max-width:420px;aspect-ratio:1;margin:8px auto;border:1.5px solid var(--ink);border-radius:6px;overflow:hidden;background:light-dark(#f6f8f8,#0f1a1c)}
.sq div{position:absolute}
.sq .b{left:0;top:0;bottom:0;background:light-dark(rgba(58,116,121,.18),rgba(91,144,149,.22));border-right:2px dashed var(--teal)}
.sq .a{background:light-dark(rgba(163,118,58,.25),rgba(168,138,92,.25));border:1.5px solid var(--amb)}
.sq .ab{background:var(--teal);opacity:.75}
.sq span{position:absolute;font:600 13px Inter,sans-serif;color:var(--ink)}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}
.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.tree{width:100%;display:block;max-width:560px;margin:0 auto}
.tree line{stroke:var(--mut);stroke-width:1.4}.tree line.hi{stroke:var(--teal);stroke-width:3}
.tree text{font:13px Inter,"Noto Sans TC",sans-serif;fill:var(--ink)}.tree text.p{fill:var(--mut);font-size:12px}.tree text.hi{fill:var(--teal);font-weight:700}
.why{font-size:15px;background:var(--tint);border-radius:12px;padding:12px 14px;margin-top:10px;line-height:1.65}
.kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px}
.kv div{border:1px solid var(--rule);border-radius:12px;padding:8px 12px}.kv small{display:block;color:var(--mut);font-size:12px}.kv b{font:700 18px "Libre Caslon Text",serif}
.kv .y{border-color:var(--teal);background:var(--tint)}
.dots{display:flex;flex-wrap:wrap;gap:4px;margin:10px 0}.dots i{width:22px;height:22px;border-radius:5px;background:var(--rule);display:grid;place-items:center;font:600 10px Inter;color:var(--mut);font-style:normal}
.dots i.f{background:light-dark(#efd9d5,#3a2624);color:var(--red,#b0564c)}.dots i.s{background:var(--teal);color:#fff}
.tips{margin:0;padding-left:1.2em}.tips li{margin:6px 0;line-height:1.6}.tips b{font-family:"Libre Caslon Text",serif}
`;
const SECS={
cond:{title:'條件機率：樣本空間縮小',html:`<h3>條件機率：樣本空間縮小</h3>
 <p class="lede">正方形是全部（面積 1）。已知 B 發生，就只看左邊的 B 那一塊；P(A|B) 是 A 在 B 裡面占的比例。</p>
 <div class="card"><div class="sq" data-r="sq"></div>
 <div class="sl"><span>P(B)</span><input type="range" data-r="b" min="0.1" max="0.9" step="0.05" value="0.5"><b data-r="bv"></b></div>
 <div class="sl"><span>P(A | B)</span><input type="range" data-r="ab" min="0" max="1" step="0.05" value="0.4"><b data-r="abv"></b></div>
 <div class="sl"><span>P(A | Bᶜ)</span><input type="range" data-r="anb" min="0" max="1" step="0.05" value="0.2"><b data-r="anbv"></b></div>
 <div class="kv"><div><small>P(A ∩ B)</small><b data-r="k1"></b></div><div><small>P(A)</small><b data-r="k2"></b></div><div><small>P(B | A)</small><b data-r="k3"></b></div><div data-r="k4w"><small>A、B 獨立？</small><b data-r="k4"></b></div></div>
 <div class="why">P(A|B) 和 P(B|A) 不一樣：前者看 B 裡有多少 A，後者看 A 裡有多少 B。當 P(A|B) = P(A|Bᶜ) 時，知不知道 B 都不影響 A，這就是獨立。</div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const b=+$('b').value,ab=+$('ab').value,anb=+$('anb').value;$('bv').textContent=b;$('abv').textContent=ab;$('anbv').textContent=anb;
   const pab=b*ab,pa=pab+(1-b)*anb;
   $('sq').innerHTML=`<div class="b" style="width:${b*100}%"></div><div class="ab" style="left:0;width:${b*100}%;top:0;height:${ab*100}%"></div><div class="a" style="left:${b*100}%;right:0;top:0;height:${anb*100}%"></div><span style="left:6px;bottom:6px">B</span><span style="right:6px;bottom:6px">Bᶜ</span><span style="left:6px;top:4px;color:#fff">A∩B</span>`;
   $('k1').textContent=f4(pab);$('k2').textContent=f4(pa);$('k3').textContent=pa?f4(pab/pa):'—';const ind=Math.abs(ab-anb)<1e-9;$('k4').textContent=ind?'是':'否';$('k4w').classList.toggle('y',ind)};
  ['b','ab','anb'].forEach(k=>$(k).addEventListener('input',upd));upd()}},
tree:{title:'樹狀圖：全機率與貝氏',html:`<h3>樹狀圖：全機率與貝氏</h3>
 <p class="lede">先分群（第一層），再看每一群發生 A 的機率（第二層）。同一條路徑相乘，相同結果相加。</p>
 <div class="card"><div class="sl"><span>第 1 群比例</span><input type="range" data-r="p" min="0.05" max="0.95" step="0.05" value="0.3"><b data-r="pv"></b></div>
 <div class="sl"><span>第 1 群 P(A)</span><input type="range" data-r="a1" min="0" max="1" step="0.05" value="0.2"><b data-r="a1v"></b></div>
 <div class="sl"><span>第 2 群 P(A)</span><input type="range" data-r="a2" min="0" max="1" step="0.05" value="0.05"><b data-r="a2v"></b></div>
 <svg class="tree" viewBox="0 0 420 220" data-r="sv"></svg>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n"></span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const p=+$('p').value,a1=+$('a1').value,a2=+$('a2').value;$('pv').textContent=p;$('a1v').textContent=a1;$('a2v').textContent=a2;
   const j1=p*a1,j2=(1-p)*a2,pa=j1+j2;
   $('sv').innerHTML=`<line x1="20" y1="110" x2="150" y2="55"/><line x1="20" y1="110" x2="150" y2="165"/>
    <line class="hi" x1="150" y1="55" x2="290" y2="25"/><line x1="150" y1="55" x2="290" y2="85"/><line class="hi" x1="150" y1="165" x2="290" y2="135"/><line x1="150" y1="165" x2="290" y2="195"/>
    <text x="60" y="70" class="p">${p}</text><text x="60" y="160" class="p">${f4(1-p)}</text><text x="155" y="50">第 1 群</text><text x="155" y="182">第 2 群</text>
    <text x="210" y="32" class="p">${a1}</text><text x="210" y="138" class="p">${a2}</text><text x="296" y="29" class="hi">A：${f4(j1)}</text><text x="296" y="89">Aᶜ：${f4(p-j1)}</text><text x="296" y="139" class="hi">A：${f4(j2)}</text><text x="296" y="199">Aᶜ：${f4(1-p-j2)}</text>`;
   $('f').textContent=`P(A) = ${p}×${a1} + ${f4(1-p)}×${a2}`;$('t').textContent=f4(pa);
   $('n').textContent=pa?`反過來：已知 A，來自第 1 群的機率 = ${f4(j1)} ÷ ${f4(pa)} = ${f4(j1/pa)}（第 4 章貝氏定理）`:''};
  ['p','a1','a2'].forEach(k=>$(k).addEventListener('input',upd));upd()}},
indep:{title:'獨立：補集也獨立',html:`<h3>獨立：補集也獨立</h3>
 <p class="lede">幾個獨立事件，「全部沒發生」就是把每個沒發生的機率相乘；「至少一個」再用 1 減。</p>
 <div class="card"><div data-r="sls"></div><div class="ops"><button class="op" data-add="1">加一個事件</button><button class="op" data-add="-1">減一個事件</button></div>
 <div class="kv"><div><small>全部發生</small><b data-r="all"></b></div><div><small>全部沒發生</small><b data-r="none"></b></div><div class="y"><small>至少一個</small><b data-r="one"></b></div><div><small>恰好一個</small><b data-r="ex"></b></div></div>
 <div class="why">只有在「相互獨立」時才能這樣乘。如果只是兩兩獨立，三個一起的機率要另外給。</div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);let ps=[.3,.5,.2];
  const build=()=>{$('sls').innerHTML=ps.map((p,i)=>`<div class="sl"><span>P(E${i+1})</span><input type="range" data-i="${i}" min="0" max="1" step="0.05" value="${p}"><b>${p}</b></div>`).join('');upd()};
  const upd=()=>{let all=1,none=1;ps.forEach(p=>{all*=p;none*=1-p});let ex=0;ps.forEach((p,i)=>{let t=p;ps.forEach((q,j)=>{if(j!==i)t*=1-q});ex+=t});
   $('all').textContent=f4(all);$('none').textContent=f4(none);$('one').textContent=f4(1-none);$('ex').textContent=f4(ex)};
  root.addEventListener('input',e=>{const i=e.target.dataset.i;if(i!=null){ps[+i]=+e.target.value;e.target.nextElementSibling.textContent=ps[+i];upd()}});
  root.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(!a)return;if(+a.dataset.add>0&&ps.length<6)ps.push(.25);if(+a.dataset.add<0&&ps.length>1)ps.pop();build()});build()}},
wait:{title:'等待第一次成功',html:`<h3>等待第一次成功</h3>
 <p class="lede">每次獨立、成功率 p。按「試一次」模擬，看「超過 n 次才成功」= 前 n 次都失敗 = (1 − p)ⁿ。</p>
 <div class="card"><div class="sl"><span>成功率 p</span><input type="range" data-r="p" min="0.05" max="0.9" step="0.05" value="0.25"><b data-r="pv"></b></div>
 <div class="sl"><span>n</span><input type="range" data-r="n" min="1" max="12" step="1" value="3"><b data-r="nv"></b></div>
 <div class="dots" data-r="d"></div><div class="ops"><button class="op" data-go="1">試一次</button><button class="op" data-go="0">重來</button></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note">無記憶性：已經失敗 m 次後，再失敗 n 次的機率還是 (1 − p)ⁿ。</span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);let seq=[];
  const upd=()=>{const p=+$('p').value,n=+$('n').value;$('pv').textContent=p;$('nv').textContent=n;$('f').textContent=`P(超過 ${n} 次才成功) = ${f4(1-p)}^${n}`;$('t').textContent=f4(Math.pow(1-p,n));
   $('d').innerHTML=seq.map((s,i)=>`<i class="${s?'s':'f'}">${i+1}</i>`).join('')||'<span style="color:var(--mut);font-size:14px">還沒開始</span>'};
  root.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;if(g.dataset.go==='0')seq=[];else if(!seq.includes(true))seq.push(Math.random()<+$('p').value);else seq=[Math.random()<+$('p').value];upd()});
  ['p','n'].forEach(k=>$(k).addEventListener('input',upd));upd()}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li><b>P(A|B) = P(A∩B)/P(B)</b>：題目說「已知、given、在…之中、of those」就是條件。</li>
 <li>「of those with X, 1/3 have Y」= P(Y|X)，要乘 P(X) 才是交集。</li>
 <li>獨立：<b>P(A∩B) = P(A)P(B)</b>；互斥：<b>P(A∩B) = 0</b>，兩者不同。</li>
 <li>獨立題的「至少一個」：<b>1 − ∏(1 − pᵢ)</b>。</li>
 <li>兩兩獨立 ≠ 相互獨立，三個一起要另外檢查。</li>
 <li>條件下機率規則照用：P(Aᶜ|C) = 1 − P(A|C)。</li>
 <li>「超過 n 次才成功」= 前 n 次都失敗；「A 比 B 先」= P(A)/(P(A)+P(B))。</li></ul></div>`,init(){}},
};
const ORDER=['cond','tree','indep','wait','tips'];
ILLUS.c03={title:'03 條件機率',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
