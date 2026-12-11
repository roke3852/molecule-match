/* 第 20 章 負二項與幾何：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:210px;margin-bottom:6px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6.5em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:15px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.7}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
`;
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const draw2=(sv,a,b,lab)=>{const W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,n=a.length,bw=(W-2*m)/n,mx=Math.max(...a,...(b||[]),1e-9);
 let o=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/>`;
 for(let i=0;i<n;i++){const x=m+i*bw,h1=a[i]/mx*(H-50);
  if(b){const h2=b[i]/mx*(H-50);o+=`<rect x="${x+1}" y="${H-24-h1}" width="${bw/2-1}" height="${h1}" fill="var(--teal)" fill-opacity=".35"/><rect x="${x+bw/2}" y="${H-24-h2}" width="${bw/2-1}" height="${h2}" fill="var(--teal)"/>`}
  else o+=`<rect x="${x+1}" y="${H-24-h1}" width="${Math.max(1,bw-2)}" height="${h1}" fill="var(--teal)"/>`;
  if(n<=20||i%3==0)o+=`<text x="${x+bw/2}" y="${H-10}" text-anchor="middle">${i}</text>`}
 sv.innerHTML=o};
const SECS={
nb:{title:'負二項：拖 k 和 p',html:`<h3>等第 k 次成功</h3><p class="lede">橫軸是「第 k 次成功之前的失敗次數」，柱高是機率。k 越大，山峰越往右、越寬；p 越大，越靠近 0。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>k</span><input type="range" data-k="k" min="1" max="6" step="1" value="3"><b data-k="kv"></b></div>
<div class="sl"><span>p</span><input type="range" data-k="p" min="0.1" max="0.9" step=".05" value=".4"><b data-k="pv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const k=+$('k').value,p=+$('p').value;$('kv').textContent=k;$('pv').textContent=p.toFixed(2);
   const mean=k*(1-p)/p,N=Math.min(30,Math.max(8,Math.ceil(mean*2.5+6)));const v=[];for(let n=0;n<=N;n++)v.push(C(n+k-1,n)*Math.pow(p,k)*Math.pow(1-p,n));
   draw2($('sv'),v);
   $('t').textContent=mean.toFixed(2);
   $('f').textContent=`失敗次數：平均 k(1−p)/p = ${mean.toFixed(2)}；變異數 ${(k*(1-p)/(p*p)).toFixed(2)}`;
   $('n2').textContent=`總試驗次數的平均 = ${(mean+k).toFixed(2)}（多加 k，變異數不變）。`};
  $('k').oninput=draw;$('p').oninput=draw;draw()}},
gm:{title:'幾何：無記憶性',html:`<h3>無記憶性</h3><p class="lede">淺色是原本的幾何分配。亮色是「已知至少 m 次後，再多出的次數」：兩個一模一樣，所以已經等過的不影響以後。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>p</span><input type="range" data-k="p" min="0.1" max="0.7" step=".05" value=".25"><b data-k="pv"></b></div>
<div class="sl"><span>已等 m</span><input type="range" data-k="m" min="0" max="8" step="1" value="3"><b data-k="mv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const p=+$('p').value,m=+$('m').value;$('pv').textContent=p.toFixed(2);$('mv').textContent=m;
   const N=16,a=[],b=[];const tail=Math.pow(1-p,m);for(let n=0;n<N;n++){a.push(p*Math.pow(1-p,n));b.push(p*Math.pow(1-p,n+m)/tail)}
   draw2($('sv'),a,b);const mean=(1-p)/p;
   $('t').textContent=(m+mean).toFixed(2);
   $('f').textContent=`平均 (1−p)/p = ${mean.toFixed(2)}；P(N ≥ ${m}) = ${tail.toFixed(4)}`;
   $('n2').textContent=`已知至少 ${m} 次：期望 = ${m} + ${mean.toFixed(2)}。`};
  $('p').oninput=draw;$('m').oninput=draw;draw()}}
};
const ORDER=['nb','gm'];
ILLUS.c20={title:'20 負二項與幾何',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
