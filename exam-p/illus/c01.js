/* 第 1 章 集合：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const fmt=x=>{const v=Math.round(x*1000)/1000;return (Object.is(v,-0)?0:v).toString()};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));

/* 通用文氏圖區塊：ins 內、outs 外 */
function venn(uid,W,H,C,regions,labels){
  const U=[8,8,W-16,H-16];
  let defs=Object.entries(C).map(([k,[x,y,r]])=>`<clipPath id="${uid}c${k}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>`).join('');
  const masks=new Set();
  let body='';
  for(const [key,ins,outs] of regions){
    const mid=uid+'m'+(outs.join('')||'0');
    if(!masks.has(mid)){masks.add(mid);defs+=`<mask id="${mid}"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>${outs.map(k=>`<circle cx="${C[k][0]}" cy="${C[k][1]}" r="${C[k][2]}" fill="#000"/>`).join('')}</mask>`}
    let g=`<rect x="${U[0]}" y="${U[1]}" width="${U[2]}" height="${U[3]}" rx="10" mask="url(#${mid})" class="rg" data-k="${key}"/>`;
    for(const k of ins)g=`<g clip-path="url(#${uid}c${k})">${g}</g>`;
    body+=g;
  }
  const rims=Object.entries(C).map(([k,[x,y,r]])=>`<circle cx="${x}" cy="${y}" r="${r}" class="rim"/>`).join('');
  const names=Object.entries(labels.sets).map(([k,[x,y]])=>`<text x="${x}" y="${y}" class="setn">${k}</text>`).join('');
  const vals=Object.entries(labels.vals).map(([k,[x,y]])=>`<text x="${x}" y="${y}" class="val" data-v="${k}"></text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="venn" role="img"><defs>${defs}</defs><rect x="${U[0]}" y="${U[1]}" width="${U[2]}" height="${U[3]}" rx="10" class="uni"/>${body}${rims}${names}${vals}<text x="${W-18}" y="${H-16}" class="un" text-anchor="end">S</text></svg>`;
}

const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.venn{width:100%;max-width:520px;display:block;margin:0 auto}
.venn .uni{fill:light-dark(#f6f8f8,#0f1a1c);stroke:var(--mut);stroke-width:1.2}
.venn .rg{fill:transparent;transition:fill .2s;cursor:pointer}
.venn .rg.on{fill:var(--teal);fill-opacity:.55}
.venn .rg.pick{fill:var(--amb);fill-opacity:.55}
.venn .rim{fill:none;stroke:var(--ink);stroke-width:1.6;pointer-events:none}
.venn .setn{font:700 18px "Libre Caslon Text",serif;fill:var(--ink);text-anchor:middle;pointer-events:none}
.venn .val{font:600 14px Inter,sans-serif;fill:var(--ink);text-anchor:middle;pointer-events:none;paint-order:stroke;stroke:light-dark(#fff,#0d1416);stroke-width:3px}
.venn .un{font:italic 15px serif;fill:var(--mut)}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.op{min-height:42px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:15px "Libre Caslon Text","Noto Sans TC",serif}
.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:6px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif}
.res .big{font:700 30px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}
.res .note{font-size:14px;color:var(--mut)}
.sl{display:grid;grid-template-columns:7.5em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}
.sl b{text-align:right;font-variant-numeric:tabular-nums}
.sl .rng{grid-column:2/4;font-size:12px;color:var(--mut);margin-top:-8px}
.line{position:relative;height:110px;margin:14px 6px 6px}
.line .ax{position:absolute;left:0;right:0;top:92px;border-top:1.5px solid var(--ink)}
.line .tk{position:absolute;top:96px;font-size:12px;color:var(--mut);transform:translateX(-50%)}
.line .seg{position:absolute;height:26px;border-radius:6px;display:flex;align-items:center;padding-left:8px;font-weight:700;color:#fff;font-family:"Libre Caslon Text",serif}
.line .sa{top:18px;background:var(--teal)}
.line .sb{top:52px;background:var(--amb)}
.line .ov{position:absolute;top:10px;height:72px;border:2px dashed var(--ink);border-radius:6px;pointer-events:none}
.kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:12px}
.kv div{border:1px solid var(--rule);border-radius:12px;padding:10px 12px}
.kv small{display:block;color:var(--mut);font-size:13px}
.kv b{font:700 20px "Libre Caslon Text",serif}
.kv .hit{border-color:var(--teal);background:var(--tint)}
.inp{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0}
.inp label{display:flex;flex-direction:column;font:14px "Libre Caslon Text","Noto Sans TC",serif;gap:4px}
.inp input{min-height:44px;font-size:16px;padding:0 10px;border:1px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink)}
.warn{color:var(--red,#b0564c);font-size:14px;min-height:20px;margin:6px 0}
.why{font-size:15px;background:var(--tint);border-radius:12px;padding:12px 14px;margin-top:10px}
.why code{font:15px "Libre Caslon Text",serif}
.qz .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:12px}
.qz .opts button{min-height:48px;border-radius:12px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:16px "Libre Caslon Text","Noto Sans TC",serif}
.qz .opts button.right{background:var(--teal);color:#fff;border-color:var(--teal)}
.qz .opts button.wrong{background:var(--red,#b0564c);color:#fff;border-color:var(--red,#b0564c)}
.qz .sc{color:var(--mut);font-size:14px;display:flex;justify-content:space-between;margin-top:10px}
.tips{margin:0;padding-left:1.2em}.tips li{margin:6px 0}
.tips b{font-family:"Libre Caslon Text",serif}
.lawsel{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.duo .side{border:1px solid var(--rule);border-radius:12px;padding:8px}
.duo .cap{font:15px "Libre Caslon Text","Noto Sans TC",serif;text-align:center;min-height:2.6em;display:flex;align-items:center;justify-content:center;line-height:1.3}
.duo .cap small{display:block;color:var(--mut);font:12px Inter,"Noto Sans TC",sans-serif}
.duo .venn .setn{font-size:22px}
.eq{font:700 20px "Libre Caslon Text",serif;text-align:center;margin:12px 0 4px}
.stepbar{display:flex;align-items:center;gap:10px;margin-top:10px}
.stepbar .dots{flex:1;display:flex;gap:6px;justify-content:center}
.stepbar .dots i{width:9px;height:9px;border-radius:50%;background:var(--rule)}
.stepbar .dots i.on{background:var(--teal)}
.stepbar button{min-height:44px;padding:0 16px;border-radius:10px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}
.stepbar button.pri{background:var(--teal);color:#fff;border-color:var(--teal)}
.stepbar button:disabled{opacity:.4}
.ok-banner{margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--tint);color:var(--teal);font-weight:600;text-align:center}
.venn .rg.c1{fill:var(--teal);fill-opacity:.5}
.venn .rg.c2{fill:var(--amb);fill-opacity:.6}
.venn .rg.c3{fill:var(--red,#b0564c);fill-opacity:.55}
.venn .rg.c0{fill:transparent}
.terms{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;font:16px "Libre Caslon Text",serif}
.terms span{padding:4px 10px;border-radius:8px;border:1px solid var(--rule);color:var(--mut)}
.terms span.on{color:var(--ink);border-color:var(--ink)}
.terms span.now{background:var(--tint);border-color:var(--teal);color:var(--teal)}
.legend2{display:flex;flex-wrap:wrap;gap:12px;font-size:13px;color:var(--mut);margin-top:6px}
.legend2 b{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.mrow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font:16px "Libre Caslon Text",serif;margin-top:8px}
.mrow .t{padding:3px 8px;border-radius:6px;background:var(--tint)}
.badge{display:inline-block;padding:3px 10px;border-radius:99px;font-size:13px;font-weight:600}
.badge.y{background:var(--teal);color:#fff}.badge.n{border:1px solid var(--rule);color:var(--mut)}
`;

/* 兩集合運算 */
const OPS=[
 {n:'A ∪ B',r:['a','ab','b'],f:'P(A) + P(B) − P(A∩B)',note:'聯集：至少發生一個。'},
 {n:'A ∩ B',r:['ab'],f:'P(A∩B)',note:'交集：兩個同時發生。'},
 {n:'A′',r:['b','o'],f:'1 − P(A)',note:'補集：A 沒發生。'},
 {n:'A ∩ B′',r:['a'],f:'P(A) − P(A∩B)',note:'只有 A，也常寫成 A − B。'},
 {n:'B ∩ A′',r:['b'],f:'P(B) − P(A∩B)',note:'只有 B。'},
 {n:'(A ∪ B)′',r:['o'],f:'1 − P(A∪B)',note:'兩個都沒發生。笛摩根：(A∪B)′ = A′ ∩ B′。'},
 {n:'(A ∩ B)′',r:['a','b','o'],f:'1 − P(A∩B)',note:'不是兩個同時發生。笛摩根：(A∩B)′ = A′ ∪ B′。'},
 {n:'恰好一個',r:['a','b'],f:'P(A) + P(B) − 2P(A∩B)',note:'對稱差 A △ B：交集要扣兩次。'},
];
const R2=[['a',['A'],['B']],['ab',['A','B'],[]],['b',['B'],['A']],['o',[],['A','B']]];

/* 三集合區塊 */
const R3=[['a',['A'],['B','C']],['b',['B'],['A','C']],['c',['C'],['A','B']],['ab',['A','B'],['C']],['ac',['A','C'],['B']],['bc',['B','C'],['A']],['abc',['A','B','C'],[]],['o',[],['A','B','C']]];
const R3F={a:'P(A) − P(A∩B) − P(A∩C) + P(A∩B∩C)',b:'P(B) − P(A∩B) − P(B∩C) + P(A∩B∩C)',c:'P(C) − P(A∩C) − P(B∩C) + P(A∩B∩C)',ab:'P(A∩B) − P(A∩B∩C)',ac:'P(A∩C) − P(A∩B∩C)',bc:'P(B∩C) − P(A∩B∩C)',abc:'P(A∩B∩C)',o:'1 − P(A∪B∪C)'};
const R3N={a:'只有 A',b:'只有 B',c:'只有 C',ab:'A、B 但沒有 C',ac:'A、C 但沒有 B',bc:'B、C 但沒有 A',abc:'三個都有',o:'三個都沒有'};

const SECS={

laws:{title:'集合性質：兩邊塗色一樣就相等',html:`<h3>集合性質：兩邊塗色一樣就相等</h3>
  <p class="lede">選一條定律，按「下一步」。左邊照等號左邊一步步塗，右邊照等號右邊塗，最後兩張圖會一模一樣。</p>
  <div class="card">
    <div class="lawsel" data-r="sel"></div>
    <div class="eq" data-r="eq"></div>
    <div class="duo"><div class="side"><div data-r="L"></div><div class="cap" data-r="lc"></div></div><div class="side"><div data-r="R"></div><div class="cap" data-r="rc"></div></div></div>
    <div class="stepbar"><button data-r="prev">上一步</button><div class="dots" data-r="dots"></div><button class="pri" data-r="next">下一步</button></div>
    <div data-r="done"></div>
    <div class="why" data-r="why"></div>
  </div>`,init(root){
  const $=s=>root.querySelector(`[data-r="${s}"]`);
  const has=(k,X)=>k!=='o'&&k.includes(X.toLowerCase());
  const A=k=>has(k,'A'),B=k=>has(k,'B'),C=k=>has(k,'C');
  const U=(f,g)=>k=>f(k)||g(k),I=(f,g)=>k=>f(k)&&g(k),N=f=>k=>!f(k);
  const LAWS=[
    {n:'結合律 ∪',eq:'(A ∪ B) ∪ C = A ∪ (B ∪ C)',three:1,L:[['A ∪ B',U(A,B)],['(A ∪ B) ∪ C',U(U(A,B),C)]],R:[['B ∪ C',U(B,C)],['A ∪ (B ∪ C)',U(A,U(B,C))]],why:'聯集的順序不影響結果，所以三個以上的聯集可以直接寫 A ∪ B ∪ C，不用加括號。交集也一樣。'},
    {n:'結合律 ∩',eq:'(A ∩ B) ∩ C = A ∩ (B ∩ C)',three:1,L:[['A ∩ B',I(A,B)],['(A ∩ B) ∩ C',I(I(A,B),C)]],R:[['B ∩ C',I(B,C)],['A ∩ (B ∩ C)',I(A,I(B,C))]],why:'先交哪兩個都可以，最後都只剩三個圓共同的正中間。'},
    {n:'分配律 ∪ 對 ∩',eq:'A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)',three:1,L:[['B ∩ C',I(B,C)],['A ∪ (B ∩ C)',U(A,I(B,C))]],R:[['A ∪ B',U(A,B)],['A ∪ C',U(A,C)],['(A ∪ B) ∩ (A ∪ C)',I(U(A,B),U(A,C))]],why:'右邊兩塊的共同部分是「整個 A」加上「B、C 重疊的地方」，正好是左邊。跟代數的 a(b+c)=ab+ac 很像，只是 ∪ 和 ∩ 兩個方向都能分配。'},
    {n:'分配律 ∩ 對 ∪',eq:'A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)',three:1,L:[['B ∪ C',U(B,C)],['A ∩ (B ∪ C)',I(A,U(B,C))]],R:[['A ∩ B',I(A,B)],['A ∩ C',I(A,C)],['(A ∩ B) ∪ (A ∩ C)',U(I(A,B),I(A,C))]],why:'「A 裡面，同時有 B 或 C」= 「A 和 B 的重疊」加上「A 和 C 的重疊」。解題時常用來把一個事件拆成幾塊。'},
    {n:'笛摩根 ∪',eq:'(A ∪ B)′ = A′ ∩ B′',three:0,L:[['A ∪ B',U(A,B)],['(A ∪ B)′',N(U(A,B))]],R:[['A′',N(A)],['B′',N(B)],['A′ ∩ B′',I(N(A),N(B))]],why:'「不是（A 或 B）」=「不是 A，而且不是 B」。補集會把 ∪ 換成 ∩。題目的「都沒有」通常就是用這條轉成 1 − P(A∪B)。'},
    {n:'笛摩根 ∩',eq:'(A ∩ B)′ = A′ ∪ B′',three:0,L:[['A ∩ B',I(A,B)],['(A ∩ B)′',N(I(A,B))]],R:[['A′',N(A)],['B′',N(B)],['A′ ∪ B′',U(N(A),N(B))]],why:'「不是兩個都有」=「至少少一個」。補集會把 ∩ 換成 ∪。'},
  ];
  let li=0,step=0;
  const G3={A:[145,120,72],B:[215,120,72],C:[180,182,72]},G2={A:[140,110,78],B:[220,110,78]};
  $('sel').innerHTML=LAWS.map((l,i)=>`<button class="op" data-i="${i}">${l.n}</button>`).join('');
  const draw=()=>{
    const l=LAWS[li],max=Math.max(l.L.length,l.R.length);
    if(!$('L').dataset.law||$('L').dataset.law!=li){
      for(const side of['L','R']){
        $(side).dataset.law=li;
        $(side).innerHTML=l.three?venn('lw'+side+li,360,300,G3,R3,{sets:{A:[95,58],B:[265,58],C:[180,280]},vals:{}}):venn('lw'+side+li,360,220,G2,R2,{sets:{A:[95,52],B:[265,52]},vals:{}});
      }
    }
    $('eq').textContent=l.eq;
    root.querySelectorAll('.lawsel .op').forEach((b,i)=>b.classList.toggle('on',i===li));
    for(const [side,cap] of [['L','lc'],['R','rc']]){
      const seq=l[side],i=Math.min(step,seq.length)-1;
      const f=i>=0?seq[i][1]:null;
      $(side).querySelectorAll('.rg').forEach(r=>r.classList.toggle('on',!!f&&f(r.dataset.k)));
      $(cap).innerHTML=i>=0?`<span>${seq[i][0]}<small>${i===seq.length-1?'完成':'第 '+(i+1)+' 步'}</small></span>`:'<span><small>按下一步開始</small></span>';
    }
    $('dots').innerHTML=Array.from({length:max},(_,i)=>`<i class="${i<step?'on':''}"></i>`).join('');
    $('prev').disabled=step===0;$('next').disabled=step>=max;
    $('done').innerHTML=step>=max?'<div class="ok-banner">兩邊塗色完全一樣，所以等式成立</div>':'';
    $('why').textContent=l.why;
  };
  $('sel').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){li=+b.dataset.i;step=0;draw()}});
  $('prev').addEventListener('click',()=>{if(step>0){step--;draw()}});
  $('next').addEventListener('click',()=>{step++;draw()});
  draw();
}},

excl:{title:'互斥：沒有重疊才能直接相加',html:`<h3>互斥：沒有重疊才能直接相加</h3>
  <p class="lede">把交集拉到 0，兩個圓就分開了。這時 P(A∪B) 才等於 P(A) + P(B)。</p>
  <div class="card">
    <svg viewBox="0 0 360 200" class="venn" data-r="sv"><rect x="8" y="8" width="344" height="184" rx="10" class="uni"/><circle data-r="ca" cy="100" r="66" style="fill:var(--teal);fill-opacity:.35;stroke:var(--ink);stroke-width:1.6"/><circle data-r="cb" cy="100" r="66" style="fill:var(--amb);fill-opacity:.35;stroke:var(--ink);stroke-width:1.6"/><text data-r="ta" y="40" class="setn">A</text><text data-r="tb" y="40" class="setn">B</text></svg>
    <div class="sl"><span>P(A)</span><input type="range" data-r="a" min="0.05" max="0.6" step="0.01" value="0.3"><b data-r="av"></b></div>
    <div class="sl"><span>P(B)</span><input type="range" data-r="b" min="0.05" max="0.6" step="0.01" value="0.4"><b data-r="bv"></b></div>
    <div class="sl"><span>P(A∩B)</span><input type="range" data-r="x" min="0" max="0.3" step="0.01" value="0.12"><b data-r="xv"></b></div>
    <div class="res"><span class="f" data-r="f"></span><span class="big" data-r="u"></span><span class="note" data-r="n"></span></div>
    <div class="kv"><div><small>互斥？ P(A∩B) = 0</small><b data-r="me"></b></div><div><small>獨立？ P(A∩B) = P(A)P(B) = <span data-r="pp"></span></small><b data-r="ind"></b></div></div>
    <div class="why">互斥是「不可能同時發生」，獨立是「一個發生不影響另一個的機率」。兩個機率都大於 0 的事件如果互斥，就一定不獨立：知道 A 發生，B 就不可能發生了。</div>
  </div>`,init(root){
  const $=s=>root.querySelector(`[data-r="${s}"]`);
  const upd=()=>{
    const a=+$('a').value,b=+$('b').value;const xs=$('x');xs.max=Math.min(a,b).toFixed(2);if(+xs.value>+xs.max)xs.value=xs.max;const x=+xs.value;
    const frac=x/Math.min(a,b);const d=132-frac*118;
    $('ca').setAttribute('cx',180-d/2-0);$('cb').setAttribute('cx',180+d/2);
    $('ta').setAttribute('x',180-d/2-30);$('tb').setAttribute('x',180+d/2+30);
    $('av').textContent=fmt(a);$('bv').textContent=fmt(b);$('xv').textContent=fmt(x);
    const me=x===0;
    $('f').textContent=me?`P(A∪B) = P(A) + P(B) = ${fmt(a)} + ${fmt(b)}`:`P(A∪B) = P(A) + P(B) − P(A∩B) = ${fmt(a)} + ${fmt(b)} − ${fmt(x)}`;
    $('u').textContent=fmt(a+b-x);
    $('n').textContent=me?'互斥：沒有重疊，直接相加。':'有重疊：重疊的部分被加了兩次，要扣一次。';
    $('me').innerHTML=me?'<span class="badge y">是</span>':'<span class="badge n">不是</span>';
    $('pp').textContent=fmt(a*b);
    $('ind').innerHTML=Math.abs(x-a*b)<0.005?'<span class="badge y">是</span>':'<span class="badge n">不是</span>';
  };
  ['a','b','x'].forEach(k=>$(k).addEventListener('input',upd));upd();
}},

incl:{title:'排容原理：每一塊被算了幾次',html:`<h3>排容原理：每一塊被算了幾次</h3>
  <p class="lede">一項一項把公式加進來，圖上的數字是每一塊目前被算了幾次。目標是每塊剛好算 1 次。</p>
  <div class="card">
    <div class="lawsel"><button class="op on" data-n="3">三個集合</button><button class="op" data-n="2">兩個集合</button></div>
    <div data-r="pic"></div>
    <div class="terms" data-r="terms"></div>
    <div class="legend2"><span><b style="background:var(--rule)"></b>0 次</span><span><b style="background:var(--teal);opacity:.6"></b>1 次</span><span><b style="background:var(--amb)"></b>2 次</span><span><b style="background:var(--red,#b0564c);opacity:.7"></b>3 次</span></div>
    <div class="stepbar"><button data-r="prev">上一步</button><div class="dots" data-r="dots"></div><button class="pri" data-r="next">加下一組</button></div>
    <div class="why" data-r="why"></div>
  </div>
  <h3>n 個集合也一樣</h3>
  <p class="lede">一般式是「加單個、減兩兩、加三三、減四四…」正負交替。拉動 m，看一個剛好落在 m 個集合裡的點，最後是不是也只算 1 次。</p>
  <div class="card">
    <div class="sl"><span>落在 m 個集合</span><input type="range" data-r="m" min="1" max="6" step="1" value="4"><b data-r="mv"></b></div>
    <div class="mrow" data-r="mrow"></div>
    <div class="why">原因是二項式定理：C(m,1) − C(m,2) + C(m,3) − … = 1 − (1 − 1)<sup>m</sup> = 1。考試幾乎只會用到 3 個集合。</div>
  </div>`,init(root){
  const $=s=>root.querySelector(`[data-r="${s}"]`);
  let n=3,step=0;
  const STEPS={3:[['+P(A) + P(B) + P(C)',1,1],['−P(A∩B) − P(A∩C) − P(B∩C)',2,-1],['+P(A∩B∩C)',3,1]],2:[['+P(A) + P(B)',1,1],['−P(A∩B)',2,-1]]};
  const WHY={3:['還沒加任何項，每塊都是 0 次。','加完三個單集合：兩兩重疊的地方被算 2 次，正中間被算 3 次，太多了。','扣掉三個兩兩交集：兩兩重疊的地方變成 1 次，但正中間被扣了 3 次，變成 0 次。','把三個都有的正中間加回來：每塊都剛好 1 次，這就是 P(A∪B∪C)。'],
           2:['還沒加任何項。','加完 P(A) + P(B)：重疊的地方被算了 2 次。','扣掉一次 P(A∩B)：每塊剛好 1 次，這就是 P(A∪B)。']};
  const cnt=(k,st)=>{if(k==='o')return 0;const m=k.length;let c=0;for(let i=0;i<st;i++){const [,size,sign]=STEPS[n][i];c+=sign*binom(m,size)}return c};
  const binom=(m,r)=>{if(r>m)return 0;let v=1;for(let i=0;i<r;i++)v=v*(m-i)/(i+1);return v};
  const build=()=>{$('pic').innerHTML=n===3?venn('ic3',360,300,{A:[145,120,72],B:[215,120,72],C:[180,182,72]},R3,{sets:{A:[95,58],B:[265,58],C:[180,280]},vals:{a:[112,104],b:[248,104],c:[180,226],ab:[180,90],ac:[140,168],bc:[220,168],abc:[180,145]}}):venn('ic2',360,220,{A:[140,110,78],B:[220,110,78]},R2,{sets:{A:[95,52],B:[265,52]},vals:{a:[105,115],ab:[180,115],b:[255,115]}})};
  const draw=()=>{
    const S=STEPS[n];
    $('pic').querySelectorAll('.rg').forEach(r=>{const c=cnt(r.dataset.k,step);r.setAttribute('class','rg c'+Math.max(0,Math.min(3,c)))});
    $('pic').querySelectorAll('[data-v]').forEach(t=>t.textContent=cnt(t.dataset.v,step)+' 次');
    $('terms').innerHTML=S.map((t,i)=>`<span class="${i<step?'on':''} ${i===step-1?'now':''}">${t[0]}</span>`).join('');
    $('dots').innerHTML=S.map((_,i)=>`<i class="${i<step?'on':''}"></i>`).join('');
    $('prev').disabled=step===0;$('next').disabled=step>=S.length;
    $('why').textContent=WHY[n][step];
  };
  root.querySelector('.lawsel').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;n=+b.dataset.n;step=0;root.querySelectorAll('.lawsel .op').forEach(x=>x.classList.toggle('on',x===b));build();draw()});
  $('prev').addEventListener('click',()=>{if(step>0){step--;draw()}});
  $('next').addEventListener('click',()=>{step++;draw()});
  build();draw();
  const mupd=()=>{const m=+$('m').value;$('mv').textContent=m;let tot=0;const parts=[];
    for(let j=1;j<=m;j++){const v=binom(m,j);const sg=j%2?1:-1;tot+=sg*v;parts.push(`<span class="t">${j===1?'':sg>0?'+ ':'− '}C(${m},${j}) = ${v}</span>`)}
    $('mrow').innerHTML=parts.join('')+`<span>→ 合計 <b>${tot}</b> 次</span>`};
  $('m').addEventListener('input',mupd);mupd();
}},
ops:{title:'集合運算：點一下就塗色',html:`<h3>集合運算：點一下就塗色</h3>
  <p class="lede">拉動下方三個機率，選一種運算，看它在文氏圖上是哪一塊、怎麼算。</p>
  <div class="card">
    ${venn('v2',360,220,{A:[140,110,78],B:[220,110,78]},R2,{sets:{A:[95,52],B:[265,52]},vals:{a:[105,115],ab:[180,115],b:[255,115],o:[40,200]}})}
    <div class="ops" id="ops">${OPS.map((o,i)=>`<button class="op" data-i="${i}">${o.n}</button>`).join('')}</div>
    <div class="sl"><span>P(A)</span><input type="range" id="pa" min="0" max="1" step="0.01" value="0.5"><b id="pav"></b></div>
    <div class="sl"><span>P(B)</span><input type="range" id="pb" min="0" max="1" step="0.01" value="0.4"><b id="pbv"></b></div>
    <div class="sl"><span>P(A∩B)</span><input type="range" id="pab" min="0" max="0.4" step="0.01" value="0.15"><b id="pabv"></b><span class="rng" id="pabr"></span></div>
    <div class="res"><span class="f" id="rf"></span><span class="big" id="rv"></span><span class="note" id="rn"></span></div>
  </div>`,init(root){const $=s=>root.querySelector(s);const sv=root.querySelector('svg.venn');
/* ---- 兩集合 ---- */
  let opI=0;
  const set2=()=>{
    const a=+$('#pa').value,b=+$('#pb').value;
    const lo=Math.max(0,a+b-1),hi=Math.min(a,b);
    const ab=$('#pab');ab.min=lo;ab.max=hi;ab.value=clamp(+ab.value,lo,hi);
    const x=+ab.value;
    const reg={a:a-x,ab:x,b:b-x,o:1-a-b+x};
    $('#pav').textContent=fmt(a);$('#pbv').textContent=fmt(b);$('#pabv').textContent=fmt(x);
    $('#pabr').textContent=`可調範圍 ${fmt(lo)} ～ ${fmt(hi)}`;
    sv.querySelectorAll('[data-v]').forEach(t=>t.textContent=fmt(reg[t.dataset.v]));
    const op=OPS[opI];
    sv.querySelectorAll('.rg').forEach(r=>r.classList.toggle('on',op.r.includes(r.dataset.k)));
    root.querySelectorAll('#ops .op').forEach((b,i)=>b.classList.toggle('on',i===opI));
    const val=op.r.reduce((s,k)=>s+reg[k],0);
    $('#rf').textContent=`P(${op.n==='恰好一個'?'恰好一個':op.n}) = ${op.f}`;$('#rv').textContent=fmt(val);$('#rn').textContent=op.note;
  };
  $('#ops').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){opI=+b.dataset.i;set2()}});
  ['#pa','#pb','#pab'].forEach(s=>$(s).addEventListener('input',set2));
  sv.addEventListener('click',e=>{const r=e.target.closest('.rg');if(!r)return;const j=OPS.findIndex(o=>o.r.length===1&&o.r[0]===r.dataset.k);if(j>=0){opI=j;set2()}});
  set2();

  
}},
bounds:{title:'交集最大、最小可以多少？',html:`<h3>交集最大、最小可以多少？</h3>
  <p class="lede">把樣本空間想成 0 到 1 的一條線。A 固定在左邊，拖動 B 的位置，看重疊（交集）怎麼變。</p>
  <div class="card">
    <div class="line" id="ln"><div class="seg sa" id="sa">A</div><div class="seg sb" id="sb">B</div><div class="ov" id="ov"></div><div class="ax"></div>${[0,.25,.5,.75,1].map(t=>`<span class="tk" style="left:${t*100}%">${t}</span>`).join('')}</div>
    <div class="sl"><span>P(A)</span><input type="range" id="la" min="0" max="1" step="0.01" value="0.7"><b id="lav"></b></div>
    <div class="sl"><span>P(B)</span><input type="range" id="lb" min="0" max="1" step="0.01" value="0.6"><b id="lbv"></b></div>
    <div class="sl"><span>B 的位置</span><input type="range" id="lp" min="0" max="1" step="0.01" value="0.4"><b id="lpv"></b></div>
    <div class="kv"><div id="k1"><small>目前交集</small><b id="lcur"></b></div><div id="k2"><small>交集最小 max(0, a+b−1)</small><b id="lmin"></b></div><div id="k3"><small>交集最大 min(a, b)</small><b id="lmax"></b></div><div><small>聯集範圍</small><b id="lun"></b></div></div>
    <div class="why" id="lwhy"></div>
  </div>`,init(root){const $=s=>root.querySelector(s);const sv=root.querySelector('svg.venn');
/* ---- 數線上下界 ---- */
  const setL=()=>{
    const a=+$('#la').value,b=+$('#lb').value;const p=$('#lp');p.max=Math.max(0,1-b).toFixed(2);if(+p.value>+p.max)p.value=p.max;
    const pos=+p.value;const cur=Math.max(0,Math.min(a,pos+b)-Math.max(0,pos));
    const lo=Math.max(0,a+b-1),hi=Math.min(a,b);
    $('#lav').textContent=fmt(a);$('#lbv').textContent=fmt(b);$('#lpv').textContent=fmt(pos);
    Object.assign($('#sa').style,{left:'0%',width:a*100+'%'});Object.assign($('#sb').style,{left:pos*100+'%',width:b*100+'%'});
    const ol=Math.max(0,pos),or=Math.min(a,pos+b);const ov=$('#ov');ov.style.display=or>ol?'block':'none';ov.style.left=ol*100+'%';ov.style.width=(or-ol)*100+'%';
    $('#lcur').textContent=fmt(cur);$('#lmin').textContent=fmt(lo);$('#lmax').textContent=fmt(hi);$('#lun').textContent=`${fmt(Math.max(a,b))} ～ ${fmt(Math.min(1,a+b))}`;
    $('#k2').classList.toggle('hit',Math.abs(cur-lo)<1e-9);$('#k3').classList.toggle('hit',Math.abs(cur-hi)<1e-9);
    $('#lwhy').innerHTML=a+b>1
      ?`a + b = ${fmt(a+b)} 超過 1，兩段塞不進長度 1 的線，<b>至少要重疊 ${fmt(a+b-1)}</b>。把 B 推到最右邊就是最小交集。`
      :`a + b = ${fmt(a+b)} 不超過 1，兩段可以完全分開，所以最小交集是 0。把 B 推到 A 裡面（或 A 在 B 裡面）就是最大交集 ${fmt(hi)}。`;
  };
  ['#la','#lb','#lp'].forEach(s=>$(s).addEventListener('input',setL));setL();

  
}},
three:{title:'三個集合：由內往外填',html:`<h3>三個集合：由內往外填</h3>
  <p class="lede">輸入題目給的機率，圖會從正中間開始往外算出每一塊。點圖上任一塊看它的算法。數字是示範用，可以換成題目的數字。</p>
  <div class="card">
    <div class="inp" id="in3">${[['A','P(A)',.5],['B','P(B)',.4],['C','P(C)',.35],['AB','P(A∩B)',.2],['AC','P(A∩C)',.15],['BC','P(B∩C)',.1],['ABC','P(A∩B∩C)',.05]].map(([k,l,v])=>`<label>${l}<input type="number" step="0.01" min="0" max="1" inputmode="decimal" data-k="${k}" value="${v}"></label>`).join('')}</div>
    ${venn('v3',360,300,{A:[145,120,72],B:[215,120,72],C:[180,182,72]},R3,{sets:{A:[95,58],B:[265,58],C:[180,280]},vals:{a:[112,104],b:[248,104],c:[180,226],ab:[180,90],ac:[140,168],bc:[220,168],abc:[180,145],o:[40,286]}})}
    <div class="warn" id="w3"></div>
    <div class="res"><span class="f" id="r3f">點圖上任一塊</span><span class="big" id="r3v"></span><span class="note" id="r3n"></span></div>
    <div class="kv"><div><small>P(A∪B∪C)</small><b id="u3"></b></div><div><small>恰好一個</small><b id="e1"></b></div><div><small>恰好兩個</small><b id="e2"></b></div><div><small>至少兩個</small><b id="e3"></b></div></div>
  </div>`,init(root){const $=s=>root.querySelector(s);const sv=root.querySelector('svg.venn');
/* ---- 三集合 ---- */
  let pick='abc';
  const svg3=sv;
  const set3=()=>{
    const v={};root.querySelectorAll('#in3 input').forEach(i=>v[i.dataset.k]=parseFloat(i.value)||0);
    const r={abc:v.ABC,ab:v.AB-v.ABC,ac:v.AC-v.ABC,bc:v.BC-v.ABC};
    r.a=v.A-v.AB-v.AC+v.ABC;r.b=v.B-v.AB-v.BC+v.ABC;r.c=v.C-v.AC-v.BC+v.ABC;
    const U=r.a+r.b+r.c+r.ab+r.ac+r.bc+r.abc;r.o=1-U;
    svg3.querySelectorAll('[data-v]').forEach(t=>{t.textContent=fmt(r[t.dataset.v]);t.style.fill=r[t.dataset.v]<-1e-9?'var(--red,#b0564c)':''});
    const bad=Object.entries(r).filter(([k,x])=>x<-1e-9).map(([k])=>R3N[k]);
    $('#w3').textContent=bad.length?`這組數字不可能成立：${bad.join('、')} 算出來是負的。`:'';
    svg3.querySelectorAll('.rg').forEach(g=>g.classList.toggle('pick',g.dataset.k===pick));
    $('#r3f').textContent=`${R3N[pick]} = ${R3F[pick]}`;$('#r3v').textContent=fmt(r[pick]);$('#r3n').textContent=pick==='o'?'先算聯集，再用 1 減。':'點其他區塊比較看看。';
    $('#u3').textContent=fmt(U);$('#e1').textContent=fmt(r.a+r.b+r.c);$('#e2').textContent=fmt(r.ab+r.ac+r.bc);$('#e3').textContent=fmt(r.ab+r.ac+r.bc+r.abc);
  };
  $('#in3').addEventListener('input',set3);
  svg3.addEventListener('click',e=>{const g=e.target.closest('.rg');if(g){pick=g.dataset.k;set3()}});
  set3();

  
}},
tips:{title:'考前速記',html:`<h3>考前速記</h3>
  <div class="card"><ul class="tips">
    <li><b>P(A∪B) = P(A) + P(B) − P(A∩B)</b>：交集被算了兩次，所以扣一次。</li>
    <li>三個集合：<b>加單個、減兩兩、加三個</b>。</li>
    <li>「至少一個」常用 <b>1 − 全都沒有</b>；全都沒有 = (A∪B)′ = A′∩B′。</li>
    <li>「只有 A」= <b>P(A) − P(A∩B)</b>，不是 P(A) − P(B)。</li>
    <li>互斥（mutually exclusive）是 <b>P(A∩B) = 0</b>，跟獨立不是同一件事。</li>
    <li>題目問「一定成立」的不等式：交集落在 <b>[max(0, a+b−1), min(a, b)]</b>。</li>
    <li>三集合題：先填正中間，再填兩兩交集扣掉中間，最後填只屬於一個的區塊。</li>
  </ul></div>`,init(root){const $=s=>root.querySelector(s);const sv=root.querySelector('svg.venn');

}},
quiz:{title:'小測驗：塗色的是哪一個？',html:`<h3>小測驗：塗色的是哪一個？</h3>
  <div class="card qz">
    ${venn('vq',360,220,{A:[140,110,78],B:[220,110,78]},R2,{sets:{A:[95,52],B:[265,52]},vals:{}})}
    <div class="opts" id="qo"></div>
    <div class="sc"><span id="qmsg">選一個答案</span><span id="qsc"></span></div>
  </div>`,init(root){const $=s=>root.querySelector(s);const sv=root.querySelector('svg.venn');
/* ---- 小測驗 ---- */
  const svgq=sv;
  const QS=OPS.concat([{n:'A′ ∩ B′',r:['o']},{n:'A′ ∪ B′',r:['a','b','o']},{n:'B′',r:['a','o']},{n:'A',r:['a','ab']},{n:'B',r:['ab','b']}]);
  let score=0,tries=0,cur=null,done=false;
  const same=(x,y)=>x.length===y.length&&x.every(k=>y.includes(k));
  const newQ=()=>{
    cur=QS[Math.floor(Math.random()*QS.length)];done=false;
    svgq.querySelectorAll('.rg').forEach(r=>r.classList.toggle('on',cur.r.includes(r.dataset.k)));
    const wrong=QS.filter(q=>!same(q.r,cur.r)).sort(()=>Math.random()-.5);
    const seen=new Set();const opts=[cur];for(const q of wrong){const key=q.r.slice().sort().join();if(seen.has(key))continue;seen.add(key);opts.push(q);if(opts.length===4)break}
    opts.sort(()=>Math.random()-.5);
    $('#qo').innerHTML=opts.map(o=>`<button data-r="${o.r.join(',')}">${o.n}</button>`).join('');
    $('#qmsg').textContent='選一個答案';
  };
  $('#qo').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(done){newQ();return}
    done=true;tries++;const ok=same(b.dataset.r.split(','),cur.r);if(ok)score++;
    $('#qo').querySelectorAll('button').forEach(x=>{if(same(x.dataset.r.split(','),cur.r))x.classList.add('right');else if(x===b)x.classList.add('wrong')});
    $('#qmsg').textContent=(ok?'答對了。':'再想想：塗色的是 '+cur.n+'。')+' 點任一選項換下一題';
    $('#qsc').textContent=`${score} / ${tries}`;
  });
  newQ();

}},
};
ILLUS.c01={title:'01 集合',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
render(root,only){
  const ORDER=['ops','laws','excl','bounds','three','incl','tips','quiz'];
  const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER.filter(k=>SECS[k]);
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`));
}};
})();
