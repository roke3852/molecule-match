/* 第 13 章 邊際分配：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:230px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.6}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
.tb{border-collapse:collapse;margin:8px auto;font-variant-numeric:tabular-nums}.tb td,.tb th{border:1px solid var(--rule);padding:8px 12px;text-align:center;min-width:52px}.tb th{color:var(--mut);font-weight:600}.tb td.m{background:color-mix(in srgb,var(--teal) 30%,transparent);font-weight:700}
`;
const SECS={
marg:{title:'聯合表的邊際：加列、加欄',html:`<h3>邊際 = 把表的邊緣加起來</h3><p class="lede">選一張聯合表。右邊一欄是每列加總（X 的邊際），下面一列是每欄加總（Y 的邊際）。</p>
<div class="card"><div class="ops" data-k="ops"></div><table class="tb" data-k="tb"></table><div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const TS=[['例題 13A',[[.40,.12,.08],[.30,.06,.04]]],['獨立的表',[[.12,.18,.30],[.08,.12,.20]]],['不獨立的表',[[.30,.05,.05],[.05,.05,.50]]]];let cur=0;
  const draw=()=>{$('ops').innerHTML=TS.map((m,i)=>`<button class="op ${i===cur?'on':''}" data-i="${i}">${m[0]}</button>`).join('');
   const m=TS[cur][1],rs=m.map(r=>r.reduce((a,b)=>a+b,0)),cs=[0,1,2].map(j=>m[0][j]+m[1][j]);
   $('tb').innerHTML='<tr><th></th><th>Y=1</th><th>Y=2</th><th>Y=3</th><th>列和</th></tr>'+m.map((r,i)=>`<tr><th>X=${i+1}</th>${r.map(v=>`<td>${v.toFixed(2)}</td>`).join('')}<td class="m">${rs[i].toFixed(2)}</td></tr>`).join('')+`<tr><th>欄和</th>${cs.map(v=>`<td class="m">${v.toFixed(2)}</td>`).join('')}<td>${(rs[0]+rs[1]).toFixed(2)}</td></tr>`;
   let ind=true;m.forEach((r,i)=>r.forEach((v,j)=>{if(Math.abs(v-rs[i]*cs[j])>.0005)ind=false}));
   $('t').textContent=ind?'獨立':'不獨立';$('f').textContent=`P(X=1) = ${rs[0].toFixed(2)}，P(Y=1) = ${cs[0].toFixed(2)}，相乘 ${(rs[0]*cs[0]).toFixed(3)}，聯合 ${m[0][0].toFixed(2)}`;$('n').textContent='每一格都等於「列和 × 欄和」才是獨立。';
   root.querySelectorAll('.op').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()})};draw()}},
slice:{title:'積分範圍：固定 x，看 y 跑多長',html:`<h3>固定一個變數，另一個跑多長</h3><p class="lede">密度 f = 2，區域 0 &lt; x &lt; y &lt; 1。拖動 x，看垂直線在三角形裡的長度，邊際密度就是 密度 × 長度。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div><div class="sl"><span>x</span><input type="range" data-k="x" min=".02" max=".98" step=".02" value=".4"><b data-k="xv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const x=+$('x').value;$('xv').textContent=x.toFixed(2);const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||230,L=28,B=22,S=Math.min(W-L-12,H-B-8);const X=v=>L+v*S,Y=v=>H-B-v*S;
   sv.innerHTML=`<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(1)} ${X(1)},${Y(1)}" fill="var(--teal)" fill-opacity=".15" stroke="var(--teal)"/><line x1="${X(x)}" y1="${Y(x)}" x2="${X(x)}" y2="${Y(1)}" stroke="var(--teal)" stroke-width="4"/><circle cx="${X(x)}" cy="${Y(x)}" r="3.5" fill="var(--teal)"/><text x="${X(x)+6}" y="${(Y(x)+Y(1))/2}">長 ${(1-x).toFixed(2)}</text><text x="${X(x)}" y="${H-6}" text-anchor="middle">${x.toFixed(2)}</text><text x="${L-6}" y="${Y(1)+4}" text-anchor="end">1</text><text x="${L-6}" y="${Y(0)+4}" text-anchor="end">0</text><text x="${X(.55)}" y="${Y(.3)}">y = x</text>`;
   $('t').textContent=(2*(1-x)).toFixed(3);$('f').textContent=`f_X(${x.toFixed(2)}) = 2 × (1 − ${x.toFixed(2)})`;$('n').textContent='x 越大，垂直線越短，所以密度越小；全部積起來是 1。'};
  $('x').oninput=draw;draw()}}
};
const ORDER=['marg','slice'];
ILLUS.c13={title:'13 邊際分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
