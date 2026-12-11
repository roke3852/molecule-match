/* 第 21 章 卜瓦松分配：互動圖解（原創內容） */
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
const fac=n=>n<2?1:n*fac(n-1);
const P=(l,n)=>Math.exp(-l)*Math.pow(l,n)/fac(n);
const draw2=(sv,a,b,hl)=>{const W=sv.clientWidth||320,H=sv.clientHeight||210,m=18,n=a.length,bw=(W-2*m)/n,mx=Math.max(...a,...(b||[]),1e-9);
 let o=`<line x1="${m}" y1="${H-24}" x2="${W-m}" y2="${H-24}" stroke="var(--mut)" stroke-opacity=".5"/>`;
 for(let i=0;i<n;i++){const x=m+i*bw,h1=a[i]/mx*(H-50);
  if(b){const h2=b[i]/mx*(H-50);o+=`<rect x="${x+1}" y="${H-24-h1}" width="${bw/2-1}" height="${h1}" fill="var(--teal)" fill-opacity=".35"/><rect x="${x+bw/2}" y="${H-24-h2}" width="${bw/2-1}" height="${h2}" fill="var(--teal)"/>`}
  else o+=`<rect x="${x+1}" y="${H-24-h1}" width="${Math.max(1,bw-2)}" height="${h1}" fill="var(--teal)" fill-opacity="${hl&&hl.includes(i)?1:.4}"/>`;
  if(n<=20||i%2==0)o+=`<text x="${x+bw/2}" y="${H-10}" text-anchor="middle">${i}</text>`}
 sv.innerHTML=o};
const H={ln:(x1,y1,x2,y2,c,o,w,da)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c||'var(--mut)'}" stroke-opacity="${o==null?.5:o}" stroke-width="${w||1}"${da?` stroke-dasharray="${da}"`:''}/>`,
 tx:(x,y,s,a,c)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||'middle'}"${c?` style="fill:${c}"`:''}>${s}</text>`,
 rc:(x,y,w,h,c,o)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${c}" fill-opacity="${o==null?.5:o}"/>`,
 pa:(d,c,w,f,o)=>`<path d="${d}" fill="${f||'none'}"${f?` fill-opacity="${o||.3}"`:''} stroke="${c||'none'}" stroke-width="${w||2}" stroke-linejoin="round"/>`,
 wh:sv=>[sv.clientWidth||320,sv.clientHeight||220],
 sel:'width:100%;height:36px;border:1px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:15px inherit;padding:0 10px'};
const SECS={
po:{title:'Poisson：拖 λ 看形狀',html:`<h3>Poisson 長什麼樣</h3><p class="lede">柱高是 P(N = n)。λ 小的時候偏向 0；λ 大了，山峰右移而且對稱。亮的柱子是眾數。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>λ</span><input type="range" data-k="l" min="0.5" max="12" step="0.5" value="3"><b data-k="lv"></b></div>
<div class="sl"><span>k</span><input type="range" data-k="k" min="0" max="12" step="1" value="2"><b data-k="kv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const l=+$('l').value,k=+$('k').value;$('lv').textContent=l.toFixed(1);$('kv').textContent=k;
   const N=Math.min(26,Math.ceil(l+4*Math.sqrt(l))+3),v=[];for(let n=0;n<=N;n++)v.push(P(l,n));
   draw2($('sv'),v,null,[Math.floor(l)]);
   $('t').textContent=P(l,k).toFixed(4);
   let c=0;for(let n=0;n<=k;n++)c+=P(l,n);
   $('f').textContent=`P(N = ${k}) = ${P(l,k).toFixed(4)}；P(N ≤ ${k}) = ${c.toFixed(4)}；P(N > ${k}) = ${(1-c).toFixed(4)}`;
   $('n2').textContent=`平均 = 變異數 = ${l.toFixed(1)}；二階動差 = ${(l+l*l).toFixed(1)}。`};
  $('l').oninput=draw;$('k').oninput=draw;draw()}},
th:{title:'稀釋：選中的仍是 Poisson',html:`<h3>稀釋（thinning）</h3><p class="lede">全部事件是 Poisson(λ)，每件以機率 p 被選中。淺色是全部，亮色是選中的：它還是 Poisson，平均 pλ。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>λ</span><input type="range" data-k="l" min="2" max="12" step="1" value="10"><b data-k="lv"></b></div>
<div class="sl"><span>p</span><input type="range" data-k="p" min="0.1" max="0.9" step=".05" value=".2"><b data-k="pv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n2"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const l=+$('l').value,p=+$('p').value;$('lv').textContent=l;$('pv').textContent=p.toFixed(2);
   const N=Math.min(24,Math.ceil(l+4*Math.sqrt(l))+3),a=[],b=[];for(let n=0;n<=N;n++){a.push(P(l,n));b.push(P(l*p,n))}
   draw2($('sv'),a,b);
   $('t').textContent=(l*p).toFixed(2);
   $('f').textContent=`選中的平均 pλ = ${(l*p).toFixed(2)}；至少 2 件：${(1-P(l*p,0)-P(l*p,1)).toFixed(4)}`;
   $('n2').textContent=`沒被選中的平均 (1 − p)λ = ${(l*(1-p)).toFixed(2)}，與選中的互相獨立。`};
  $('l').oninput=draw;$('p').oninput=draw;draw()}},
su:{title:'Poisson 相加與拉長時間',html:`<h3>速率 × 時間 ＝ λ；兩條獨立的流相加，λ 相加</h3><p class="lede">兩個獨立的來客流，每小時分別來 r₁、r₂ 人。看 t 小時，各自是 Poisson(r·t)；合起來還是 Poisson，λ 是兩者相加。柱狀是總人數，琥珀線是第一條，紅線是第二條。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>r₁（每小時）</span><input type="range" data-k="a" min="0.5" max="3" step="0.5" value="1"><b data-k="av"></b></div>
<div class="sl"><span>r₂（每小時）</span><input type="range" data-k="b" min="0.5" max="3" step="0.5" value="2"><b data-k="bv"></b></div>
<div class="sl"><span>時間 t</span><input type="range" data-k="t" min="0.5" max="4" step="0.5" value="1.5"><b data-k="tv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="r"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const pm=(a,K)=>{const o=[];let t=Math.exp(-a);for(let k=0;k<=K;k++){o.push(t);t*=a/(k+1)}return o};
  const draw=()=>{const a=+$('a').value,b=+$('b').value,t=+$('t').value;$('av').textContent=a;$('bv').textContent=b;$('tv').textContent=t;
   const K=20,l1=a*t,l2=b*t,pX=pm(l1,K),pY=pm(l2,K),pS=pm(l1+l2,K),sv=$('sv'),[W,Hh]=H.wh(sv),m=18,bw=(W-2*m)/(K+1),mx=Math.max(...pX,...pY,...pS)*1.12,Y=v=>Hh-24-v/mx*(Hh-44),X=k=>m+bw*(k+.5);
   let o=H.ln(m,Hh-24,W-m,Hh-24);pS.forEach((v,k)=>{o+=H.rc(m+bw*k+1,Y(v),bw-2,Hh-24-Y(v),'var(--teal)',.45)});
   const line=(p,c)=>H.pa(p.map((v,k)=>(k?'L':'M')+X(k).toFixed(1)+' '+Y(v).toFixed(1)).join(''),c,2);
   o+=line(pX,'var(--amb)')+line(pY,'var(--red)');for(let k=0;k<=K;k+=2)o+=H.tx(X(k),Hh-9,k);sv.innerHTML=o;
   $('f').textContent=`λ₁ = ${a}×${t} = ${l1}，λ₂ = ${b}×${t} = ${l2}`;$('r').textContent=`λ = ${(l1+l2)}`;
   $('n').textContent=`總人數 ~ Poisson(${l1+l2})：平均 = 變異數 = ${l1+l2}。把時間拉長兩倍，λ 也乘兩倍，不是平方。`};
  ['a','b','t'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['po','th','su'];
ILLUS.c21={title:'21 卜瓦松分配',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
