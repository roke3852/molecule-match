/* 第 19 章 二項分配：互動圖解（原創內容） */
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
const bars=(sv,vals,hl,labs)=>{const W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,bw=(W-2*m)/vals.length,mx=Math.max(...vals,1e-9);let o=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/>`;
 vals.forEach((v,i)=>{const h=(v/mx)*(H-50),x=m+i*bw;o+=`<rect x="${x+1}" y="${H-24-h}" width="${Math.max(1,bw-2)}" height="${h}" fill="var(--teal)" fill-opacity="${hl.includes(i)?1:.4}"/>`;if(vals.length<=21||i%2==0)o+=`<text x="${x+bw/2}" y="${H-10}" text-anchor="middle">${labs?labs[i]:i}</text>`});sv.innerHTML=o};
const SECS={
bn:{title:'二項分配：拖 n 和 p',html:`<h3>二項分配長什麼樣</h3><p class="lede">柱子是剛好 k 次成功的機率。拖動 n 和 p：p 靠近 0.5 時對稱；n 越大越像鐘形。亮的柱子是眾數。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>n</span><input type="range" data-k="n" min="1" max="40" step="1" value="10"><b data-k="nv"></b></div>
<div class="sl"><span>p</span><input type="range" data-k="p" min="0.05" max="0.95" step=".05" value=".3"><b data-k="pv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const n=+$('n').value,p=+$('p').value;$('nv').textContent=n;$('pv').textContent=p.toFixed(2);
   const v=[];for(let k=0;k<=n;k++)v.push(C(n,k)*Math.pow(p,k)*Math.pow(1-p,n-k));
   const mode=v.indexOf(Math.max(...v));bars($('sv'),v,[mode]);
   $('t').textContent=(n*p).toFixed(2);
   $('f').textContent=`平均 np = ${(n*p).toFixed(2)}；變異數 np(1−p) = ${(n*p*(1-p)).toFixed(2)}；眾數 ${mode}`;
   $('n2').textContent=`n = 10、p = 0.3：P(剛好 3 次) = ${(C(10,3)*0.3**3*0.7**7).toFixed(4)}。`};
  $('n').oninput=draw;$('p').oninput=draw;draw()}},
hg:{title:'放回 vs 不放回：變異數差在哪',html:`<h3>放回與不放回</h3><p class="lede">兩種抽法平均一樣，但不放回的分配比較「集中」。淺色是放回（二項），亮色是不放回（超幾何）。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>總數 N</span><input type="range" data-k="N" min="10" max="60" step="2" value="20"><b data-k="Nv"></b></div>
<div class="sl"><span>目標 D</span><input type="range" data-k="D" min="2" max="30" step="1" value="8"><b data-k="Dv"></b></div>
<div class="sl"><span>抽取 n</span><input type="range" data-k="n" min="2" max="10" step="1" value="5"><b data-k="nv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{let N=+$('N').value,D=Math.min(+$('D').value,N-1),n=Math.min(+$('n').value,N);$('Nv').textContent=N;$('Dv').textContent=D;$('nv').textContent=n;
   const p=D/N,bn=[],hy=[];for(let k=0;k<=n;k++){bn.push(C(n,k)*p**k*(1-p)**(n-k));hy.push(C(D,k)*C(N-D,n-k)/C(N,n))}
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,bw=(W-2*m)/(n+1),mx=Math.max(...bn,...hy);let o=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/>`;
   for(let k=0;k<=n;k++){const x=m+k*bw,h1=bn[k]/mx*(H-50),h2=hy[k]/mx*(H-50);o+=`<rect x="${x+1}" y="${H-24-h1}" width="${bw/2-1}" height="${h1}" fill="var(--teal)" fill-opacity=".35"/><rect x="${x+bw/2}" y="${H-24-h2}" width="${bw/2-1}" height="${h2}" fill="var(--teal)"/><text x="${x+bw/2}" y="${H-10}" text-anchor="middle">${k}</text>`}
   sv.innerHTML=o;const vb=n*p*(1-p),vh=vb*(N-n)/(N-1);
   $('t').textContent=(vh/vb).toFixed(3);
   $('f').textContent=`平均都是 nD/N = ${(n*p).toFixed(2)}；放回變異數 ${vb.toFixed(3)}；不放回 ${vh.toFixed(3)}`;
   $('n2').textContent=`大數字是修正因子 (N − n)/(N − 1)。N 越大越接近 1。`};
  ['N','D','n'].forEach(k=>$(k).oninput=draw);draw()}},
tn:{title:'三類別：共變異數是負的',html:`<h3>三類別（trinomial）</h3><p class="lede">n 次試驗，三類別機率 p₁、p₂、其餘 p₃。拖動後看某一組個數 (a, b, c) 的機率，以及兩類個數的共變異數。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>n</span><input type="range" data-k="n" min="2" max="12" step="1" value="6"><b data-k="nv"></b></div>
<div class="sl"><span>p₁</span><input type="range" data-k="p1" min="0.1" max="0.8" step=".05" value=".5"><b data-k="p1v"></b></div>
<div class="sl"><span>p₂</span><input type="range" data-k="p2" min="0.1" max="0.8" step=".05" value=".3"><b data-k="p2v"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const fac=n=>n<2?1:n*fac(n-1);
  const draw=()=>{const n=+$('n').value;let p1=+$('p1').value,p2=+$('p2').value;if(p1+p2>0.95){p2=Math.round((0.95-p1)*20)/20;$('p2').value=p2}
   const p3=1-p1-p2;$('nv').textContent=n;$('p1v').textContent=p1.toFixed(2);$('p2v').textContent=p2.toFixed(2);
   const a=Math.round(n*p1),b=Math.round(n*p2),c=Math.max(0,n-a-b);
   const pr=fac(n)/(fac(a)*fac(b)*fac(c))*p1**a*p2**b*p3**c;
   // table of first-class counts a vs second-class counts b
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||210;let o='';const vals=[];for(let i=0;i<=n;i++){let s=0;for(let j=0;j<=n-i;j++)s+=fac(n)/(fac(i)*fac(j)*fac(n-i-j))*p1**i*p2**j*p3**(n-i-j);vals.push(s)}
   bars(sv,vals,[a]);
   const cov=-n*p1*p2;$('t').textContent=cov.toFixed(2);
   $('f').textContent=`最可能的一組 (${a}, ${b}, ${c})：機率 ${pr.toFixed(4)}；第一類個數的分配如圖（二項）`;
   $('n2').textContent=`Cov(X₁, X₂) = −n p₁ p₂；相關係數 ${(cov/Math.sqrt(n*p1*(1-p1)*n*p2*(1-p2))).toFixed(3)}`};
  ['n','p1','p2'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['bn','hg','tn'];
ILLUS.c19={title:'19 二項分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
