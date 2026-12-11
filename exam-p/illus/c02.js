/* 第 2 章 排列組合：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};
const C=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=0;i<k;i++)v=v*(n-i)/(i+1);return Math.round(v)};
const P=(n,k)=>{let v=1;for(let i=0;i<k;i++)v*=n-i;return v};
const fmt=x=>Number.isInteger(x)?x.toLocaleString('en-US'):(Math.round(x*10000)/10000).toString();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.sl{display:grid;grid-template-columns:6.5em minmax(0,1fr) 3em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif;overflow-wrap:anywhere}
.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center;white-space:nowrap}
.res .note{font-size:14px;color:var(--mut)}
.slots{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.slot{min-width:46px;padding:6px 4px;border-radius:10px;border:1.5px solid var(--teal);text-align:center;background:var(--tint)}
.slot small{display:block;font-size:11px;color:var(--mut)}.slot b{font:700 18px "Libre Caslon Text",serif;color:var(--teal)}
.slot.off{border-style:dashed;border-color:var(--rule);background:none}.slot.off b{color:var(--mut)}
.tree{width:100%;display:block}
.tree line{stroke:var(--mut);stroke-width:1}.tree circle{fill:var(--teal)}.tree circle.leaf{fill:var(--amb)}
.tree text{font:12px Inter,sans-serif;fill:var(--mut)}
.tiles{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.tile{width:40px;height:44px;border-radius:8px;display:grid;place-items:center;font:700 20px "Libre Caslon Text",serif;color:#fff}
.inp1{width:100%;min-height:46px;font-size:18px;padding:0 12px;border:1px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);letter-spacing:2px;text-transform:uppercase}
.grp{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
.grp .g{border:1px solid var(--rule);border-radius:10px;padding:6px 8px;display:flex;flex-direction:column;gap:3px;align-items:center;font:14px "Libre Caslon Text",serif}
.grp .g.hi{border-color:var(--teal);background:var(--tint)}
.urn{display:flex;flex-wrap:wrap;gap:4px;margin:10px 0;max-width:420px}
.urn i{width:16px;height:16px;border-radius:50%;display:block}
.hb{margin-top:10px}.hb .r{display:grid;grid-template-columns:4.5em minmax(0,1fr) 4.5em;gap:8px;align-items:center;font-size:14px;margin:3px 0}
.hb .r div{height:16px;background:var(--rule);border-radius:4px;overflow:hidden}.hb .r i{display:block;height:100%;background:var(--mut)}
.hb .r.hi i{background:var(--teal)}.hb .r.hi b{color:var(--teal)}.hb .r b{text-align:right;font-variant-numeric:tabular-nums}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.two>div{border:1px solid var(--rule);border-radius:12px;padding:10px}
.two h4{margin:0 0 6px;font-size:15px}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}
.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.why{font-size:15px;background:var(--tint);border-radius:12px;padding:12px 14px;margin-top:10px;line-height:1.65}
.tips{margin:0;padding-left:1.2em}.tips li{margin:6px 0;line-height:1.6}.tips b{font-family:"Libre Caslon Text",serif}
`;
const COLS=['#3a7479','#a3763a','#7a6aa0','#5e8a4f','#b0564c','#4f7aa3'];

const SECS={
count:{title:'數數就是機率：乘法原理',html:`<h3>數數就是機率：乘法原理</h3>
 <p class="lede">每個結果機率相同時，機率 = 有利的結果數 ÷ 全部結果數。全部結果數常用乘法原理：每一步的選法相乘。</p>
 <div class="card"><div class="sl"><span>第 1 步選法</span><input type="range" data-r="a" min="1" max="4" value="3"><b data-r="av"></b></div>
 <div class="sl"><span>第 2 步選法</span><input type="range" data-r="b" min="1" max="4" value="2"><b data-r="bv"></b></div>
 <div class="sl"><span>第 3 步選法</span><input type="range" data-r="c" min="1" max="3" value="2"><b data-r="cv"></b></div>
 <svg class="tree" data-r="sv" viewBox="0 0 340 220"></svg>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note">每一條從左到右的路徑就是一種結果，終點（右邊的點）數量就是總數。</span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const a=+$('a').value,b=+$('b').value,c=+$('c').value;$('av').textContent=a;$('bv').textContent=b;$('cv').textContent=c;
   const W=340,H=220,xs=[16,120,220,320];let h='';const leaves=a*b*c;
   const y=(i,n)=>H*(i+.5)/n;
   for(let i=0;i<a;i++){const y1=y(i,a);h+=`<line x1="${xs[0]}" y1="${H/2}" x2="${xs[1]}" y2="${y1}"/>`;
    for(let j=0;j<b;j++){const y2=y(i*b+j,a*b);h+=`<line x1="${xs[1]}" y1="${y1}" x2="${xs[2]}" y2="${y2}"/>`;
     for(let k=0;k<c;k++){const y3=y((i*b+j)*c+k,leaves);h+=`<line x1="${xs[2]}" y1="${y2}" x2="${xs[3]}" y2="${y3}"/><circle class="leaf" cx="${xs[3]}" cy="${y3}" r="3"/>`}
     h+=`<circle cx="${xs[2]}" cy="${y2}" r="3.5"/>`}
    h+=`<circle cx="${xs[1]}" cy="${y1}" r="4"/>`}
   h+=`<circle cx="${xs[0]}" cy="${H/2}" r="5"/>`;$('sv').innerHTML=h;
   $('f').textContent=`${a} × ${b} × ${c}`;$('t').textContent=leaves+' 種'};
  ['a','b','c'].forEach(k=>$(k).addEventListener('input',upd));upd()}},

perm:{title:'排列：一格一格填',html:`<h3>排列：一格一格填</h3>
 <p class="lede">n 個不同的人排進 k 個位置。第一格有 n 種選擇，每填一格就少一個人。看順序就是排列。</p>
 <div class="card"><div class="sl"><span>n（人數）</span><input type="range" data-r="n" min="1" max="10" value="6"><b data-r="nv"></b></div>
 <div class="sl"><span>k（位置）</span><input type="range" data-r="k" min="1" max="10" value="3"><b data-r="kv"></b></div>
 <div class="slots" data-r="sl"></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n2"></span></div>
 <div class="ops"><button class="op" data-o="half">加條件：甲要在乙前面</button></div><div class="why" data-r="why" hidden></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);let half=false;
  const upd=()=>{const n=+$('n').value;const ks=$('k');ks.max=n;if(+ks.value>n)ks.value=n;const k=+ks.value;$('nv').textContent=n;$('kv').textContent=k;
   $('sl').innerHTML=Array.from({length:n},(_,i)=>`<div class="slot ${i<k?'':'off'}"><small>第 ${i+1} 格</small><b>${i<k?n-i:'—'}</b></div>`).join('');
   const v=P(n,k);$('f').textContent=k===n?`${n}! = ${Array.from({length:n},(_,i)=>n-i).join(' × ')}`:`P(${n},${k}) = ${Array.from({length:k},(_,i)=>n-i).join(' × ')}`;
   $('t').textContent=fmt(half&&k===n&&n>=2?v/2:v);$('n2').textContent=k===n?'全部排進去就是 n!':'只排 k 格，乘 k 項就停';
   root.querySelector('[data-o]').classList.toggle('on',half);$('why').hidden=!half;
   $('why').textContent=n>=2&&k===n?`把甲、乙互換，可以把「甲在前」的排法一一對應到「乙在前」的排法，所以剛好各占一半：${fmt(v)} ÷ 2 = ${fmt(v/2)}。`:'這個條件要所有人都排進去（k = n）才好用，先把 k 拉到跟 n 一樣。'};
  ['n','k'].forEach(x=>$(x).addEventListener('input',upd));root.querySelector('[data-o]').addEventListener('click',()=>{half=!half;upd()});upd()}},

dup:{title:'有重複字母的排列',html:`<h3>有重複字母的排列</h3>
 <p class="lede">輸入一個英文字，看相同的字母怎麼讓排列數變少：相同字母互換不算新排法，每一組都要除掉。</p>
 <div class="card"><input class="inp1" data-r="w" value="PEPPER" maxlength="12" aria-label="輸入英文字">
 <div class="tiles" data-r="ti"></div><div class="grp" data-r="gp"></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n2"></span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const w=($('w').value||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,12);const cnt={};[...w].forEach(c=>cnt[c]=(cnt[c]||0)+1);
   const keys=Object.keys(cnt);const col={};keys.forEach((c,i)=>col[c]=COLS[i%COLS.length]);
   $('ti').innerHTML=[...w].map(c=>`<span class="tile" style="background:${col[c]}">${c}</span>`).join('');
   $('gp').innerHTML=keys.map(c=>`<span class="g ${cnt[c]>1?'hi':''}"><b>${c}</b>${cnt[c]} 個 → ÷ ${cnt[c]}!</span>`).join('');
   const n=w.length;if(!n){$('f').textContent='';$('t').textContent='';return}
   const den=keys.map(c=>fact(cnt[c])).reduce((a,b)=>a*b,1);
   $('f').textContent=`${n}! / (${keys.filter(c=>cnt[c]>1).map(c=>cnt[c]+'!').join('·')||'1'})`;$('t').textContent=fmt(fact(n)/den);
   $('n2').textContent=`如果字母都不同會有 ${fmt(fact(n))} 種`};
  $('w').addEventListener('input',upd);upd()}},

comb:{title:'組合：排列再除掉順序',html:`<h3>組合：排列再除掉順序</h3>
 <p class="lede">選人不看順序時，同一組 k 個人在排列裡被算了 k! 次，所以 C(n,k) = P(n,k) ÷ k!。</p>
 <div class="card"><div class="sl"><span>n</span><input type="range" data-r="n" min="2" max="8" value="5"><b data-r="nv"></b></div>
 <div class="sl"><span>k</span><input type="range" data-r="k" min="1" max="8" value="3"><b data-r="kv"></b></div>
 <div class="grp" data-r="ex"></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note" data-r="n2"></span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const n=+$('n').value;const ks=$('k');ks.max=n;if(+ks.value>n)ks.value=n;const k=+ks.value;$('nv').textContent=n;$('kv').textContent=k;
   const L='ABCDEFGH'.slice(0,n);const first=L.slice(0,k);
   const perms=[];const go=(p,r)=>{if(!r.length){perms.push(p);return}for(let i=0;i<r.length;i++)go(p+r[i],r.slice(0,i)+r.slice(i+1))};go('',first);
   $('ex').innerHTML=`<span class="g hi"><b>{${[...first].join(',')}}</b>這一組</span>`+perms.slice(0,12).map(p=>`<span class="g">${p}</span>`).join('')+(perms.length>12?`<span class="g">…共 ${perms.length} 種順序</span>`:'');
   $('f').textContent=`C(${n},${k}) = P(${n},${k}) ÷ ${k}! = ${fmt(P(n,k))} ÷ ${fmt(fact(k))}`;$('t').textContent=fmt(C(n,k));
   $('n2').textContent=`對稱性：C(${n},${k}) = C(${n},${n-k}) = ${C(n,n-k)}，選 ${k} 個要的 = 選 ${n-k} 個不要的。`};
  ['n','k'].forEach(x=>$(x).addEventListener('input',upd));upd()}},

hyper:{title:'不放回抽樣：超幾何',html:`<h3>不放回抽樣：超幾何</h3>
 <p class="lede">箱子裡有 D 個壞的、其他是好的，不放回抽 n 個。拉動數字，看「抽到 x 個壞的」機率怎麼分布。</p>
 <div class="card"><div class="sl"><span>總數 N</span><input type="range" data-r="N" min="4" max="30" value="12"><b data-r="Nv"></b></div>
 <div class="sl"><span>壞的 D</span><input type="range" data-r="D" min="1" max="30" value="4"><b data-r="Dv"></b></div>
 <div class="sl"><span>抽出 n</span><input type="range" data-r="n" min="1" max="30" value="4"><b data-r="nv"></b></div>
 <div class="urn" data-r="urn"></div><div class="hb" data-r="hb"></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note">點上面任一列，看那個 x 的算式。檢查：下標加起來是 n，上標加起來是 N。</span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);let x=1;
  const upd=()=>{const N=+$('N').value;const Ds=$('D'),ns=$('n');Ds.max=N;ns.max=N;if(+Ds.value>N)Ds.value=N;if(+ns.value>N)ns.value=N;const D=+Ds.value,n=+ns.value;
   $('Nv').textContent=N;$('Dv').textContent=D;$('nv').textContent=n;
   $('urn').innerHTML=Array.from({length:N},(_,i)=>`<i style="background:${i<D?'var(--red,#b0564c)':'var(--teal)'}"></i>`).join('');
   const lo=Math.max(0,n-(N-D)),hi=Math.min(D,n);if(x<lo)x=lo;if(x>hi)x=hi;
   const ps=[];for(let k=lo;k<=hi;k++)ps.push([k,C(D,k)*C(N-D,n-k)/C(N,n)]);const mx=Math.max(...ps.map(p=>p[1]));
   $('hb').innerHTML=ps.map(([k,p])=>`<div class="r ${k===x?'hi':''}" data-x="${k}" style="cursor:pointer"><span>x = ${k}</span><div><i style="width:${p/mx*100}%"></i></div><b>${fmt(p)}</b></div>`).join('');
   $('f').textContent=`C(${D},${x})·C(${N-D},${n-x}) / C(${N},${n})`;$('t').textContent=fmt(C(D,x)*C(N-D,n-x)/C(N,n))};
  ['N','D','n'].forEach(k=>$(k).addEventListener('input',upd));$('hb').addEventListener('click',e=>{const r=e.target.closest('[data-x]');if(r){x=+r.dataset.x;upd()}});upd()}},

replace:{title:'放回 vs. 不放回',html:`<h3>放回 vs. 不放回</h3>
 <p class="lede">同一個箱子，抽完放回去，每次機率都一樣；不放回，後面的機率會跟著變。題目說 with / without replacement 要看清楚。</p>
 <div class="card"><div class="sl"><span>紅球</span><input type="range" data-r="r" min="1" max="10" value="3"><b data-r="rv"></b></div>
 <div class="sl"><span>藍球</span><input type="range" data-r="b" min="1" max="10" value="5"><b data-r="bv"></b></div>
 <div class="sl"><span>抽幾次</span><input type="range" data-r="n" min="2" max="5" value="3"><b data-r="nv"></b></div>
 <div class="two"><div><h4>放回</h4><div data-r="w1"></div></div><div><h4>不放回</h4><div data-r="w2"></div></div></div>
 <div class="why" data-r="why"></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const r=+$('r').value,b=+$('b').value;const ns=$('n');ns.max=Math.min(5,r+b);const n=Math.min(+ns.value,r+b);$('rv').textContent=r;$('bv').textContent=b;$('nv').textContent=n;
   const T=r+b;const w1=Math.pow(r/T,n),w2=r>=n?P(r,n)/P(T,n):0;
   $('w1').innerHTML=`<p style="margin:0;font:15px 'Libre Caslon Text',serif">${Array.from({length:n},()=>r+'/'+T).join(' × ')}</p><p style="font:700 22px 'Libre Caslon Text',serif;color:var(--teal);margin:6px 0 0">${fmt(w1)}</p>`;
   $('w2').innerHTML=`<p style="margin:0;font:15px 'Libre Caslon Text',serif">${Array.from({length:n},(_,i)=>(r-i)+'/'+(T-i)).join(' × ')}</p><p style="font:700 22px 'Libre Caslon Text',serif;color:var(--teal);margin:6px 0 0">${fmt(w2)}</p>`;
   $('why').textContent=`連續 ${n} 次都抽到紅球。不放回時紅球越抽越少，機率比較低；箱子很大時兩者會很接近。`};
  ['r','b','n'].forEach(k=>$(k).addEventListener('input',upd));upd()}},

derange:{title:'配對問題：沒有人拿到自己的',html:`<h3>配對問題：沒有人拿到自己的</h3>
 <p class="lede">n 個人的東西隨機發回。用排容算「至少一人拿到自己的」，再用 1 減。人數一多，答案幾乎不變。</p>
 <div class="card"><div class="sl"><span>人數 n</span><input type="range" data-r="n" min="2" max="10" value="4"><b data-r="nv"></b></div>
 <div class="hb" data-r="tb"></div>
 <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="t"></span><span class="note">n 越大越接近 1/e ≈ 0.3679</span></div></div>`,
 init(root){const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{const n=+$('n').value;$('nv').textContent=n;let s=0;const rows=[];
   for(let k=1;k<=n;k++){const t=(k%2?1:-1)/fact(k);s+=t;rows.push([k,t,s])}
   $('tb').innerHTML=rows.map(([k,t,s2])=>`<div class="r"><span>${k%2?'+':'−'} 1/${k}!</span><div><i style="width:${Math.abs(t)*100}%"></i></div><b>${fmt(s2)}</b></div>`).join('');
   $('f').textContent=`至少一人：${fmt(s)}；沒有人：1 − ${fmt(s)}`;$('t').textContent=fmt(1-s)};
  $('n').addEventListener('input',upd);upd()}},

tips:{title:'考前速記',html:`<h3>考前速記</h3><div class="card"><ul class="tips">
 <li>先問自己：<b>看順序嗎？放回嗎？</b> 看順序用排列，不看用組合；不放回用超幾何，放回用乘法。</li>
 <li>分子分母要用<b>同一種數法</b>：分母用組合，分子也要用組合。</li>
 <li>超幾何檢查：<b>下標加起來 = 抽出數，上標加起來 = 總數</b>。</li>
 <li>「每類至少一個」常常剛好有一類多出來，<b>按哪一類多出來分情況</b>，不要先各選一個再補。</li>
 <li>「至少缺一類」「至少一個」先想<b>補集</b>。</li>
 <li>放回抽樣的「各不相同」要乘上<b>順序數</b>（例如 3!）。</li>
 <li>題目給機率反推數量時，把 C(n,k) 寫開，<b>約分後通常是一次方程</b>。</li>
 <li>順序限制（甲在乙前面）用<b>對稱</b>：除以 2。</li></ul></div>`,init(){}},
};
const ORDER=['count','perm','dup','comb','hyper','replace','derange','tips'];
ILLUS.c02={title:'02 排列組合',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
