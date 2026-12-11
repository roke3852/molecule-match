/* 第 11 章 聯合分配：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:240px}.fig svg{position:absolute;inset:0;width:100%;height:100%}
.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.op{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--rule);background:var(--card);cursor:pointer;font:inherit;color:inherit}.op.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:16px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.6}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
.tb{border-collapse:collapse;margin:8px auto;font-variant-numeric:tabular-nums}.tb td,.tb th{border:1px solid var(--rule);padding:8px 12px;text-align:center;min-width:52px}.tb th{color:var(--mut);font-weight:600}.tb td.on{background:color-mix(in srgb,var(--teal) 35%,transparent);font-weight:700}
`;
const P=[[.40,.12,.08],[.30,.06,.04]]; // X=1,2 ; Y=1,2,3
const dens=(x,y)=>1.2*(x*x+y);
const area=(ok,n=160)=>{let s=0;const h=1/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=(i+.5)*h,y=(j+.5)*h;if(ok(x,y))s+=dens(x,y)*h*h}return s};
const SECS={
table:{title:'聯合機率表：選條件，亮出格子',html:`<h3>聯合機率表</h3><p class="lede">列是 X（1、2），欄是 Y（1、2、3）。選一個條件，符合的格子會亮起來，把它們加起來就是答案。</p>
<div class="card"><div class="ops" data-k="ops"></div><table class="tb" data-k="tb"></table><div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const M=[['F(1, 2)：X ≤ 1 且 Y ≤ 2',(x,y)=>x<=1&&y<=2],['X + Y ≥ 4',(x,y)=>x+y>=4],['X = Y',(x,y)=>x===y],['X < Y',(x,y)=>x<y]];let cur=0;
  const draw=()=>{$('ops').innerHTML=M.map((m,i)=>`<button class="op ${i===cur?'on':''}" data-i="${i}">${m[0]}</button>`).join('');
   const f=M[cur][1];let s=0,ps=[];
   $('tb').innerHTML='<tr><th></th><th>Y = 1</th><th>Y = 2</th><th>Y = 3</th></tr>'+P.map((r,i)=>`<tr><th>X = ${i+1}</th>${r.map((p,j)=>{const on=f(i+1,j+1);if(on){s+=p;ps.push(p.toFixed(2))}return `<td class="${on?'on':''}">${p.toFixed(2)}</td>`}).join('')}</tr>`).join('');
   $('f').textContent=ps.length?ps.join(' + ')+' = '+s.toFixed(2):'沒有符合的格子';$('t').textContent=s.toFixed(2);$('n').textContent='全部六格加起來是 1.00。';
   root.querySelectorAll('.op').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()})};draw()}},
region:{title:'區域機率：把斜線區域塗起來',html:`<h3>區域機率</h3><p class="lede">密度 f(x, y) = 1.2(x² + y)，在 0 到 1 的正方形上。選一個區域，亮的部分就是要做雙重積分的地方。拖動滑桿改界線。</p>
<div class="card"><div class="ops" data-k="ops"></div><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>界線 c</span><input type="range" data-k="c" min="0.1" max="1.9" step=".05" value="0.8"><b data-k="cv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const M=[['X + Y < c',c=>(x,y)=>x+y<c,'積分區域是斜線左下方的三角形，下限都是 0。'],['X + Y > c',c=>(x,y)=>x+y>c,'斜線右上方；取反面（1 減 左下方）比較快。'],['X < c 且 Y < c',c=>(x,y)=>x<c&&y<c,'長方形：兩個上限都是常數，最好積。'],['Y < X（下三角）',c=>(x,y)=>y<x,'y 從 0 到 x，內層對 y 先積。']];let cur=0;
  const draw=()=>{const c=+$('c').value;$('cv').textContent=c.toFixed(2);const ok=M[cur][1](c);
   $('ops').innerHTML=M.map((m,i)=>`<button class="op ${i===cur?'on':''}" data-i="${i}">${m[0]}</button>`).join('');
   const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||240,L=30,B=24,S=Math.min(W-L-12,H-B-10),N=30;let cells='';
   for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=(i+.5)/N,y=(j+.5)/N;cells+=`<rect x="${L+i*S/N}" y="${H-B-(j+1)*S/N}" width="${S/N+.5}" height="${S/N+.5}" fill="var(--teal)" fill-opacity="${ok(x,y)?.45:.06}"/>`}
   sv.innerHTML=cells+`<rect x="${L}" y="${H-B-S}" width="${S}" height="${S}" fill="none" stroke="var(--mut)"/><text x="${L}" y="${H-6}">0</text><text x="${L+S-6}" y="${H-6}">1</text><text x="${L-12}" y="${H-B-S+10}">1</text><text x="${L+S+3}" y="${H-B+2}">x</text><text x="${L+4}" y="${H-B-S-0}">y</text>`;
   const p=area(ok);$('t').textContent=p.toFixed(4);$('f').textContent='機率 = 亮區上的雙重積分 ∬ f(x, y) dy dx';$('n').textContent=M[cur][2];
   root.querySelectorAll('.op').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()})};
  root.querySelector('[data-k="c"]').oninput=draw;draw()}},
rect:{title:'長方形機率：四個角一加一減',html:`<h3>長方形的機率</h3><p class="lede">F(x, y) = 0.4x³y + 0.6xy²（0 到 1）。拖動長方形的邊，看四個角的 F 怎麼加減出面積。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>左 a</span><input type="range" data-k="a" min="0" max=".9" step=".05" value=".2"><b data-k="av"></b></div>
<div class="sl"><span>右 b</span><input type="range" data-k="b" min=".1" max="1" step=".05" value=".7"><b data-k="bv"></b></div>
<div class="sl"><span>下 c</span><input type="range" data-k="c" min="0" max=".9" step=".05" value=".1"><b data-k="cv"></b></div>
<div class="sl"><span>上 d</span><input type="range" data-k="d" min=".1" max="1" step=".05" value=".6"><b data-k="dv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note">F(b,d) − F(a,d) − F(b,c) + F(a,c)</span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);const F=(x,y)=>.4*x**3*y+.6*x*y*y;
  const draw=()=>{let a=+$('a').value,b=+$('b').value,c=+$('c').value,d=+$('d').value;if(b<=a)b=a+.05;if(d<=c)d=c+.05;
   ['a','b','c','d'].forEach(k=>$(k+'v').textContent=(+$(k).value).toFixed(2));
   const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||240,L=30,B=24,S=Math.min(W-L-12,H-B-10);const X=x=>L+x*S,Y=y=>H-B-y*S;
   sv.innerHTML=`<rect x="${L}" y="${Y(1)}" width="${S}" height="${S}" fill="none" stroke="var(--mut)"/><rect x="${X(a)}" y="${Y(d)}" width="${(b-a)*S}" height="${(d-c)*S}" fill="var(--teal)" fill-opacity=".4" stroke="var(--teal)"/><text x="${X(b)+3}" y="${Y(d)-3}">(b, d)</text><text x="${X(a)-4}" y="${Y(c)+12}" text-anchor="end">(a, c)</text><text x="${L}" y="${H-6}">0</text><text x="${L+S-6}" y="${H-6}">1</text>`;
   const v=F(b,d)-F(a,d)-F(b,c)+F(a,c);$('t').textContent=v.toFixed(4);
   $('f').textContent=`${F(b,d).toFixed(3)} − ${F(a,d).toFixed(3)} − ${F(b,c).toFixed(3)} + ${F(a,c).toFixed(3)}`};
  ['a','b','c','d'].forEach(k=>$(k).oninput=draw);draw()}},
indep:{title:'獨立：乘起來會等於聯合嗎',html:`<h3>獨立：邊際相乘 = 聯合？</h3><p class="lede">左邊是例題 11A 的聯合表，右邊是把邊際機率相乘得到的表。每一格都一樣，才叫獨立。拖動滑桿，讓 X = 1 且 Y = 1 的機率變動，看獨立被破壞。</p>
<div class="card"><div class="sl"><span>P(1, 1)</span><input type="range" data-k="p" min=".30" max=".50" step=".01" value=".40"><b data-k="pv"></b></div>
<div class="ops"><span>聯合表</span></div><table class="tb" data-k="t1"></table><div class="ops"><span>邊際相乘</span></div><table class="tb" data-k="t2"></table>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const p=+$('p').value;$('pv').textContent=p.toFixed(2);const a=p,d=.12,e=.08,f=.30,g=.06,h=.04;const s=1-(a+d+e+f+g+h)+0; // 其餘調整到 X=2,Y=1
   const m=[[a,d,e],[Math.max(0,1-a-d-e-g-h),g,h]];const rx=m.map(r=>r.reduce((x,y)=>x+y,0)),cy=[0,1,2].map(j=>m[0][j]+m[1][j]);
   const T=(v,hi)=>v.map(r=>'<tr>'+r.map(x=>`<td>${x.toFixed(3)}</td>`).join('')+'</tr>').join('');
   const prod=rx.map(x=>cy.map(y=>x*y));let ok=true;m.forEach((r,i)=>r.forEach((v,j)=>{if(Math.abs(v-prod[i][j])>.0005)ok=false}));
   $('t1').innerHTML=T(m);$('t2').innerHTML=T(prod);$('t').textContent=ok?'獨立':'不獨立';
   $('f').textContent=`P(X=1) = ${rx[0].toFixed(2)}，P(Y=1) = ${cy[0].toFixed(2)}，相乘 ${prod[0][0].toFixed(3)}，聯合 ${m[0][0].toFixed(3)}`;$('n').textContent='只要有一格對不上，就不獨立。';};
  $('p').oninput=draw;draw()}}
};
const ORDER=['table','region','rect','indep'];
ILLUS.c11={title:'11 聯合分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
