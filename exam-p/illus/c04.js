/* 第 4 章 貝氏定理：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const f4=x=>(Math.round(x*10000)/10000).toString();
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.gr{display:grid;grid-template-columns:4.5em minmax(0,1fr) minmax(0,1fr) 4.2em;gap:6px 8px;align-items:center;font-size:14px}
.gr .h{color:var(--mut);font-size:12px}.gr input{width:100%;accent-color:var(--teal);height:30px}.gr b{text-align:right;font-variant-numeric:tabular-nums}
.bars{margin-top:12px}.bars .r{display:grid;grid-template-columns:4.5em minmax(0,1fr) 4.5em;gap:8px;align-items:center;margin:4px 0;font-size:14px}
.bars .r div{height:20px;background:var(--rule);border-radius:4px;overflow:hidden;display:flex}.bars .r i{display:block;height:100%}
.bars .pri i{background:var(--mut)}.bars .post i{background:var(--teal)}.bars b{text-align:right;font-variant-numeric:tabular-nums}
.lg{display:flex;gap:14px;font-size:13px;color:var(--mut);margin:8px 0}.lg span::before{content:'';display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px;background:var(--c)}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}
.sl{display:grid;grid-template-columns:7em minmax(0,1fr) 3.6em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.ppl{display:grid;grid-template-columns:repeat(40,minmax(0,1fr));gap:2px;margin:12px 0}
.ppl i{aspect-ratio:1;border-radius:2px;background:var(--rule)}
.ppl i.tp{background:var(--teal)}.ppl i.fp{background:var(--amb)}.ppl i.fn{background:light-dark(#9fc3c5,#2f5558)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
.bg{border:1px solid var(--rule);border-radius:12px;padding:8px 12px;margin:0 0 8px}.bg .bt{display:flex;justify-content:space-between;gap:8px;font-size:15px}.bg .bt span{color:var(--mut);font-size:13px}
.bg .sl{grid-template-columns:5.5em minmax(0,1fr) 3.4em;margin:2px 0;font-size:14px}
.op.on{background:var(--teal);border-color:var(--teal);color:#fff}
.bh4{font-size:15px;margin:14px 0 6px}.cnt{font-size:14px}.cnt .cr{display:grid;grid-template-columns:3.6em minmax(0,1fr) auto;gap:8px;padding:6px 0;border-bottom:1px solid var(--rule);font-variant-numeric:tabular-nums}.cnt .tot{border-bottom:0;color:var(--teal)}
.ask{margin-top:12px;font-size:14px;color:var(--mut)}.ask .ops{margin:6px 0 4px}
.why{font-size:15px;background:var(--tint);border-radius:12px;padding:12px 14px;margin-top:10px;line-height:1.65}
.tips{margin:0;padding-left:1.2em}.tips li{margin:6px 0;line-height:1.6}.tips b{font-family:"Libre Caslon Text",serif}
`;
const SECS={
bayes:{title:'已知出險，他是哪一群？貝氏用人數來想',html:`<h3>已知出險，他是哪一群？貝氏用人數來想</h3>
 <p class="lede">每一群有兩個數字：這群占全部的幾 %，以及這群出事的機率（例如出險率）。拿一萬個人實際數一數，就知道「出事的人」裡面各群占多少。</p>
 <div class="ops" data-r="pre"></div>
 <div class="card"><div data-r="g"></div>
 <h4 class="bh4" data-r="nh"></h4><div class="cnt" data-r="n"></div>
 <div class="lg" data-r="lg"></div><div class="bars" data-r="b"></div>
 <div class="ask"><span data-r="aq"></span><div class="ops" data-r="ask"></div></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="nt"></span></div>
 <div class="why" data-r="why"></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);const N=10000;const fmt=x=>Math.round(x).toLocaleString('en-US');const pct=x=>(Math.round(x*1000)/10)+'%';
  const PRE=[
   {n:'保戶年齡',u:'保戶',who:'這位保戶',e:'出險',er:'出險率',g:[['年輕',30,.20],['中年',50,.10],['年長',20,.05]]},
   {n:'三家工廠',u:'零件',who:'這個零件',e:'是不良品',er:'不良率',g:[['甲廠',50,.02],['乙廠',30,.03],['丙廠',20,.05]]},
   {n:'健康檢查',u:'人',who:'這個人',e:'檢驗陽性',er:'陽性率',g:[['有病',1,.95],['沒病',99,.02]]}];
  let P,G,ask=0;
  const setShare=(i,v)=>{const n=G.length;v=Math.max(1,Math.min(100-(n-1),Math.round(v)));const o=G.map((g,j)=>j).filter(j=>j!==i);const rest=100-v;const old=o.reduce((a,j)=>a+G[j][1],0);
   const raw=o.map(j=>old?G[j][1]/old*rest:rest/o.length);let fl=raw.map(x=>Math.max(1,Math.floor(x)));let left=rest-fl.reduce((a,b)=>a+b,0);
   const ord=raw.map((x,k)=>[x-Math.floor(x),k]).sort((a,b)=>b[0]-a[0]);let q=0;while(left>0){fl[ord[q%ord.length][1]]++;left--;q++}
   while(left<0){const k=fl.indexOf(Math.max(...fl));fl[k]--;left++}
   G[i][1]=v;o.forEach((j,k)=>G[j][1]=fl[k])};
  const pick=p=>{P=PRE[p];G=P.g.map(g=>g.slice());ask=0;
   $('pre').innerHTML=PRE.map((x,k)=>`<button class="op${k===p?' on':''}" data-p="${k}">${x.n}</button>`).join('');
   $('g').innerHTML=G.map((g,i)=>`<div class="bg"><div class="bt"><b>${g[0]}</b><span data-s="${i}"></span></div>
    <div class="sl"><span>占全部${P.u}</span><input type="range" min="1" max="99" step="1" value="${g[1]}" data-i="${i}" data-k="1"><b data-sv="${i}"></b></div>
    <div class="sl"><span>${P.er}</span><input type="range" min="0" max="1" step="0.01" value="${g[2]}" data-i="${i}" data-k="2"><b data-rv="${i}"></b></div></div>`).join('');
   $('nh').textContent=`用 ${fmt(N)} 個${P.u}實際數一數`;
   $('lg').innerHTML=`<span style="--c:var(--mut)">占全部${P.u}</span><span style="--c:var(--teal)">占${P.e}的${P.u}</span>`;
   $('aq').textContent=`要問：已知${P.who}${P.e}，它屬於哪一群？`;upd()};
  const upd=()=>{G.forEach((g,i)=>{root.querySelector(`[data-sv="${i}"]`).textContent=g[1]+'%';root.querySelector(`[data-rv="${i}"]`).textContent=g[2].toFixed(2);
    root.querySelector(`[data-s="${i}"]`).textContent=`占 ${g[1]}%，${P.er} ${g[2].toFixed(2)}`;const inp=root.querySelector(`[data-i="${i}"][data-k="1"]`);if(+inp.value!==g[1])inp.value=g[1]});
   const ppl=G.map(g=>N*g[1]/100),hit=G.map((g,i)=>ppl[i]*g[2]),H=hit.reduce((a,b)=>a+b,0);
   $('n').innerHTML=G.map((g,i)=>`<div class="cr"><b>${g[0]}</b><span>${fmt(ppl[i])} 個 × ${g[2].toFixed(2)}</span><span>＝ <b>${fmt(hit[i])}</b> 個${P.e}</span></div>`).join('')+
    `<div class="cr tot"><b>合計</b><span>${P.e}的${P.u}</span><span>＝ <b>${fmt(H)}</b> 個</span></div>`;
   $('b').innerHTML=G.map((g,i)=>`<div class="r pri"><span>${g[0]}</span><div><i style="width:${g[1]}%"></i></div><b>${g[1]}%</b></div><div class="r post"><span></span><div><i style="width:${H?hit[i]/H*100:0}%"></i></div><b>${H?pct(hit[i]/H):'—'}</b></div>`).join('');
   $('ask').innerHTML=G.map((g,i)=>`<button class="op${i===ask?' on':''}" data-a="${i}">${g[0]}</button>`).join('');
   const a=G[ask];
   $('f').textContent=H?`P(${a[0]} | ${P.e}) ＝ ${fmt(hit[ask])} ÷ ${fmt(H)}`:`沒有任何${P.u}${P.e}`;$('t').textContent=H?f4(hit[ask]/H):'—';
   $('nt').textContent=H?`換成機率：(${(a[1]/100).toFixed(2)} × ${a[2].toFixed(2)}) ÷ ${f4(H/N)}。分母 ${f4(H/N)} 就是全機率 P(${P.e})，也就是「全部${P.u}裡${P.e}的比例」。`:'';
   const hi=G.map((g,i)=>[g[2],i]).sort((x,y)=>y[0]-x[0])[0][1];
   $('why').textContent=H?`${G[hi][0]}的${P.er}最高，所以在${P.e}的${P.u}裡，${G[hi][0]}的比例從 ${G[hi][1]}% 變成 ${pct(hit[hi]/H)}。${P.er}越高的群，看到「${P.e}」之後占比越大；這就是事前（看之前）到事後（看之後）的更新。`:''};
  root.addEventListener('input',e=>{const i=e.target.dataset.i;if(i==null)return;const k=+e.target.dataset.k;if(k===1)setShare(+i,+e.target.value);else G[+i][2]=+e.target.value;upd()});
  root.addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){pick(+p.dataset.p);return}const a=e.target.closest('[data-a]');if(a){ask=+a.dataset.a;upd()}});
  pick(0)}},
test:{title:'檢驗陽性就一定有病嗎？',html:`<h3>檢驗陽性就一定有病嗎？</h3>
 <p class="lede">一格代表一個人，共 1000 人。綠色是真陽性，黃色是偽陽性。陽性的人裡真正有病的比例，常常比直覺低很多。</p>
 <div class="card"><div class="sl"><span>盛行率</span><input type="range" data-r="p" min="0.001" max="0.2" step="0.001" value="0.01"><b data-r="pv"></b></div>
 <div class="sl"><span>敏感度</span><input type="range" data-r="s" min="0.5" max="1" step="0.01" value="0.95"><b data-r="sv"></b></div>
 <div class="sl"><span>偽陽性率</span><input type="range" data-r="f" min="0" max="0.2" step="0.005" value="0.02"><b data-r="fv"></b></div>
 <div class="ppl" data-r="g"></div><div class="lg"><span style="--c:var(--teal)">有病・陽性</span><span style="--c:light-dark(#9fc3c5,#2f5558)">有病・陰性</span><span style="--c:var(--amb)">沒病・陽性</span></div>
 <div class="res"><span class="f" data-r="ff"></span><span class="big" data-r="t"></span><span class="note">敏感度 = P(陽性 | 有病)；偽陽性率 = P(陽性 | 沒病)。</span></div>
 <div class="why">盛行率很低時，即使檢驗很準，沒病的人太多，偽陽性的人數還是會跟真陽性差不多，甚至更多。</div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const p=+$('p').value,s=+$('s').value,f=+$('f').value;$('pv').textContent=p;$('sv').textContent=s;$('fv').textContent=f;
   const N=1000,d=Math.round(N*p),tp=Math.round(d*s),fn=d-tp,fp=Math.round((N-d)*f);
   const cells=[];for(let i=0;i<N;i++)cells.push(i<tp?'tp':i<d?'fn':i<d+fp?'fp':'');
   $('g').innerHTML=cells.map(c=>`<i class="${c}"></i>`).join('');
   const exact=p*s/(p*s+(1-p)*f);$('ff').textContent=`陽性 ${tp+fp} 人中真的有病 ${tp} 人（精確值 ${f4(p*s)} ÷ ${f4(p*s+(1-p)*f)}）`;$('t').textContent=f4(exact)};
  ['p','s','f'].forEach(k=>$(k).addEventListener('input',upd));upd()}},
tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li>看到「已知結果，問來自哪一群」就是<b>貝氏</b>。</li>
 <li>做一張表：<b>群｜比例｜P(結果|群)｜乘積</b>，最後一欄相加就是分母。</li>
 <li>只給倍數時設最小的為 p，<b>p 通常會約掉</b>。</li>
 <li>條件是「存活」「沒理賠」時，要用<b>補集的機率</b>（1 − 死亡率）。</li>
 <li>只限定某幾群時（例如只看三個年份），<b>分母只加那幾群</b>。</li>
 <li>同一個物件重複試驗（同一顆骰子擲兩次），要<b>先分群再平方</b>，不能先平均再平方。</li>
 <li>想不清楚時，用<b>一萬人</b>算實際人數。</li></ul></div>`,init(){}},
};
const ORDER=['bayes','test','tips'];
ILLUS.c04={title:'04 貝氏定理',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
