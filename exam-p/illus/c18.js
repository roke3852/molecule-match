/* 第 18 章 雙重期望：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:200px;margin-bottom:6px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6.5em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:15px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.7}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
`;
const H={ln:(x1,y1,x2,y2,c,o,w,da)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c||'var(--mut)'}" stroke-opacity="${o==null?.5:o}" stroke-width="${w||1}"${da?` stroke-dasharray="${da}"`:''}/>`,
 tx:(x,y,s,a,c)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||'middle'}"${c?` style="fill:${c}"`:''}>${s}</text>`,
 rc:(x,y,w,h,c,o)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${c}" fill-opacity="${o==null?.5:o}"/>`,
 pa:(d,c,w,f,o)=>`<path d="${d}" fill="${f||'none'}"${f?` fill-opacity="${o||.3}"`:''} stroke="${c||'none'}" stroke-width="${w||2}" stroke-linejoin="round"/>`,
 wh:sv=>[sv.clientWidth||320,sv.clientHeight||220],
 sel:'width:100%;height:36px;border:1px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:15px inherit;padding:0 10px'};
const SECS={
de:{title:'免賠額下的平均與變異數：兩項拆開看',html:`<h3>損失均勻在 0 到 10，免賠額 d</h3><p class="lede">超過 d 的機率是 (10 − d)/10，之後給付在 0 到 10 − d 均勻。拖動 d：上面兩條是變異數的兩項，總和就是給付的變異數。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>免賠額 d</span><input type="range" data-k="d" min="0" max="9" step=".5" value="2"><b data-k="dv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const d=+$('d').value;$('dv').textContent=d.toFixed(1);
   const p=(10-d)/10,L=10-d,E=p*L/2,EV=p*L*L/12,VE=(L/2)*(L/2)*p*(1-p),V=EV+VE;
   const sv=$('sv'),W=sv.clientWidth||320,H=sv.clientHeight||200,m=10,full=W-2*m-70,vmax=Math.max(8.4,V),k=full/vmax;
   const rows=[['E[Var]',EV],['Var(E)',VE],['總和',V]];let o='';
   rows.forEach(([lab,v],i)=>{const y=14+i*58;o+=`<text x="${m}" y="${y+22}">${lab}</text><rect x="${m+62}" y="${y}" width="${Math.max(1,v*k)}" height="30" rx="4" fill="var(--teal)" fill-opacity="${i==2?1:.45}"/><text x="${m+66+Math.max(1,v*k)}" y="${y+20}">${v.toFixed(2)}</text>`});
   sv.innerHTML=o;
   $('t').textContent=V.toFixed(3);
   $('f').textContent=`P(超過 d) = ${p.toFixed(2)}；給付在 0 到 ${L.toFixed(1)} 均勻，平均 ${(L/2).toFixed(2)}；期望給付 = ${E.toFixed(3)}`;
   $('n').textContent=`E[Var] = p·L²/12；Var(E) = (L/2)² p(1 − p)。d = 2 時總和 ≈ 6.83。`};
  $('d').oninput=draw;draw()}},
tv:{title:'變異數拆兩塊：組內加組間',html:`<h3>Var(X) = E[Var(X|Y)] + Var(E[X|Y])</h3><p class="lede">把母體分成兩組：每組有自己的平均和分散。總變異數＝各組內部分散的加權平均（組內），加上各組平均彼此差多遠（組間）。兩組平均差越大，組間那塊越大。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>第一組占比</span><input type="range" data-k="w" min=".1" max=".9" step=".1" value=".4"><b data-k="wv"></b></div>
<div class="sl"><span>兩組平均差</span><input type="range" data-k="g" min="0" max="10" step="1" value="6"><b data-k="gv"></b></div>
<div class="sl"><span>組內 σ₁</span><input type="range" data-k="s1" min="1" max="4" step=".5" value="2"><b data-k="s1v"></b></div>
<div class="sl"><span>組內 σ₂</span><input type="range" data-k="s2" min="1" max="4" step=".5" value="3"><b data-k="s2v"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const w=+$('w').value,g=+$('g').value,s1=+$('s1').value,s2=+$('s2').value;$('wv').textContent=w.toFixed(1);$('gv').textContent=g;$('s1v').textContent=s1;$('s2v').textContent=s2;
   const m1=10,m2=10+g,mu=w*m1+(1-w)*m2,ev=w*s1*s1+(1-w)*s2*s2,ve=w*(1-w)*g*g,tot=ev+ve,sv=$('sv'),[W,Hh]=H.wh(sv),m=14,xa=-2,xb=m2+13,X=x=>m+(x-xa)/(xb-xa)*(W-2*m),base=Hh-70,top=Hh-40;
   const pdf=(x,mm,s)=>Math.exp(-(x-mm)*(x-mm)/(2*s*s))/(s*Math.sqrt(2*Math.PI));
   const pk=Math.max(w/s1,(1-w)/s2)/Math.sqrt(2*Math.PI),Y=v=>base-v/pk*(base-14);
   const cur=(wt,mm,s,c)=>{let d='M'+X(xa)+' '+base,p='';for(let i=0;i<=120;i++){const x=xa+(xb-xa)*i/120;d+='L'+X(x).toFixed(1)+' '+Y(wt*pdf(x,mm,s)).toFixed(1)}d+='L'+X(xb)+' '+base+'Z';return H.pa(d,c,2,c,.22)};
   let o=H.ln(m,base,W-m,base)+cur(w,m1,s1,'var(--teal)')+cur(1-w,m2,s2,'var(--amb)')+H.ln(X(mu),10,X(mu),base,'var(--red)',.9,1.5,'4 3')+H.tx(X(mu),9,'總平均 '+mu.toFixed(1),'middle','var(--red)');
   const bw=W-2*m,a=ev/tot*bw;
   o+=H.rc(m,Hh-34,a,18,'var(--teal)',.55)+H.rc(m+a,Hh-34,bw-a,18,'var(--amb)',.55)+H.tx(m+a/2,Hh-21,'組內 '+ev.toFixed(1))+(ve>0?H.tx(m+a+(bw-a)/2,Hh-21,'組間 '+ve.toFixed(1)):'')+H.tx(W/2,Hh-4,'總變異數 = 兩塊相加');
   sv.innerHTML=o;
   $('f').textContent=`E[Var] = ${w.toFixed(1)}·${s1*s1} + ${(1-w).toFixed(1)}·${s2*s2} = ${ev.toFixed(2)}；Var[E] = ${w.toFixed(1)}·${(1-w).toFixed(1)}·${g}² = ${ve.toFixed(2)}`;
   $('t').textContent=tot.toFixed(2);
   $('n').textContent=`Var(X) = ${ev.toFixed(2)} + ${ve.toFixed(2)}；總平均 E[X] = E[E[X|Y]] = ${mu.toFixed(2)}`};
  ['w','g','s1','s2'].forEach(k=>$(k).oninput=draw);draw()}}
};
const ORDER=['de','tv'];
ILLUS.c18={title:'18 雙重期望',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();
