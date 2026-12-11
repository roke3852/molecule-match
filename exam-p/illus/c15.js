/* 第 15 章 共變異數：互動圖解（原創內容） */
(function(){
window.ILLUS=window.ILLUS||{};
const CSS=`
.il{max-width:860px;margin:0 auto;padding:4px 12px 60px}
.il h3{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:30px 0 4px;line-height:1.2}
.il .lede{color:var(--mut);margin:0 0 14px;line-height:1.6}
.il .card{background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:16px}
.fig{position:relative;height:240px}.fig svg{position:absolute;inset:0;width:100%;height:100%}.fig text{font:11px Inter,sans-serif;fill:var(--mut)}
.sl{display:grid;grid-template-columns:6.5em minmax(0,1fr) 3.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.sl input{width:100%;accent-color:var(--teal);height:32px}.sl b{text-align:right;font-variant-numeric:tabular-nums}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}
.res .f{font:15px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.7}.res .big{font:700 28px "Libre Caslon Text",serif;color:var(--teal);grid-row:span 2;align-self:center}.res .note{font-size:14px;color:var(--mut)}
`;
const rng=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return s/2147483647}})();
const Z=[];for(let i=0;i<70;i++){const u=rng()+1e-6,v=rng();const r=Math.sqrt(-2*Math.log(u));Z.push([r*Math.cos(6.2832*v),r*Math.sin(6.2832*v)])}
const H={ln:(x1,y1,x2,y2,c,o,w,da)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c||'var(--mut)'}" stroke-opacity="${o==null?.5:o}" stroke-width="${w||1}"${da?` stroke-dasharray="${da}"`:''}/>`,
 tx:(x,y,s,a,c)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||'middle'}"${c?` style="fill:${c}"`:''}>${s}</text>`,
 rc:(x,y,w,h,c,o)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${c}" fill-opacity="${o==null?.5:o}"/>`,
 pa:(d,c,w,f,o)=>`<path d="${d}" fill="${f||'none'}"${f?` fill-opacity="${o||.3}"`:''} stroke="${c||'none'}" stroke-width="${w||2}" stroke-linejoin="round"/>`,
 wh:sv=>[sv.clientWidth||320,sv.clientHeight||220],
 sel:'width:100%;height:36px;border:1px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:15px inherit;padding:0 10px'};
const SECS={
rho:{title:'相關係數：拖動看散布圖與 Var(X + Y)',html:`<h3>相關係數與變異數的和</h3><div class="note" style="background:var(--tint);border-left:3px solid var(--teal);border-radius:8px;padding:10px 12px;margin:8px 0 12px;line-height:1.7"><b>相關係數 ρ 是什麼？</b><br>共變異數 Cov 的大小會跟著單位變（公斤換公克就放大 1000 倍），所以看不出「到底多強」。ρ 把 Cov 除以兩邊的標準差 σ<sub>X</sub>σ<sub>Y</sub>，等於先把 X、Y 都換成「幾個標準差」再比，單位消失，結果一定落在 −1 到 1。<br>・ρ = 1：點全在一條向上的直線上<br>・ρ = 0：沒有直線關係（不代表獨立）<br>・ρ = −1：點全在一條向下的直線上<br>・越接近 ±1，點越貼近直線；正負只代表同向或反向，不代表因果。</div><p class="lede">拖動相關係數 ρ。點越貼近向上的線，ρ 越接近 1；Var(X + Y) 也跟著變大。這裡 σ_X = 2，σ_Y 可以調。</p>
<div class="card"><div class="fig"><svg data-k="sv"></svg></div>
<div class="sl"><span>ρ</span><input type="range" data-k="r" min="-1" max="1" step=".05" value=".6"><b data-k="rv"></b></div>
<div class="sl"><span>σ_Y</span><input type="range" data-k="s" min="1" max="4" step=".5" value="2"><b data-k="sv2"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);const sx=2;
  const draw=()=>{const r=+$('r').value,sy=+$('s').value;$('rv').textContent=r.toFixed(2);$('sv2').textContent=sy;
   const sv=$('sv'),W=sv.clientWidth||300,H=sv.clientHeight||240,cx=W/2,cy=H/2,k=Math.min(W,H)/16;
   let dots='';Z.forEach(([a,b])=>{const x=sx*a,y=sy*(r*a+Math.sqrt(1-r*r)*b);dots+=`<circle cx="${cx+x*k}" cy="${cy-y*k}" r="2.6" fill="var(--teal)" fill-opacity=".6"/>`});
   sv.innerHTML=`<line x1="10" y1="${cy}" x2="${W-10}" y2="${cy}" stroke="var(--mut)" stroke-opacity=".5"/><line x1="${cx}" y1="8" x2="${cx}" y2="${H-8}" stroke="var(--mut)" stroke-opacity=".5"/>${dots}<text x="${W-14}" y="${cy-4}" text-anchor="end">X</text><text x="${cx+4}" y="18">Y</text>`;
   const cov=r*sx*sy;$('t').textContent=(sx*sx+sy*sy+2*cov).toFixed(2);
   $('f').textContent=`Cov = ρσ_Xσ_Y = ${cov.toFixed(2)}；Var(X + Y) = ${sx*sx} + ${sy*sy} + 2(${cov.toFixed(2)})`;
   $('n').textContent=`Var(X − Y) = ${(sx*sx+sy*sy-2*cov).toFixed(2)}。ρ = 0 時兩個都是 ${(sx*sx+sy*sy).toFixed(2)}。`};
  $('r').oninput=draw;$('s').oninput=draw;draw()}},
qd:{title:'共變異數的正負：四個象限',html:`<h3>Cov 就是「離中心的 x 乘離中心的 y」的平均</h3><p class="lede">把座標原點放在平均上。右上、左下的點，兩個偏差同號，乘積是正的（青色）；左上、右下的點乘積是負的（紅色）。Cov 就是這些乘積的平均，看哪一邊的點多、離得遠。</p>
<div class="card"><div class="fig" style="height:250px"><svg data-k="sv"></svg></div>
<div class="sl"><span>ρ</span><input type="range" data-k="r" min="-1" max="1" step=".05" value=".6"><b data-k="rv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const n0=Z.length,mn=v=>v.reduce((x,y)=>x+y,0)/n0,A0=Z.map(z=>z[0]),B0=Z.map(z=>z[1]),ma=mn(A0),mb=mn(B0),A1=A0.map(v=>v-ma),sa=Math.sqrt(mn(A1.map(v=>v*v))),A2=A1.map(v=>v/sa),B1=B0.map(v=>v-mb),pr=mn(A2.map((v,i)=>v*B1[i])),B2=B1.map((v,i)=>v-pr*A2[i]),sb=Math.sqrt(mn(B2.map(v=>v*v))),Q=A2.map((v,i)=>[v,B2[i]/sb]);
  const draw=()=>{const r=+$('r').value;$('rv').textContent=r.toFixed(2);const sv=$('sv'),[W,Hh]=H.wh(sv),cx=W/2,cy=Hh/2,k=Math.min(W,Hh)/7.2;
   let o=H.ln(8,cy,W-8,cy)+H.ln(cx,6,cx,Hh-6)+H.tx(W-12,cy-5,'x − μₓ','end')+H.tx(cx+4,14,'y − μᵧ','start');
   let pos=0,neg=0,sum=0;Q.forEach(([a,b])=>{const x=a,y=r*a+Math.sqrt(Math.max(0,1-r*r))*b,pr=x*y;sum+=pr;if(pr>=0)pos++;else neg++;o+=`<circle cx="${(cx+x*k).toFixed(1)}" cy="${(cy-y*k).toFixed(1)}" r="3.6" fill="${pr>=0?'var(--teal)':'var(--red)'}" fill-opacity=".75"/>`});
   sv.innerHTML=o;const c=sum/Q.length;
   $('f').textContent=`乘積為正 ${pos} 點，為負 ${neg} 點`;$('t').textContent=c.toFixed(2);
   $('n').textContent=`這 ${Q.length} 點的乘積平均 ≈ ${c.toFixed(2)}（σₓ = σᵧ = 1 時，Cov 就是 ρ = ${r.toFixed(2)}）。ρ = 0 時，正負大致抵消。`};
  $('r').oninput=draw;draw()}}

,rd:{title:'相關係數是什麼：算法，以及 1、0、−1 的意思',html:`<div class="card" style="background:var(--tint);border-color:var(--teal);margin-bottom:12px;line-height:1.8;font-size:14.5px"><b>先講目的</b><br>共變異數只能說「同向或反向」，但數字大小跟單位有關，沒辦法回答<b>「到底有多強」</b>，也不能拿兩組不同單位的資料來比。我們想要的是一個<b>固定在 −1 到 1 之間、不受單位影響</b>的強度，所以才要把共變異數再除一次，得到相關係數 ρ。</div><h3>相關係數 ρ：先算法，再看 1、0、−1</h3>
<p class="lede">一句話：ρ 就是「把 X、Y 都換成幾個標準差之後，兩邊乘起來的平均」。單位被除掉，所以只剩「關係多直」。</p>
<div class="card"><b>算法：三步</b><div data-k="flow"></div>
<p class="lede" style="margin:10px 0 0">例：Var(X) = 4、Var(Y) = 1、Cov(X, Y) = 1。σ<sub>X</sub> = 2、σ<sub>Y</sub> = 1，所以 ρ = 1 ÷ (2 × 1) = 0.5。</p></div>
<h3>用 5 個點看每個 ρ 是怎麼算出來的</h3>
<p class="lede">橫軸是 X 的標準分數 z<sub>X</sub>，縱軸是 Y 的 z<sub>Y</sub>。每點的 z<sub>X</sub> × z<sub>Y</sub> 畫成下面的長條，這些長條的平均就是 ρ。右上、左下的點乘積為正（深色），左上、右下為負（淺色）。</p>
<div data-k="cases"></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const FL=[['1','共變異數 Cov(X, Y)','一起動的量，有單位','就是上一張圖算出的 46。單位是「公分 × 公斤」，所以大小不好比較。'],
   ['2','除以 σ_X × σ_Y','兩邊各自的標準差相乘','標準差 = 各自散開的幅度，單位是公分、公斤。把兩個乘起來，單位和第 1 步一模一樣。'],
   ['3','得到 ρ','−1 到 1 之間，沒有單位','分子分母的單位互相約掉，只剩「關係有多直」。例：Cov = 1、σ_X = 2、σ_Y = 1 → ρ = 1 ÷ (2 × 1) = 0.5。']];
  $('flow').innerHTML=FL.map((x,i)=>`<div style="margin-top:8px"><button type="button" style="display:flex;gap:10px;align-items:flex-start;width:100%;min-height:48px;padding:10px 12px;text-align:left;border:1.5px solid var(--teal);border-radius:10px;background:${i==2?'var(--tint)':'var(--card)'};color:var(--ink);font:inherit;cursor:pointer"><span style="flex:none;width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center">${x[0]}</span><span style="flex:1;min-width:0"><b>${x[1]}</b><br><span style="font-size:13px;color:var(--mut)">${x[2]}</span></span><span style="flex:none;color:var(--teal);font-size:12px;align-self:center">說明 ▾</span></button><div hidden style="padding:8px 12px 2px;line-height:1.75;font-size:14.5px">${x[3]}</div></div>`).join('');
  $('flow').querySelectorAll('button').forEach(b=>b.onclick=()=>{const d=b.nextElementSibling;d.hidden=!d.hidden;b.lastElementChild.textContent=d.hidden?'說明 ▾':'收起 ▴'});
  const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,zs=a=>{const m=mean(a),sd=Math.sqrt(mean(a.map(v=>(v-m)**2)));return a.map(v=>(v-m)/sd)};
  const X=[1,2,3,4,5],C=[
   {t:'ρ = 1',d:'Y = 2X + 1：五點全在一條向上的直線上。X 比平均高，Y 一定也高，乘積全是正的，平均剛好 1。',y:[3,5,7,9,11]},
   {t:'ρ = 0',d:'Y = (X − 3)²：點排成 U 形。左半邊 X 小、Y 大（負），右半邊 X 大、Y 大（正），正負剛好抵消成 0。Y 完全由 X 決定，但不是直線，所以 ρ = 0 不代表獨立。',y:[4,1,0,1,4]},
   {t:'ρ = −1',d:'Y = 10 − 2X：五點全在一條向下的直線上。X 比平均高，Y 一定較低，乘積全是負的，平均剛好 −1。',y:[8,6,4,2,0]}];
  const zx=zs(X);
  $('cases').innerHTML=C.map(c=>{const zy=zs(c.y),pr=zx.map((v,i)=>v*zy[i]),r=mean(pr);
   const sc=22,ox=60,oy=60;let g=`<rect x="${ox}" y="6" width="${ox-6+54}" height="${oy-6}" fill="var(--teal)" fill-opacity=".12"/><rect x="6" y="${oy}" width="${ox-6}" height="${oy-6}" fill="var(--teal)" fill-opacity=".12"/>`;
   g+=`<line x1="4" y1="${oy}" x2="116" y2="${oy}" stroke="currentColor" opacity=".35"/><line x1="${ox}" y1="4" x2="${ox}" y2="116" stroke="currentColor" opacity=".35"/>`;
   zx.forEach((v,i)=>{g+=`<circle cx="${(ox+v*sc*1.4).toFixed(1)}" cy="${(oy-zy[i]*sc*1.4).toFixed(1)}" r="4" fill="var(--teal)"/>`});
   let bars='',bx=150,bw=22;pr.forEach((v,i)=>{const h=Math.abs(v)*18,x=bx+i*(bw+6),y=v>=0?oy-h:oy;bars+=`<rect x="${x}" y="${y.toFixed(1)}" width="${bw}" height="${Math.max(h,1).toFixed(1)}" rx="2" fill="var(--teal)" fill-opacity="${v>=0?.85:.35}"/><text x="${x+bw/2}" y="${v>=0?y-3:y+h+10}" text-anchor="middle" font-size="9" fill="currentColor">${v.toFixed(1)}</text>`});
   bars+=`<line x1="${bx-4}" y1="${oy}" x2="${bx+5*(bw+6)}" y2="${oy}" stroke="currentColor" opacity=".35"/>`;
   return `<div class="card" style="margin-bottom:12px"><b style="font:700 18px 'Libre Caslon Text','Noto Sans TC',serif">${c.t}</b><svg viewBox="0 0 330 124" style="width:100%;height:auto;display:block;margin:6px 0"><g font-size="10" fill="currentColor"><text x="4" y="12" opacity=".6">z<tspan font-size="7" dy="2">Y</tspan></text><text x="110" y="${oy-4}" opacity=".6">z<tspan font-size="7" dy="2">X</tspan></text><text x="${bx}" y="118" opacity=".7">每點 zX × zY</text></g>${g}${bars}</svg><div class="res" style="margin-top:4px"><span class="f" style="font-size:14px;font-family:inherit">${c.d}</span><span class="big">${(Math.round(r)||0).toString().replace('-','−')}</span></div></div>`}).join('')}}

,cv:{title:'共變異數怎麼來：一個人一個人算',html:`<div class="card" style="background:var(--tint);border-color:var(--teal);margin-bottom:12px;line-height:1.8;font-size:14.5px"><b>先講目的</b><br>我們想回答的問題：<b>兩個變數放在一起，是同方向動，還是反方向動？</b>這是為了下一步：知道兩個風險合起來，是加倍放大，還是互相抵銷（例如兩支股票、兩張保單的理賠）。共變異數就是用一個數字回答「同向還是反向」。</div><h3>共變異數：看兩件事是不是「一起高、一起低」</h3>
<p class="lede">用 5 個人的身高 X（公分）和體重 Y（公斤）當例子。共變異數 = 每個人「身高比平均高多少」乘「體重比平均高多少」，再把乘積平均。</p>
<div class="card"><b>四步驟</b><div data-k="st"></div></div>
<h3>把 5 個人畫出來</h3>
<p class="lede">每個點旁邊的字，是那個人的「身高差 × 體重差 = 乘積」。例如人 1：矮 10 公分、輕 10 公斤，(−10)×(−10) = 100。人 3 剛好等於平均，乘積 0。十字線是兩個平均（身高 170、體重 60）。點在右上（兩項都高於平均）或左下（兩項都低於平均）→ 乘積為正；點在左上或右下 → 乘積為負。</p>
<div class="card"><div data-k="sc"></div><div data-k="tb"></div></div>
<div class="card" style="margin-top:12px"><b>結果怎麼讀</b><div data-k="rd" style="line-height:1.8;margin-top:6px"></div></div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const X=[160,165,170,175,180],Y=[50,56,60,66,68],mx=170,my=60,dx=X.map(v=>v-mx),dy=Y.map(v=>v-my),pr=dx.map((v,i)=>v*dy[i]),cv=pr.reduce((a,b)=>a+b,0)/5;
  const box=(x,t1,t2,t3,hi)=>`<rect x="${x}" y="4" width="76" height="76" rx="9" fill="${hi?'var(--teal)':'var(--tint)'}" fill-opacity="${hi?.2:1}" stroke="var(--teal)"/><text x="${x+38}" y="24" font-weight="700">${t1}</text><text x="${x+38}" y="45">${t2}</text><text x="${x+38}" y="64" opacity=".7">${t3}</text>`;
  const ST=[['1','找平均','身高平均 170 cm、體重平均 60 kg','先各自求平均：(160+165+170+175+180)÷5 = 170；(50+56+60+66+68)÷5 = 60。平均就是「十字線的中心」，後面都拿它當基準。'],
   ['2','每個人比平均','身高差：−10、−5、0、5、10；體重差：−10、−4、0、6、8','每個人減掉平均。正數 = 比平均高，負數 = 比平均低。人 1 身高矮 10、體重輕 10，所以兩個都是 −10。'],
   ['3','兩個差相乘','100、20、0、30、80','把同一個人的「身高差 × 體重差」乘起來。兩個都高或都低，乘出來是正；一高一低，乘出來是負。這一步就是在問：這個人是不是「一起高、一起低」？<br><b>為什麼要乘，不是加？</b>因為乘法會處理「正負」：(高)×(高) = 正、(低)×(低) = 負負得正、(高)×(低) = 負。若用加的，人 1 是 −10 + (−10) = −20，看不出「一起」；乘起來才會得到正的 100。而且差得越多，乘積越大，所以「一起動得越誇張」的人，貢獻越大。'],
   ['4','全部平均','(100+20+0+30+80)÷5 = 46','把 5 個乘積加起來再除以人數，就是共變異數 = 46。正的越多、數字越大，代表兩件事越常一起高、一起低。']];
  $('st').innerHTML=ST.map((x,i)=>`<div class="stp" style="margin-top:8px"><button type="button" data-i="${i}" style="display:flex;gap:10px;align-items:flex-start;width:100%;min-height:48px;padding:10px 12px;text-align:left;border:1.5px solid var(--teal);border-radius:10px;background:${i==3?'var(--tint)':'var(--card)'};color:var(--ink);font:inherit;cursor:pointer"><span style="flex:none;width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center">${x[0]}</span><span style="flex:1;min-width:0"><b>${x[1]}</b><br><span style="font-size:13px;color:var(--mut)">${x[2]}</span></span><span style="flex:none;color:var(--teal);font-size:12px;align-self:center">說明 ▾</span></button><div hidden style="padding:8px 12px 2px;line-height:1.75;font-size:14.5px">${x[3]}</div></div>`).join('')+'<p style="margin:10px 0 0;font-size:13px;color:var(--mut)">點每一步可以展開說明。乘積為正的人多、數字大 → 共變異數為正。</p>';
  $('st').querySelectorAll('button').forEach(b=>b.onclick=()=>{const d=b.nextElementSibling;d.hidden=!d.hidden;b.lastElementChild.textContent=d.hidden?'說明 ▾':'收起 ▴'});
  const W=330,H=200,ox=165,oy=100,k=7.5,a=2.1;let g=`<rect x="${ox}" y="8" width="170" height="${oy-8}" fill="var(--teal)" fill-opacity=".12"/><rect x="10" y="${oy}" width="${ox-10}" height="${H-oy-10}" fill="var(--teal)" fill-opacity=".12"/><line x1="8" y1="${oy}" x2="322" y2="${oy}" stroke="currentColor" opacity=".4"/><line x1="${ox}" y1="6" x2="${ox}" y2="${H-6}" stroke="currentColor" opacity=".4"/>`;
  g+=`<text x="318" y="${oy-5}" text-anchor="end" font-size="10" fill="currentColor" opacity=".7">身高 →（高於平均）</text><text x="${ox+5}" y="16" font-size="10" fill="currentColor" opacity=".7">體重 ↑</text>`;
  dx.forEach((v,i)=>{const cx=ox+v*k*1.3,cy=oy-dy[i]*k*1.1;g+=`<circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--teal)"/><text x="${dx[i]>0?cx-7:cx+7}" y="${cy-6}" text-anchor="${dx[i]>0?"end":"start"}" font-size="10" fill="currentColor">人${i+1}：${dx[i]<0?"("+String(dx[i]).replace("-","−")+")":dx[i]}×${dy[i]<0?"("+String(dy[i]).replace("-","−")+")":dy[i]}=${pr[i]}</text>`});
  $('sc').innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">${g}</svg>`;
  $('tb').innerHTML=`<table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:8px;text-align:center"><tr style="opacity:.7"><td></td>${[1,2,3,4,5].map(i=>`<td>人${i}</td>`).join('')}</tr><tr><td style="text-align:left">身高差</td>${dx.map(v=>`<td>${v}</td>`).join('')}</tr><tr><td style="text-align:left">體重差</td>${dy.map(v=>`<td>${v}</td>`).join('')}</tr><tr style="font-weight:700"><td style="text-align:left">相乘</td>${pr.map(v=>`<td>${v}</td>`).join('')}</tr></table><p style="margin:8px 0 0;font-size:14px">乘積 100、20、0、30、80 加起來 230，除以 5 人 = <b>46</b>。</p>`;
  $('rd').innerHTML=`・<b>正</b>（像這題 46）：一個高、另一個通常也高。<br>・<b>負</b>：一個高、另一個通常低。例如把體重順序倒過來，乘積會變成負的。<br>・<b>接近 0</b>：正負乘積互相抵消，看不出一起動。<br>・缺點：46 的大小跟單位有關（公斤換成公克，數字就放大 1000 倍），所以看不出「到底多強」。下一步才用相關係數 ρ 把單位去掉。`}}

,vs:{title:'兩個變數加起來：風險為什麼會變大或變小',html:`<div class="card" style="background:var(--tint);border-color:var(--teal);margin-bottom:12px;line-height:1.8;font-size:14.5px"><b>先講目的</b><br>考試最常問：<b>X 和 Y 合起來，總風險 Var(X + Y) 是多少？</b>光把兩個風險相加通常不對，要再加上「它們有沒有一起動」這一項，就是 2Cov。所以前面才要學共變異數：它是算出合起來風險的必要零件。</div><h3>兩支股票各買一股，合起來的風險</h3>
<p class="lede">先講白話：風險 = 變異數，就是「報酬上下晃得多大」。X、Y 各自晃的幅度都是 4（標準差 2）。合起來之後，會不會晃得更大，要看它們「是不是一起漲、一起跌」，這個就是共變異數 Cov。</p>
<div class="card"><div style="line-height:1.8;font-size:14.5px;margin-bottom:8px"><b>公式只有三塊相加：</b>X 自己的晃 ＋ Y 自己的晃 ＋ 兩倍的「一起動」。</div>
<div class="fig" style="height:150px"><svg data-k="sv"></svg></div>
<div class="sl"><span>Cov 共變異數</span><input type="range" data-k="c" min="-4" max="4" step="1" value="3"><b data-k="cv"></b></div>
<div class="res"><span class="f" data-k="f"></span><span class="big" data-k="t"></span><span class="note" data-k="n"></span></div></div>
<div class="card" style="margin-top:12px;line-height:1.85;font-size:14.5px"><b>三種情況，一句話各記一個</b><br>・<b>Cov 為正（一起漲跌）</b>：風險疊加還多一塊，比 8 大。<br>・<b>Cov = 0（互不相干）</b>：剛好 8，各算各的直接相加。<br>・<b>Cov 為負（一漲一跌）</b>：互相抵銷，比 8 小。這就是「分散風險」。</div>`,
 init(root){const $=k=>root.querySelector(`[data-k="${k}"]`);
  const draw=()=>{const c=+$('c').value;$('cv').textContent=c;const sv=$('sv'),[W,Hh]=H.wh(sv),L=14,u=(W-L*2)/16,v=8+2*c;let o='';
   const rowY=[22,70];const lab=(x,y,t,a)=>H.tx(x,y,t,a||'middle');
   // row1: X + Y + 2Cov
   o+=H.tx(L,14,'拆開看：Var X + Var Y + 2Cov','start');
   o+=H.rc(L,22,4*u,26,'var(--teal)',.55)+H.tx(L+2*u,39,'Var X = 4')+H.rc(L+4*u,22,4*u,26,'var(--teal)',.3)+H.tx(L+6*u,39,'Var Y = 4');
   if(c>0){o+=H.rc(L+8*u,22,2*c*u,26,'#c8742a',.55)+H.tx(L+8*u+c*u,39,'+'+2*c)}
   if(c<0){o+=H.rc(L+(8+2*c)*u,22,-2*c*u,26,'#c8742a',.25)+H.tx(L+(8+c)*u,39,String(2*c).replace('-','−'))}
   o+=H.tx(L,82,'合起來 Var(X + Y)','start');
   o+=H.rc(L,90,v*u,26,'var(--teal)',.8)+H.tx(L+v*u+6,108,String(v),'start',null);
   o+=H.ln(L+8*u,86,L+8*u,120,'var(--mut)',.6,1,'3 3')+H.tx(L+8*u,132,'8（互不相干時）');
   sv.innerHTML=o;
   $('f').textContent=`Var(X + Y) = 4 + 4 + 2(${String(c).replace('-','−')}) = ${v}`;$('t').textContent=v;
   $('n').textContent=c>0?'一起漲跌：風險比 8 大。':c<0?'一漲一跌：互相抵銷，風險比 8 小。':'互不相干：剛好 8。'};
  $('c').oninput=draw;draw()}}
};
const ORDER=['rho','qd','rd','cv','vs'];
ILLUS.c15={title:'15 共變異數',sections:Object.fromEntries(Object.entries(SECS).map(([k,v])=>[k,v.title])),
 render(root,only){const keys=only?[].concat(only).filter(k=>SECS[k]):ORDER;
  root.innerHTML=`<style>${CSS}</style><div class="il">${keys.map(k=>`<section data-sec="${k}">${SECS[k].html}</section>`).join('')}</div>`;
  for(const k of keys)SECS[k].init(root.querySelector(`[data-sec="${k}"]`))}};
})();

