/* 懶人模式：例題每一步的圖解（SVG），v = {t:類型, ...} */
window.XV=(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const C={ink:'var(--ink)',mut:'var(--mut)',rule:'var(--rule)',teal:'var(--teal)',bg:'var(--bg)',card:'var(--card)',amb:'var(--amb)'};
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.fs||13}" font-weight="${o.w||400}" fill="${o.c||C.ink}" dominant-baseline="middle">${E(s)}</text>`;
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
let uid=0;
function venn2(v){const id='v'+(++uid),W=320,H=190,ax=125,bx=195,cy=100,r=68,hl=v.hl||[],n=v.n||{};
 const has=k=>hl.includes(k);
 // regions by masks
 const circ=(x,f)=>`<circle cx="${x}" cy="${cy}" r="${r}" fill="${f}"/>`;
 let d=`<defs><mask id="${id}a"><rect width="${W}" height="${H}" fill="#fff"/>${circ(bx,'#000')}</mask><mask id="${id}b"><rect width="${W}" height="${H}" fill="#fff"/>${circ(ax,'#000')}</mask><clipPath id="${id}c"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath><mask id="${id}o"><rect width="${W}" height="${H}" fill="#fff"/>${circ(ax,'#000')}${circ(bx,'#000')}</mask></defs>`;
 const F='fill-opacity=".38"';
 if(has('o'))d+=`<rect class="xh" x="6" y="14" width="${W-12}" height="${H-22}" rx="10" fill="${C.amb}" ${F} mask="url(#${id}o)"/>`;
 if(has('a'))d+=`<circle class="xh" cx="${ax}" cy="${cy}" r="${r}" fill="${C.teal}" ${F} mask="url(#${id}a)"/>`;
 if(has('b'))d+=`<circle class="xh" cx="${bx}" cy="${cy}" r="${r}" fill="${C.teal}" ${F} mask="url(#${id}b)"/>`;
 if(has('ab'))d+=`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${C.teal}" class="xh" fill-opacity=".75" clip-path="url(#${id}c)"/>`;
 d+=`<rect x="6" y="14" width="${W-12}" height="${H-22}" rx="10" fill="none" stroke="${C.rule}" stroke-width="1.5"/>`;
 d+=`<circle cx="${ax}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="1.6"/><circle cx="${bx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`;
 d+=T(ax-30,cy-r-2+0,'',{})+T(ax-18,24,v.A||'A',{fs:13,w:700,a:'end'})+T(bx+18,24,v.B||'B',{fs:13,w:700,a:'start'});
 if(n.a!=null)d+=T(ax-30,cy,n.a,{fs:15,w:700});if(n.ab!=null)d+=T((ax+bx)/2,cy,n.ab,{fs:15,w:700});if(n.b!=null)d+=T(bx+30,cy,n.b,{fs:15,w:700});if(n.o!=null)d+=T(W-30,H-22,n.o,{fs:14,w:700});
 return svg(W,H,d)+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function venn3(v){const id='w'+(++uid),W=320,H=232,r=62,P=[[130,88],[190,88],[160,140]],hl=v.hl||[],n=v.n||{};
 let d=`<defs><clipPath id="${id}0"><circle cx="${P[0][0]}" cy="${P[0][1]}" r="${r}"/></clipPath><clipPath id="${id}1"><circle cx="${P[1][0]}" cy="${P[1][1]}" r="${r}"/></clipPath><mask id="${id}o"><rect width="${W}" height="${H}" fill="#fff"/>${P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#000"/>`).join('')}</mask></defs>`;
 if(hl.includes('o'))d+=`<rect x="6" y="6" width="${W-12}" height="${H-12}" rx="10" fill="${C.amb}" fill-opacity=".38" mask="url(#${id}o)"/>`;
 if(hl.includes('U'))d+=P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${C.teal}" fill-opacity=".22"/>`).join('');
 if(hl.includes('c'))d+=`<g clip-path="url(#${id}0)"><g clip-path="url(#${id}1)"><circle cx="${P[2][0]}" cy="${P[2][1]}" r="${r}" fill="${C.teal}" fill-opacity=".9" class="xh"/></g></g>`;
 d+=`<rect x="6" y="6" width="${W-12}" height="${H-12}" rx="10" fill="none" stroke="${C.rule}" stroke-width="1.5"/>`+P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`).join('');
 const L=v.L||['A','B','C'];d+=T(70,26,L[0],{w:700,a:'middle'})+T(250,26,L[1],{w:700})+T(160,220,L[2],{w:700});
 if(n.c!=null)d+=T(160,106,n.c,{fs:15,w:700,c:hl.includes('c')?C.bg:C.ink});if(n.o!=null)d+=T(W-34,H-22,n.o,{fs:14,w:700});if(n.U!=null)d+=T(70,180,n.U,{fs:14,w:700,c:C.teal});
 return svg(W,H,d)+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function flip(v){// rows:[[名稱, 沒有%, 沒有的說法, 有的說法]]
 const W=320,rh=58,H=v.rows.length*rh+6;let d='';
 v.rows.forEach((r,i)=>{const y=i*rh+4,no=+r[1],x0=10,w=300,wn=w*no/100;
  d+=T(x0,y+9,r[0],{a:'start',fs:12.5,w:700,c:C.mut});
  d+=`<rect x="${x0}" y="${y+20}" width="${wn}" height="24" rx="5" fill="${C.amb}" fill-opacity=".38"/><rect x="${x0+wn}" y="${y+20}" width="${w-wn}" height="24" rx="5" fill="${C.teal}" fill-opacity="${r[4]===0?'.15':'.8'}"/>`;
  d+=T(x0+wn/2,y+32,(wn>70?r[2]+' ':'')+no+'%',{fs:12.5,w:700})+T(x0+wn+(w-wn)/2,y+32,(w-wn>70?r[3]+' ':'')+(r[4]===0?'?':(100-no)+'%'),{fs:12.5,w:700,c:r[4]===0?C.ink:C.bg})});
 return svg(W,H,d)+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function slots(v){const s=v.s,n=s.length,bw=Math.min(56,(300-(n-1)*16)/n),W=n*bw+(n-1)*16+20,H=v.cap2?104:92;let d='';
 s.forEach((x,i)=>{const x0=10+i*(bw+16);d+=`<rect x="${x0}" y="10" width="${bw}" height="46" rx="8" fill="${C.teal}" fill-opacity=".14" stroke="${C.teal}" stroke-width="1.5"/>`+T(x0+bw/2,33,x,{fs:20,w:700});
  if(v.lab)d+=T(x0+bw/2,72,v.lab[i]||'',{fs:11,c:C.mut});if(i<n-1)d+=T(x0+bw+8,33,v.op||'×',{fs:16,c:C.mut})});
 return svg(W,H,d)+(v.res?`<p class="xv-res">${E(v.res)}</p>`:'')+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function frac(v){return `<div class="xv-frac"><div class="xv-ft">${E(v.top)}${v.tc?`<small>${E(v.tc)}</small>`:''}</div><div class="xv-fl"></div><div class="xv-fb">${E(v.bot)}${v.bc?`<small>${E(v.bc)}</small>`:''}</div></div>`+(v.res?`<p class="xv-res">${E(v.res)}</p>`:'')+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function tiles(v){const g=v.g||v.s.map((_,i)=>i),cols=['var(--teal)','var(--amb)','var(--red)','var(--mut)'],n=v.s.length,bw=36,W=n*(bw+6)+10,H=56;let d='';
 v.s.forEach((x,i)=>{const x0=8+i*(bw+6),c=cols[g[i]%4];d+=`<rect x="${x0}" y="8" width="${bw}" height="40" rx="7" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="1.5"/>`+T(x0+bw/2,28,x,{fs:17,w:700})});
 return svg(W,H,d)+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function list(v){return `<div class="xv-list">${v.items.map(x=>`<span class="${x[1]?'on':''}">${E(Array.isArray(x)?x[0]:x)}</span>`).join('')}</div>`+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function dots(v){// groups:[[名稱, 數量, 選幾個]]
 let html='<div class="xv-dots">';v.groups.forEach((g,gi)=>{const k=g[2]||0;html+=`<div><small>${E(g[0])}${g[1]>20?' '+g[1]:''}${k?'，選 '+k:''}</small><p>${Array.from({length:g[1]},(_,i)=>`<i class="g${gi}${i<k?' on':''}"></i>`).join('')}</p></div>`});
 return html+'</div>'+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function tree(v){// br:[[名, 機率, [[名, 機率, 結果],..]],..], hl:[[i,j]]
 const W=330,lh=42,n=v.br.reduce((a,b)=>a+Math.max(1,(b[2]||[]).length),0),H=n*lh+10;let d='',li=0;
 const hl=v.hl||[],isH=(i,j)=>hl.some(h=>h[0]===i&&h[1]===j),x0=14,x1=96,x2=158,x3=232;
 const lab=(xa,ya,xb,yb,t,on)=>T((xa+xb)/2,(ya+yb)/2+(yb>ya?11:yb<ya?-11:-10),t,{fs:12,w:700,c:on?C.teal:C.mut});
 v.br.forEach((b,i)=>{const kids=b[2]||[],k=Math.max(1,kids.length),y1=(li+k/2)*lh+5,on=hl.some(h=>h[0]===i);
  d+=`<line x1="${x0}" y1="${H/2}" x2="${x1}" y2="${y1}" stroke="${on?C.teal:C.rule}" stroke-width="${on?3:1.5}"/>`+lab(x0,H/2,x1,y1,b[1],on)+T(x1+4,y1,b[0],{a:'start',fs:13,w:700});
  kids.forEach((c,j)=>{const y2=(li+j+.5)*lh+5,on2=isH(i,j);d+=`<line x1="${x2}" y1="${y1}" x2="${x3}" y2="${y2}" stroke="${on2?C.teal:C.rule}" stroke-width="${on2?3:1.5}" class="${on2?'xh':''}"/>`+lab(x2,y1,x3,y2,c[1],on2)+T(x3+4,y2,c[0],{a:'start',fs:13,w:on2?700:400})+(c[2]?T(326,y2,c[2],{a:'end',fs:13.5,w:700,c:C.teal}):'')});
  li+=k});
 d+=`<circle cx="${x0}" cy="${H/2}" r="4" fill="${C.ink}"/>`;
 return svg(W,H,d)+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function bars(v){const W=320,bh=26,H=v.items.length*(bh+8)+8,mx=v.max||Math.max(...v.items.map(x=>x[1]));let d='';
 v.items.forEach((x,i)=>{const y=6+i*(bh+8),w=Math.max(2,190*x[1]/mx);d+=T(78,y+bh/2,x[0],{a:'end',fs:12.5})+`<rect x="84" y="${y}" width="${w}" height="${bh}" rx="5" fill="${C.teal}" fill-opacity="${x[2]?'.85':'.3'}" class="${x[2]?'xh':''}"/>`+T(90+w,y+bh/2,x[3]||x[1],{a:'start',fs:12.5,w:700})});
 return svg(W,H,d)+(v.res?`<p class="xv-res">${E(v.res)}</p>`:'')+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function mosaic(v){// cols:[[名, 佔比, 裡面比例, 標示]], hl: 要強調的欄
 const W=320,H=190,x0=10,w=300,top=30,h=120;let x=x0,d='';const hl=v.hl;
 v.cols.forEach((c,i)=>{const cw=w*c[1],fh=h*c[2],on=hl==null||hl.includes(i);
  d+=`<rect x="${x}" y="${top}" width="${cw-2}" height="${h}" fill="${C.rule}" fill-opacity=".35"/><rect x="${x}" y="${top+h-fh}" width="${cw-2}" height="${fh}" fill="${C.teal}" fill-opacity="${on?'.85':'.3'}"/>`;
  if(cw>26)d+=T(x+cw/2,top-10,c[0],{fs:cw<50?10.5:12,w:700})+T(x+cw/2,top+h+14,Math.round(c[1]*100)+'%',{fs:11,c:C.mut});
  if(c[3]&&on)d+=T(x+cw/2,Math.min(top+h-fh-10,top+h-26),c[3],{fs:12,w:700,c:C.teal});x+=cw});
 return svg(W,H,d)+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
function eq(v){return `<div class="xv-eq">${v.p.map(x=>Array.isArray(x)?`<span class="on">${E(x[0])}</span>`:/^[=→+−×÷]$/.test(x)?`<i>${E(x)}</i>`:`<span>${E(x)}</span>`).join('')}</div>`+(v.cap?`<p class="xv-cap">${E(v.cap)}</p>`:'')}
const R={venn2,venn3,flip,slots,frac,tiles,list,dots,tree,bars,mosaic,eq};
const CSS=`@keyframes xvp{50%{opacity:.3}}.xh{animation:xvp 1.1s ease-in-out 3}.xv-eq span.on,.xv-list span.on{animation:xvp 1.1s ease-in-out 3}.xv{margin:4px 0 12px}.xv-cap{font-size:13px;color:var(--mut);text-align:center;margin:6px 0 0}.xv-res{text-align:center;font-size:20px;font-weight:700;color:var(--teal);margin:4px 0 0}.xv-frac{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px 0}.xv-ft,.xv-fb{font-size:18px;font-weight:700;text-align:center}.xv-ft small,.xv-fb small{display:block;font-size:12.5px;font-weight:400;color:var(--mut)}.xv-fl{width:70%;height:2px;background:var(--ink)}.xv-list{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.xv-list span{border:1px solid var(--rule);border-radius:8px;padding:4px 9px;font-size:14px}.xv-list span.on{border-color:var(--teal);background:color-mix(in srgb,var(--teal) 20%,transparent);font-weight:700}.xv-dots div{margin:4px 0}.xv-dots small{font-size:12.5px;color:var(--mut)}.xv-dots p{margin:3px 0;display:flex;flex-wrap:wrap;gap:3px}.xv-dots i{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--teal);display:inline-block}.xv-dots i.g1{border-color:var(--red)}.xv-dots i.on{background:var(--teal)}.xv-dots i.g1.on{background:var(--red)}.xv-dots i.g2{border-color:var(--amb)}.xv-dots i.g2.on{background:var(--amb)}.xv-eq{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:16px}.xv-eq span{border:1px solid var(--rule);border-radius:8px;padding:5px 10px}.xv-eq span.on{border:2px solid var(--teal);color:var(--teal);font-weight:700}.xv-eq i{font-style:normal;color:var(--mut)}`;
return v=>{if(!v)return'';const vs=Array.isArray(v)?v:[v];return `<style>${CSS}</style>`+vs.map(x=>`<div class="xv">${(R[x.t]||(()=>''))(x)}</div>`).join('')};
})();
