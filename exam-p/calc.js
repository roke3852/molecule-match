/* 計算機教學與挑戰（TI-30XS / XB MultiView 按鍵流程，原創介面） */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};
const C=(n,k)=>{let v=1;for(let i=0;i<k;i++)v=v*(n-i)/(i+1);return Math.round(v)};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const sig=x=>{if(!isFinite(x))return String(x);const a=Math.abs(x);return a!==0&&(a<1e-4||a>=1e10)?x.toExponential(6):String(Math.round(x*1e9)/1e9)};

/* 按鍵：id, 主標籤, 上方第二功能 */
const KEYS=[
 ['2nd','2nd',''],['mode','mode','quit'],['del','delete','insert'],['up','▲',''],['left','◄',''],['right','►',''],['down','▼',''],
 ['log','log','10ˣ'],['prb','prb','angle'],['data','data','stat'],
 ['ln','ln','eˣ'],['nd','n/d','Un/d'],['ee','×10ⁿ','n/d⇄Un/d'],['table','table','f⇄d'],['clear','clear',''],
 ['pi','π','hyp'],['sin','sin','sin⁻¹'],['cos','cos','cos⁻¹'],['tan','tan','tan⁻¹'],['div','÷',''],
 ['pow','^','ˣ√'],['inv','x⁻¹',''],['lp','(','%'],['rp',')',''],['mul','×',''],
 ['sq','x²','√'],['7','7',''],['8','8',''],['9','9',''],['sub','−',''],
 ['var','x yzt abc','recall'],['4','4',''],['5','5',''],['6','6',''],['add','+',''],
 ['sto','sto→','clear var'],['1','1',''],['2','2',''],['3','3',''],['tog','↔',''],
 ['on','on','off'],['0','0',''],['dot','.',','],['neg','(−)','ans'],['enter','enter',''],
];
const LBL=Object.fromEntries(KEYS.map(k=>[k[0],k[1]]));
const SEC={ln:'eˣ',neg:'ans',data:'stat',sq:'√',log:'10ˣ',var:'recall'};
const keyName=id=>id.startsWith('2nd+')?'2nd → '+SEC[id.slice(4)]:LBL[id]||id;
const digitsKeys=s=>[...String(s)].map(ch=>ch==='.'?'dot':ch);

/* 教學單元：每一步 [按鍵, 畫面, 說明] */
const LESSONS=[
 {id:'second',t:'第二功能鍵 2nd',d:'按鍵上方的小字，要先按 2nd 再按那顆鍵。',steps:[
  ['2nd','2ND','畫面左上會出現 2ND，代表下一顆鍵用上方的功能。'],['ln','e^( □ )','ln 上方是 eˣ，所以 2nd → ln 就是 e 的次方。'],['1','e^(1)',''],['enter','2.718281828','e¹ ≈ 2.718。']]},
 {id:'ncr',t:'組合 nCr：C(10,3)',d:'prb 鍵叫出選單：1:nPr、2:nCr、3:!，用 ▼ 選第二項。',steps:[
  ['1','1',''],['0','10','先輸入 n。'],['prb','PRB\n▸1:nPr\n 2:nCr\n 3:!','叫出機率選單。'],['down','PRB\n 1:nPr\n▸2:nCr\n 3:!','往下移到 nCr。'],['enter','10 nCr □','選定後畫面出現 nCr。'],['3','10 nCr 3','再輸入 k。'],['enter','120','C(10,3) = 120。']]},
 {id:'npr',t:'排列 nPr：P(10,3)',d:'同一個 prb 選單的第一項。',steps:[
  ['1','1',''],['0','10',''],['prb','PRB\n▸1:nPr\n 2:nCr\n 3:!','游標預設在 nPr。'],['enter','10 nPr □',''],['3','10 nPr 3',''],['enter','720','P(10,3) = 720。']]},
 {id:'fact',t:'階乘 n!：5!',d:'prb 選單第三項。',steps:[
  ['5','5',''],['prb','PRB\n▸1:nPr\n 2:nCr\n 3:!',''],['down','PRB\n 1:nPr\n▸2:nCr\n 3:!',''],['down','PRB\n 1:nPr\n 2:nCr\n▸3:!','移到 !。'],['enter','5!',''],['enter','120','5! = 120。']]},
 {id:'frac',t:'分數與答案切換 ↔',d:'n/d 建立分數，▼ 從分子移到分母，► 離開分數。↔ 在分數和小數間切換。',steps:[
  ['nd','□/□','建立一個空白分數，游標在分子。'],['3','3/□',''],['down','3/□ (分母)','移到分母。'],['8','3/8',''],['right','3/8 ▏','► 離開分數。'],['add','3/8 + ',''],['nd','3/8 + □/□',''],['1','3/8 + 1/□',''],['down','3/8 + 1/□',''],['6','3/8 + 1/6',''],['right','3/8 + 1/6 ▏',''],['enter','13/24','分數答案會自動約分。'],['tog','0.5416666667','↔ 切換成小數，再按一次切回分數。']]},
 {id:'exp',t:'e 的負次方：e^(−0.5)',d:'負號要用 (−)，不是減號 −。',steps:[
  ['2nd','2ND',''],['ln','e^( □ )',''],['neg','e^(−□)','(−) 是負號鍵。'],['dot','e^(−.)',''],['5','e^(−.5)',''],['enter','0.6065306597','用減號會出現語法錯誤，這是常見失誤。']]},
 {id:'pow',t:'次方與 Ans：1 − 0.95^10',d:'^ 輸入次方；2nd → (−) 叫出上一個答案 Ans。',steps:[
  ['dot','.',''],['9','.9',''],['5','.95',''],['pow','.95^□','游標進入指數位置。'],['1','.95^1',''],['0','.95^10',''],['enter','0.5987369392','先算 0.95^10。'],['1','1',''],['sub','1 −',''],['2nd','1 − 2ND',''],['neg','1 − ans','Ans 就是上一個答案。'],['enter','0.4012630608','1 − 0.95^10 ≈ 0.4013。']]},
 {id:'sto',t:'存變數：p = 0.3 代入 p(1−p)',d:'sto→ 把數字存進 x；之後按 x yzt abc 鍵就能叫出 x。',steps:[
  ['dot','.',''],['3','.3',''],['sto','.3 → □','sto→ 準備存值。'],['var','.3 → x','按一次是 x，多按幾次會換成 y、z…'],['enter','.3→x  0.3','0.3 已存進 x。'],['var','x',''],['mul','x ×',''],['lp','x × (',''],['1','x × (1',''],['sub','x × (1 −',''],['var','x × (1 − x',''],['rp','x × (1 − x)',''],['enter','0.21','0.3 × 0.7 = 0.21。整條算式存在歷史裡，下一課教你換個值重算。']]},
 {id:'sto2',pre:'sto',t:'練習：改變數值重算',d:'換 p 的值，用 ▲ 叫回 x(1−x) 重算，不必重打。',steps:[
  ['dot','.',''],['5','.5',''],['sto','.5 → □','這次把 p 換成 0.5。'],['var','.5 → x',''],['enter','.5→x  0.5','x 變成 0.5。'],['up','.5→x','▲ 先回到上一條（存值那條）。'],['up','x × (1 − x)','再按一次 ▲，回到 x(1−x) 這條。'],['enter','0.25','x 現在是 0.5，結果 0.25。同一條算式，只換了 x。'],
  ['dot','.',''],['8','.8',''],['sto','.8 → □','再換一次，p = 0.8。'],['var','.8 → x',''],['enter','.8→x  0.8',''],['up','.8→x',''],['up','x × (1 − x)','兩次 ▲ 叫回 x(1−x)。'],['enter','0.16','0.8 × 0.2 = 0.16。換值重算，只要「存值、▲▲、enter」。']]},
 {id:'stat',t:'1-Var Stats：平均和標準差',d:'data 輸入清單，2nd → data（stat）算統計量。資料：2, 4, 4, 6。',steps:[
  ['data','L1 | L2 | L3\n□','打開資料編輯，游標在 L1 第一格。'],['2','L1: 2',''],['down','L1: 2, □','▼ 換到下一格。'],['4','L1: 2, 4',''],['down','L1: 2, 4, □',''],['4','L1: 2, 4, 4',''],['down','L1: 2, 4, 4, □',''],['6','L1: 2, 4, 4, 6',''],
  ['2nd','2ND',''],['data','STATS\n▸1:1-Var Stats\n 2:2-Var Stats','data 上方是 stat。'],['enter','1-Var:\nDATA: ▸L1  L2  L3\nFRQ: ▸ONE L1 L2\nCALC','預設 DATA 是 L1、FRQ 是 ONE（每筆權重 1）。'],['down','FRQ 這一列',''],['down','▸CALC','移到 CALC。'],['enter','n=4\nx̄=4\nSx=1.632993162\nσx=1.414213562','Sx 是樣本標準差（除以 n−1），σx 是母體標準差（除以 n）。']]},
 {id:'clear',t:'清除與修改',d:'clear 清掉目前這一行；delete 刪掉游標處的字；▲ 叫回之前的算式再修改。',steps:[
  ['5','5',''],['mul','5 ×',''],['7','5 × 7',''],['del','5 × ','delete 刪掉一個字元。'],['8','5 × 8',''],['enter','40',''],['up','5 × 8（反白）','▲ 回到上一條算式，按 enter 可以貼上來修改。'],['clear','□','clear 清掉這一行。']]},
];

/* 挑戰 A：按鍵速答（題目隨機） */
function genKeyTask(){
 const t=ri(0,4);
 if(t===0){const n=ri(6,20),k=ri(2,5);return{q:`用計算機算 C(${n}, ${k})`,keys:[...digitsKeys(n),'prb','down','enter',...digitsKeys(k),'enter'],ans:C(n,k)}}
 if(t===1){const n=ri(5,12),k=ri(2,4);return{q:`用計算機算 P(${n}, ${k})`,keys:[...digitsKeys(n),'prb','enter',...digitsKeys(k),'enter'],ans:fact(n)/fact(n-k)}}
 if(t===2){const n=ri(4,9);return{q:`用計算機算 ${n}!`,keys:[...digitsKeys(n),'prb','down','down','enter','enter'],ans:fact(n)}}
 if(t===3){const a=ri(1,9);return{q:`用計算機算 e^(−0.${a})`,keys:['2nd+ln','neg','dot',String(a),'enter'],ans:Math.exp(-a/10)}}
 const p=ri(1,9),n=ri(2,9);return{q:`用計算機算 0.${p}^${n}`,keys:['dot',String(p),'pow',String(n),'enter'],ans:Math.pow(p/10,n)};
}
/* 挑戰 B：實機計算（Exam P 常見算式） */
function genCalcTask(){
 const t=ri(0,6);
 if(t===0){const n=ri(15,40),k=ri(3,6);return{q:`C(${n}, ${k})`,ans:C(n,k),hint:`${n} prb ▼ enter ${k} enter`}}
 if(t===1){const a=ri(4,12),b=ri(8,20),n=ri(3,6),x=ri(1,Math.min(a,n-1));return{q:`C(${a},${x})·C(${b},${n-x}) / C(${a+b},${n})`,ans:C(a,x)*C(b,n-x)/C(a+b,n),hint:'分子各自用 nCr，最後除以分母；整串可以一次輸入。'}}
 if(t===2){const l=ri(5,30)/10,k=ri(0,4);return{q:`e^(−${l}) · ${l}^${k} / ${k}!`,ans:Math.exp(-l)*Math.pow(l,k)/fact(k),hint:'2nd ln (−) λ ► × λ ^ k ► ÷ k prb ▼▼ enter enter'}}
 if(t===3){const p=ri(80,99)/100,n=ri(5,20);return{q:`1 − ${p}^${n}`,ans:1-Math.pow(p,n),hint:'先算次方，再用 1 − ans。'}}
 if(t===4){const a=ri(1,7),b=ri(a+1,9),c=ri(1,7),d=ri(c+1,11);return{q:`${a}/${b} + ${c}/${d}（答小數）`,ans:a/b+c/d,hint:'n/d 輸入分數，enter 後按 ↔ 換成小數。'}}
 if(t===5){const xs=Array.from({length:5},()=>ri(1,20));const m=xs.reduce((s,x)=>s+x,0)/5;const sx=Math.sqrt(xs.reduce((s,x)=>s+(x-m)**2,0)/4);return{q:`資料 ${xs.join(', ')} 的樣本標準差 Sx`,ans:sx,hint:'data 輸入 L1，2nd data → 1-Var Stats → CALC，看 Sx。'}}
 const r=ri(2,8)/100,n=ri(5,15);return{q:`(1 + ${r})^${n} − 1`,ans:Math.pow(1+r,n)-1,hint:'( 1 + r ) ^ n ► − 1 enter'};
}

/* ===== 各章加強練習：每章一組題型生成器（原創數字，Exam P 常用算式） ===== */
const rd=(a,b,d)=>{d=d==null?2:d;const m=Math.pow(10,d);return ri(Math.round(a*m),Math.round(b*m))/m};
const pick=a=>a[ri(0,a.length-1)];
const split=(k,tot)=>{const c=[];let left=tot;for(let i=0;i<k-1;i++){const v=ri(1,Math.max(1,left-(k-1-i)));c.push(v);left-=v}c.push(left);return c.sort(()=>Math.random()-.5)};
const f2=x=>String(Math.round(x*1e4)/1e4);
const GEN={
c01:()=>{const t=ri(0,2);
 if(t===0){const a=rd(.2,.5),b=rd(.15,.45),c=rd(.05,Math.min(a,b)*.7);return{q:`P(A) = ${a}，P(B) = ${b}，P(A∩B) = ${c}。求 P(A∪B)。`,ans:a+b-c,hint:`${a} + ${b} − ${c} enter。口訣：加單個、減重疊。`}}
 if(t===1){const a=rd(.2,.5),b=rd(.15,.45),c=rd(.05,Math.min(a,b)*.7);return{q:`P(A) = ${a}，P(B) = ${b}，P(A∩B) = ${c}。求「A、B 都沒發生」的機率。`,ans:1-(a+b-c),hint:`1 − ( ${a} + ${b} − ${c} ) enter。括號不能漏。`}}
 const ra=rd(.08,.2),rb=rd(.08,.2),rc=rd(.08,.2),rab=rd(.03,.1),rac=rd(.03,.1),rbc=rd(.03,.1),rabc=rd(.02,.06);
 const r2=x=>Math.round(x*100)/100,a=r2(ra+rab+rac+rabc),b=r2(rb+rab+rbc+rabc),c=r2(rc+rac+rbc+rabc),ab=r2(rab+rabc),ac=r2(rac+rabc),bc=r2(rbc+rabc),abc=r2(rabc);
 return{q:`P(A) = ${a}，P(B) = ${b}，P(C) = ${c}，P(A∩B) = ${ab}，P(A∩C) = ${ac}，P(B∩C) = ${bc}，P(A∩B∩C) = ${abc}。求 P(A∪B∪C)。`,ans:a+b+c-ab-ac-bc+abc,hint:'加單個、減兩兩、加三個，整串一次輸入，最後才按 enter。'}},
c02:()=>{const t=ri(0,2);
 if(t===0){const n=ri(8,30),k=ri(2,5),m=ri(6,20),j=ri(2,4);return{q:`C(${n}, ${k}) × C(${m}, ${j})`,ans:C(n,k)*C(m,j),hint:`${n} prb ▼ enter ${k}，再 × ${m} prb ▼ enter ${j}，最後 enter。`}}
 if(t===1){const [a,b,c]=[ri(1,4),ri(1,4),ri(1,4)];const n=a+b+c;return{q:`把 ${n} 個東西分成 ${a}、${b}、${c} 三堆的排列方式：${n}! / (${a}!·${b}!·${c}!)`,ans:fact(n)/(fact(a)*fact(b)*fact(c)),hint:`${n} prb ▼▼ enter ÷ ( ${a}! × ${b}! × ${c}! )，分母一定要加括號。`}}
 const a=ri(4,10),b=ri(6,14),n=ri(3,5),x=ri(1,n-1);return{q:`超幾何機率：C(${a},${x})·C(${b},${n-x}) / C(${a+b},${n})`,ans:C(a,x)*C(b,n-x)/C(a+b,n),hint:'分子兩個 nCr 相乘、分母一個 nCr；整串用括號包起來一次算。'}},
c03:()=>{const t=ri(0,2);
 if(t===0){const b=rd(.3,.7),ab=rd(.08,Math.min(.25,b*.8));return{q:`P(B) = ${b}，P(A∩B) = ${ab}。求 P(A | B)。`,ans:ab/b,hint:`${ab} ÷ ${b} enter。`}}
 if(t===1){const p=rd(.05,.3),n=ri(4,12);return{q:`每次發生機率 ${p}，連續 ${n} 次獨立。求「至少發生一次」的機率。`,ans:1-Math.pow(1-p,n),hint:`1 − ( 1 − ${p} ) ^ ${n} enter。`}}
 const p=rd(.1,.4),k=ri(2,5);return{q:`每次成功機率 ${p}，求「第 ${k} 次才第一次成功」的機率。`,ans:Math.pow(1-p,k-1)*p,hint:`( 1 − ${p} ) ^ ${k-1} × ${p} enter。`}},
c04:()=>{const w1=ri(20,50)/100,w2=ri(20,Math.round((1-w1)*100)-10)/100,w3=1-w1-w2;const r=[rd(.05,.2),rd(.1,.3),rd(.2,.5)];const num=w1*r[0],den=w1*r[0]+w2*r[1]+w3*r[2];
 return{q:`三群人比例 ${w1}、${w2}、${f2(w3)}，出險率 ${r[0]}、${r[1]}、${r[2]}。已知某人出險，他屬於第一群的機率？`,ans:num/den,hint:'先把分母（全機率）算好，sto→ x 存起來；再算分子 ÷ x。'}},
c05:()=>{const t=ri(0,1),b=ri(2,5);
 if(t===0){return{q:`密度 f(x) = c·x²，0 < x < ${b}。求常數 c（c = 3/${b}³）。`,ans:3/Math.pow(b,3),hint:`3 ÷ ${b} ^ 3 enter。`}}
 const a=rd(.2,b*.8,1);return{q:`密度 f(x) = 3x²/${b}³，0 < x < ${b}。求 P(X > ${a})（= 1 − (${a}/${b})³）。`,ans:1-Math.pow(a/b,3),hint:`1 − ( ${a} ÷ ${b} ) ^ 3 enter。`}},
c06:()=>{const t=ri(0,1);
 if(t===0){const th=ri(2,10),a=ri(1,8),s=ri(1,6);return{q:`X 是平均 ${th} 的指數分配。已知 X > ${a}，求 P(X > ${a+s} | X > ${a})（無記憶性）。`,ans:Math.exp(-s/th),hint:`2nd ln (−) ${s} ÷ ${th} enter。只和多出來的 ${s} 有關。`}}
 const L=ri(10,60),b=ri(1,L-6),a=ri(b+1,L-2);return{q:`X 在 (0, ${L}) 均勻。求 P(X > ${a} | X > ${b})。`,ans:(L-a)/(L-b),hint:`( ${L} − ${a} ) ÷ ( ${L} − ${b} ) enter。`}},
c07:()=>{const xs=[100,200,300,400],p=split(4,100).map(v=>v/100);const t=ri(0,1);
 if(t===0)return{q:`X 取 100、200、300、400，機率 ${p.join('、')}。求 E[X]。`,ans:xs.reduce((s,x,i)=>s+x*p[i],0),hint:`100 × ${p[0]} + 200 × ${p[1]} + 300 × ${p[2]} + 400 × ${p[3]} enter。或用 data + 1-Var Stats，FRQ 設成 L2。`}
 const d=150;return{q:`X 取 100、200、300、400，機率 ${p.join('、')}。免賠額 ${d}，求 E[(X − ${d})⁺]。`,ans:p[1]*50+p[2]*150+p[3]*250,hint:`只算 X > ${d} 的項：50 × ${p[1]} + 150 × ${p[2]} + 250 × ${p[3]}。`}},
c08:()=>{const p=split(4,100).map(v=>v/100);const m=p[0]+2*p[1]+3*p[2]+4*p[3],m2=p[0]+4*p[1]+9*p[2]+16*p[3];
 return{q:`X 取 1、2、3、4，機率 ${p.join('、')}。求 Var(X)。`,ans:m2-m*m,hint:'先算 E[X²]，sto→ x；再算 E[X]，平方後用 x − ans²。或用 data：FRQ 設成機率，看 σx²。'}},
c09:()=>{const th=ri(2,20)*50,p=rd(.1,.9);return{q:`X 是平均 ${th} 的指數分配，求第 ${Math.round(p*100)} 百分位（−θ·ln(1 − p)）。`,ans:-th*Math.log(1-p),hint:`(−) ${th} × ln ( 1 − ${p} ) enter。注意 ln 鍵，不是 log。`}},
c10:()=>{const n=ri(10,60),p=ri(10,90)/100;if(Math.abs((n+1)*p-Math.round((n+1)*p))<1e-9)return GEN.c10();return{q:`二項分配 n = ${n}、p = ${p}，求眾數（⌊(n + 1)p⌋，去掉小數）。`,ans:Math.floor((n+1)*p+1e-9),hint:`( ${n} + 1 ) × ${p} enter，取整數部分；若剛好是整數，眾數有兩個。`}},
c11:()=>{const a=rd(.1,.8),b=rd(.1,.8);return{q:`聯合密度 f(x, y) = 4xy，0 < x, y < 1。求 P(X > ${a}, Y > ${b}) = (1 − ${a}²)(1 − ${b}²)。`,ans:(1-a*a)*(1-b*b),hint:`( 1 − ${a} x² ) × ( 1 − ${b} x² ) enter。`}},
c12:()=>{const t=ri(0,1),a=ri(0,20),b=a+ri(6,40);if(t===0)return{q:`X 在 (${a}, ${b}) 均勻，求 Var(X)。`,ans:Math.pow(b-a,2)/12,hint:`( ${b} − ${a} ) x² ÷ 12 enter。`};
 return{q:`X 在 (${a}, ${b}) 均勻，求 E[X²] = (a² + ab + b²)/3。`,ans:(a*a+a*b+b*b)/3,hint:`( ${a} x² + ${a} × ${b} + ${b} x² ) ÷ 3 enter。`}},
c13:()=>{const a=rd(.2,.9);return{q:`f(x, y) = x + y，0 < x, y < 1。邊際 f_X(x) = x + 1/2，求 P(X < ${a}) = ${a}²/2 + ${a}/2。`,ans:a*a/2+a/2,hint:`${a} x² ÷ 2 + ${a} ÷ 2 enter。`}},
c14:()=>{const p=split(4,100).map(v=>v/100);return{q:`(X, Y) 取 (1,1)、(1,2)、(2,1)、(2,2)，機率 ${p.join('、')}。求 E[XY]。`,ans:p[0]*1+p[1]*2+p[2]*2+p[3]*4,hint:`1×${p[0]} + 2×${p[1]} + 2×${p[2]} + 4×${p[3]}，一次連著按。`}},
c15:()=>{const t=ri(0,2),ex=ri(4,10),ey=ri(3,9),cv=rd(-3,4,1),exy=ex*ey+cv;
 if(t===0)return{q:`E[XY] = ${f2(exy)}，E[X] = ${ex}，E[Y] = ${ey}。求 Cov(X, Y)。`,ans:cv,hint:`${f2(exy)} − ${ex} × ${ey} enter。`};
 const vx=ri(4,16),vy=ri(4,16);if(t===1)return{q:`Var(X) = ${vx}，Var(Y) = ${vy}，Cov(X, Y) = ${cv}。求 Var(2X − Y)。`,ans:4*vx+vy-4*cv,hint:`4 × ${vx} + ${vy} − 4 × ${cv} enter（交叉項是 2·2·(−1)·Cov）。`};
 return{q:`Var(X) = ${vx}，Var(Y) = ${vy}，Cov(X, Y) = ${cv}。求相關係數 ρ。`,ans:cv/Math.sqrt(vx*vy),hint:`${cv} ÷ 2nd x² ( ${vx} × ${vy} ) enter（√ 在 x² 上方）。`}},
c16:()=>{const x=ri(4,20),a=ri(1,x-1);return{q:`給定 X = ${x}，Y 在 (0, ${x}) 均勻。求 P(Y > ${a} | X = ${x})。`,ans:(x-a)/x,hint:`( ${x} − ${a} ) ÷ ${x} enter。`}},
c17:()=>{const t=ri(0,1),x=ri(3,18);if(t===0)return{q:`給定 X = ${x}，Y 在 (0, ${x}) 均勻。求 Var(Y | X = ${x})。`,ans:x*x/12,hint:`${x} x² ÷ 12 enter。`};
 const x2=ri(3,12);return{q:`給定 X = ${x2}，Y 在 (${x2}, ${x2+4}) 均勻。求 E[Y² | X = ${x2}] = 變異數 + 平均²。`,ans:16/12+Math.pow(x2+2,2),hint:`4 x² ÷ 12 + ( ${x2} + 2 ) x² enter。`}},
c18:()=>{const m=ri(2,9),mu=ri(100,500),v=ri(1000,9000);return{q:`N 是 Poisson（平均 ${m}），每筆賠付平均 ${mu}、變異數 ${v}，求總賠付變異數 = ${m}·${v} + ${m}·${mu}²。`,ans:m*v+m*mu*mu,hint:`${m} × ${v} + ${m} × ${mu} x² enter。Poisson 的 Var(N) = E[N]。`}},
c19:()=>{const t=ri(0,2),n=ri(8,20),p=ri(10,50)/100,k=ri(2,5);
 if(t===0)return{q:`二項 n = ${n}，p = ${p}。求 P(X = ${k})。`,ans:C(n,k)*Math.pow(p,k)*Math.pow(1-p,n-k),hint:`${n} prb ▼ enter ${k} × ${p} ^ ${k} × ( 1 − ${p} ) ^ ${n-k} enter。`};
 if(t===1)return{q:`二項 n = ${n}，p = ${p}。求 P(X ≥ 1)。`,ans:1-Math.pow(1-p,n),hint:`1 − ( 1 − ${p} ) ^ ${n} enter。`};
 const a0=Math.pow(1-p,n),a1=n*p*Math.pow(1-p,n-1);return{q:`二項 n = ${n}，p = ${p}。求 P(X ≤ 1)。`,ans:a0+a1,hint:`把 P(0)、P(1) 各算一次再相加；P(1) 的 nCr 是 ${n}。`}},
c20:()=>{const t=ri(0,1),p=ri(15,50)/100,k=ri(1,5);if(t===0)return{q:`幾何分配（從 0 數起）p = ${p}，求 P(N = ${k}) = p(1 − p)^${k}。`,ans:p*Math.pow(1-p,k),hint:`${p} × ( 1 − ${p} ) ^ ${k} enter。`};
 const r=ri(2,6);return{q:`負二項 r = ${r}，p = ${p}。求變異數 r(1 − p)/p²。`,ans:r*(1-p)/(p*p),hint:`${r} × ( 1 − ${p} ) ÷ ${p} x² enter。`}},
c21:()=>{const t=ri(0,2),l=ri(5,40)/10,k=ri(0,4);
 if(t===0)return{q:`Poisson λ = ${l}。求 P(N = ${k})。`,ans:Math.exp(-l)*Math.pow(l,k)/fact(k),hint:`2nd ln (−) ${l} ► × ${l} ^ ${k} ► ÷ ${k} prb ▼▼ enter enter。`};
 if(t===1)return{q:`Poisson λ = ${l}。求 P(N ≥ 1)。`,ans:1-Math.exp(-l),hint:`1 − 2nd ln (−) ${l} enter。`};
 return{q:`Poisson λ = ${l}。求 P(N ≤ 2) = e^(−λ)(1 + λ + λ²/2)。`,ans:Math.exp(-l)*(1+l+l*l/2),hint:`2nd ln (−) ${l} ► × ( 1 + ${l} + ${l} x² ÷ 2 ) enter。`}},
c22:()=>{const t=ri(0,2),th=ri(2,10)*100,x=ri(1,6)*100;
 if(t===0)return{q:`指數分配平均 ${th}。求 P(X > ${x})。`,ans:Math.exp(-x/th),hint:`2nd ln (−) ${x} ÷ ${th} enter。`};
 if(t===1)return{q:`損失是平均 ${th} 的指數，免賠額 ${x}。求 E[(X − ${x})⁺] = θ·e^(−d/θ)。`,ans:th*Math.exp(-x/th),hint:`${th} × 2nd ln (−) ${x} ÷ ${th} enter。`};
 const a=ri(1,5),b=ri(1,5),c=ri(1,5);return{q:`三個獨立指數，速率 ${a}、${b}、${c}。求最小值的平均 1/(速率和)。`,ans:1/(a+b+c),hint:`1 ÷ ( ${a} + ${b} + ${c} ) enter。`}},
c23:()=>{const t=ri(0,1),mu=ri(50,150),s=ri(5,25),x=mu+rd(-2.5,2.5,1)*s;if(t===0)return{q:`X ~ N(${mu}, ${s}²)。求 ${f2(x)} 對應的 z = (x − μ)/σ。`,ans:(x-mu)/s,hint:`( ${f2(x)} − ${mu} ) ÷ ${s} enter，再去表上查 Φ(z)。`};
 const n=ri(4,25);return{q:`${n} 個獨立 N(${mu}, ${s}²) 相加，總和比平均高 ${s*2}。求 z = ${s*2} ÷ (σ√n)。`,ans:s*2/(s*Math.sqrt(n)),hint:`${s*2} ÷ ( ${s} × 2nd x² ${n} ) enter。√ 在 x² 上方。`}},
c24:()=>{const mx=ri(50,100),my=ri(50,100),sx=ri(5,20),sy=ri(5,20),r=rd(.2,.9),x=mx+ri(-2,3)*sx/2;const t=ri(0,1);
 if(t===0)return{q:`二元常態：μx = ${mx}，μy = ${my}，σx = ${sx}，σy = ${sy}，ρ = ${r}。求 E[Y | X = ${f2(x)}]。`,ans:my+r*sy/sx*(x-mx),hint:`${my} + ${r} × ${sy} ÷ ${sx} × ( ${f2(x)} − ${mx} ) enter。`};
 return{q:`二元常態：σy = ${sy}，ρ = ${r}。求條件標準差 σy·√(1 − ρ²)。`,ans:sy*Math.sqrt(1-r*r),hint:`${sy} × 2nd x² ( 1 − ${r} x² ) enter。`}},
c25:()=>{const n=ri(30,200),mu=ri(5,40),s=ri(3,15),k=Math.round(n*mu+rd(.5,2,1)*s*Math.sqrt(n));return{q:`${n} 筆獨立損失，每筆平均 ${mu}、標準差 ${s}。求 P(總和 ≤ ${k}) 要查的 z = (${k} − ${n}·${mu})/(${s}√${n})。`,ans:(k-n*mu)/(s*Math.sqrt(n)),hint:`( ${k} − ${n} × ${mu} ) ÷ ( ${s} × 2nd x² ${n} ) enter。分母整個括起來。`}},
c26:()=>{const t=ri(0,2),n=ri(3,8);
 if(t===0){const L=ri(10,50),x=ri(3,L-2);return{q:`${n} 個獨立均勻 (0, ${L})，求最大值 ≤ ${x} 的機率 (x/L)^n。`,ans:Math.pow(x/L,n),hint:`( ${x} ÷ ${L} ) ^ ${n} enter。`}}
 if(t===1){const th=ri(2,9)*10;return{q:`${n} 個獨立指數（平均 ${th}），求最小值的平均 θ/n。`,ans:th/n,hint:`${th} ÷ ${n} enter。`}}
 const L=ri(10,60),k=ri(1,n);return{q:`${n} 個獨立均勻 (0, ${L})，第 ${k} 小的平均 = ${k}·${L}/(${n}+1)。`,ans:k*L/(n+1),hint:`${k} × ${L} ÷ ( ${n} + 1 ) enter。`}},
c27:()=>{const t=ri(0,1);if(t===0){const mu=ri(1,5),s2=ri(1,4),tt=rd(.1,.5,1);return{q:`X ~ N(${mu}, ${s2})。求 M(${tt}) = e^(μt + σ²t²/2)。`,ans:Math.exp(mu*tt+s2*tt*tt/2),hint:`2nd ln ( ${mu} × ${tt} + ${s2} × ${tt} x² ÷ 2 ) enter。`}}
 const p=split(3,100).map(v=>v/100);return{q:`M(t) = ${p[0]}e^t + ${p[1]}e^(2t) + ${p[2]}e^(3t)。求 E[X] = M′(0)。`,ans:p[0]+2*p[1]+3*p[2],hint:`指數前面的數字乘係數再相加：1×${p[0]} + 2×${p[1]} + 3×${p[2]}。`}},
c28:()=>{const t=ri(0,1),n=ri(3,12),p=ri(10,60)/100;if(t===0)return{q:`P(z) = (${f2(1-p)} + ${p}z)^${n}。求 P(N = 0) = P(0)。`,ans:Math.pow(1-p,n),hint:`${f2(1-p)} ^ ${n} enter。`};
 const z=rd(.2,.9,1);return{q:`P(z) = (${f2(1-p)} + ${p}z)^${n}。求 P(${z})。`,ans:Math.pow(1-p+p*z,n),hint:`( ${f2(1-p)} + ${p} × ${z} ) ^ ${n} enter。`}},
c29:()=>{const t=ri(0,1),l=ri(1,5)/2;if(t===0){const y=rd(1,9,1);return{q:`X 是速率 ${l} 的指數，Y = X²。求 Y 在 ${y} 的密度 f_X(√y)/(2√y)。`,ans:l*Math.exp(-l*Math.sqrt(y))/(2*Math.sqrt(y)),hint:`存 √y：2nd x² ${y} sto→ x；再 ${l} × 2nd ln (−) ${l} × x ► ÷ ( 2 × x )。`}}
 const a=ri(2,5),b=ri(1,6),y=ri(b+1,b+8);return{q:`X 是速率 ${l} 的指數，Y = ${a}X + ${b}。求 Y 在 ${y} 的密度 f_X((y − b)/a)/a。`,ans:l*Math.exp(-l*(y-b)/a)/a,hint:`${l} × 2nd ln (−) ${l} × ( ${y} − ${b} ) ÷ ${a} ► ÷ ${a} enter。`}},
c30:()=>{const t=ri(0,1),a=ri(1,4),b=ri(-3,3),c=ri(-3,3),d=ri(1,5);if(t===0){const J=Math.abs(a*d-b*c);if(J===0)return GEN.c30();return{q:`U、V 在單位正方形均勻。X = ${a}U ${b<0?'−':'+'} ${Math.abs(b)}V，Y = ${c<0?'−'+Math.abs(c):c}U + ${d}V。求 (X, Y) 的密度 1/|ad − bc|。`,ans:1/J,hint:`1 ÷ abs ( ${a} × ${d} − ${b} × ${c} )；abs 在 ↔ 旁的選單。或心算 |ad − bc|。`}}
 const l=ri(1,4)/2,z=ri(1,6);return{q:`X、Y 獨立，都是速率 ${l} 的指數。Z = X + Y 在 ${z} 的密度 λ²·z·e^(−λz)。`,ans:l*l*z*Math.exp(-l*z),hint:`${l} x² × ${z} × 2nd ln (−) ${l} × ${z} enter。`}}
};
const CHTIP={
c01:'三個集合的排容原理要連著按，不要中途 enter。補集永遠先算「有」再用 1 減。',
c02:'nCr 與 nPr 都在 prb 選單；多個 nCr 相乘時，每段按完數字就接 ×，最後一次 enter。',
c03:'連乘與次方比單步 enter 更快：( 1 − p ) ^ n。條件機率用「交集 ÷ 條件」。',
c04:'分母（全機率）先算好 sto→ x 存起來，分子 ÷ x。檢查：所有後驗加起來是 1。',
c05:'積分你要自己做，計算機只負責代入。把常數寫成 3 ÷ b ^ 3 之類，避免漏括號。',
c06:'無記憶性：結果只跟「多出來的長度」有關，直接算 e^(−t/θ)。',
c07:'離散期望可以用 data：L1 放數值、L2 放機率，1-Var Stats 的 FRQ 選 L2，看 x̄。',
c08:'Var = E[X²] − E[X]²。用 data 時看 σx² 才是母體變異數；Sx 是樣本版，考試通常用母體。',
c09:'指數百分位：−θ × ln(1 − p)。ln 在 log 下方，不是 log。',
c10:'眾數靠相鄰兩項的比值判斷；比值 ≥ 1 時機率還在往上升。',
c11:'長方形機率：外面括號，內部先平方再乘。結果檢查：必在 0 到 1 之間。',
c12:'均勻分配的 Var 是 (b − a)² ÷ 12；先括號再平方，不要寫成 b − a x²。',
c13:'邊際機率先寫成含 x 的式子，再代入；用 x² 鍵比 ^ 2 快。',
c14:'期望 E[g(X,Y)] 逐格相乘再加總，一次連續輸入，不用中途記答案。',
c15:'相關係數：Cov ÷ 2nd x² ( Var X × Var Y )。√ 之後要整段括起來。',
c16:'條件機率就是「剩下的長度除以總長度」，連續均勻題通常一行搞定。',
c17:'條件變異數公式優先：均勻 (a, b) 的變異數是 (b − a)² ÷ 12。',
c18:'雙重期望：先把兩塊（E[Var] 與 Var[E]）各自算好 sto→ x 與 y 暫存，最後 x + y。',
c19:'nCr 配 ^ 次方：n prb ▼ enter k × p ^ k × ( 1 − p ) ^ ( n − k )。至少一個 = 1 減沒有。',
c20:'幾何從 0 數起：p × (1 − p)^k。負二項平均與變異數有現成公式，先背熟。',
c21:'e 的次方是 2nd ln，括號內負號用 (−)。階乘在 prb ▼▼ enter。',
c22:'指數存活 e^(−x/θ)；min(X, d) 與免賠額題都靠它。θ × e^(−d/θ) 一次輸入。',
c23:'標準化：( x − μ ) ÷ σ。和的標準差 σ√n：2nd x² 是根號，整個括起來。',
c24:'條件平均：μy + ρ × σy ÷ σx × ( x − μx )。條件變異數：σy² × ( 1 − ρ² )。',
c25:'中央極限定理：( 總和 − nμ ) ÷ ( σ√n )；離散題先做連續性校正 ±0.5。',
c26:'最大值是 F 的 n 次方；最小值用存活函數的 n 次方。均勻第 k 小的平均是 k ÷ (n + 1) 乘長度。',
c27:'MGF 求動差：看指數前面的數字（M′(0) = Σ x·p）。常態 MGF 的指數是 μt + σ²t²/2。',
c28:'PGF 的 P(1) = 1、P′(1) = 平均。P(z) 代值時 z 要放進括號。',
c29:'變數變換：先寫出反函數，再乘 |dx/dy|。把 √y 先 sto→ x，之後重複使用。',
c30:'Jacobian：|ad − bc|；abs 在 ↔ 旁（math 選單）。兩變數問題先畫區域。'
};
const CHT={c01:'集合',c02:'排列組合',c03:'條件機率',c04:'貝氏定理',c05:'隨機變數',c06:'條件機率（隨機變數）',c07:'期望值',c08:'變異數',c09:'百分位數',c10:'眾數',c11:'聯合分配',c12:'均勻分配',c13:'邊際分配',c14:'聯合動差',c15:'共變異數',c16:'條件分配',c17:'條件動差',c18:'雙重期望',c19:'二項分配',c20:'負二項與幾何',c21:'卜瓦松',c22:'指數分配',c23:'常態分配',c24:'二元常態',c25:'中央極限定理',c26:'順序統計量',c27:'動差母函數',c28:'機率母函數',c29:'變數變換',c30:'兩個變數變換'};

const CSS=`
.cw{max-width:760px;margin:0 auto;padding:4px 12px 0;min-height:100%;display:flex;flex-direction:column;box-sizing:border-box}.cw>.dock{margin-top:auto}
.cw h3{font:700 16px "Libre Caslon Text","Noto Sans TC",serif;margin:6px 0 2px}
.cw .lede{color:var(--mut);margin:0 0 6px;line-height:1.4;font-size:12.5px}
.lsn{display:grid;grid-template-columns:2.2em minmax(0,1fr) auto;gap:4px 10px;align-items:center;width:100%;text-align:left;border:1px solid var(--rule);border-radius:12px;background:var(--card);color:var(--ink);padding:12px;margin:8px 0;cursor:pointer;font:inherit}
.lsn i{font-style:normal;font:700 18px "Libre Caslon Text",serif;color:var(--teal)}.lsn small{grid-column:2;color:var(--mut);font-size:13px}
.lsn .ok{color:var(--teal);font-size:13px;grid-row:1/3;grid-column:3}
.scr{background:light-dark(#dfe5d9,#20261f);border-radius:12px;padding:12px 14px;min-height:96px;font:16px/1.45 "Courier New",ui-monospace,monospace;white-space:pre-wrap;color:light-dark(#1f2a1c,#cfe0c4);border:1px solid var(--rule);margin-bottom:8px}
.say{min-height:44px;color:var(--mut);font-size:14px;margin:6px 0 10px;line-height:1.6}
.seq{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 10px}
.seq span{font-size:12px;padding:3px 8px;border-radius:6px;border:1px solid var(--rule);color:var(--mut)}
.seq span.done{background:var(--teal);color:#fff;border-color:var(--teal)}.seq span.now{border-color:var(--teal);color:var(--teal);font-weight:700}
.kp{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;background:var(--card);border:1px solid var(--rule);border-radius:16px;padding:10px}
.ky{position:relative;min-height:46px;border-radius:9px;border:1px solid var(--rule);background:var(--bg);color:var(--ink);font:600 15px Inter,sans-serif;cursor:pointer;padding:12px 2px 4px;line-height:1.1}
.ky small{position:absolute;top:2px;left:0;right:0;font-size:9px;font-weight:500;color:var(--amb);text-align:center}
.ky.num{background:var(--card)}.ky.en{background:var(--teal);color:#fff;border-color:var(--teal)}
.ky.s2{background:light-dark(#efe6d6,#2b261d);color:light-dark(#7a5a2c,#c4ab84)}
.ky.hint{box-shadow:0 0 0 3px var(--teal)}.ky.bad{animation:kb .3s;border-color:var(--red,#b0564c)}
@keyframes kb{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.cbar{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.cbar .btn{flex:1 1 140px;justify-content:center}
.chq{font:700 22px "Libre Caslon Text","Noto Sans TC",serif;margin:8px 0;line-height:1.4}
.chs{display:flex;gap:8px;margin-bottom:10px}.chs div{flex:1;border:1px solid var(--rule);border-radius:10px;padding:6px 10px;background:var(--card)}
.chs small{display:block;font-size:11px;color:var(--mut)}.chs b{font:700 18px "Libre Caslon Text",serif}
.ain{width:100%;min-height:52px;font-size:20px;padding:0 14px;border:1px solid var(--rule);border-radius:12px;background:var(--bg);color:var(--ink)}
.fb{margin:10px 0;font-weight:600;min-height:24px}.fb.ok{color:var(--teal)}.fb.no{color:var(--red,#b0564c)}
.note2{font-size:13px;color:var(--mut);margin-top:16px;line-height:1.6}
`;
let st=null,save=()=>{},root=null;
const KFN=new Set(['mode','del','prb','data','table','clear','sto','var','on','nd','up','left','right','down','tog','log','ln','pi','sin','cos','tan','pow','inv','ee','lp','rp','sq','add','sub','mul','div']);
function kcell(attr,id,l,sc,hint,bare){const cls=`ky ${id==='2nd'?'s2':id==='enter'?'en':KFN.has(id)?'fn':''} ${/^[0-9]$|^dot$|^neg$/.test(id)?'nm':''} ${hint===id?'hint':''}`;
 const b=`<button type="button" class="${cls}" ${attr}="${id}">${esc(l)}</button>`;return bare?b:`<div class="kc"><small>${esc(sc||'')}</small>${b}</div>`}
function kpHTML(attr,hint){const M=Object.fromEntries(KEYS.map(k=>[k[0],k]));const top=['2nd','mode','del'],dp=['up','left','right','down'],mid=['log','prb','data'];
 const rest=KEYS.map(k=>k[0]).filter(i=>![...top,...dp,...mid].includes(i));const c=(i,bare)=>kcell(attr,i,M[i][1],M[i][2],hint,bare);
 return `<div class="kp">${top.map(i=>c(i)).join('')}<div class="dp">${dp.map(i=>c(i,1)).join('')}</div>${mid.map(i=>c(i)).join('')}${rest.map(i=>c(i)).join('')}</div>`}
function handCls(){return {l:'hl',r:'hr'}[(st.calc||{}).hand]||''}
function handBar(){const h=(st.calc||{}).hand||'c';return `<div class="hand"><span>單手模式</span>${[['l','左手'],['c','置中'],['r','右手']].map(([k,t])=>`<button type="button" class="${h===k?'on':''}" data-hand="${k}">${t}</button>`).join('')}</div>`}
function kp(hint,lcd){return `<div class="dock">${handBar()}<div class="devw cmp ${handCls()}">${lcd?`<div data-lcd>${lcd}</div>`:''}${kpHTML('data-k',hint)}</div></div>`}
function home(){
 const done=st.calc.done||{},best=st.calc.best||{},tab=st.calc.tab||'t';
 const lsn=LESSONS.map((l,i)=>`<button class="lsn" data-l="${i}"><i>${i+1}</i><b>${sp(l.t)}</b><small>${esc(l.d)}</small><span class="ok">${done[l.id]?'已完成':''}</span></button>`).join('');
 const chs=`<button class="lsn" data-ch="keys"><i>A</i><b>按鍵速答</b><small>看題目，在畫面鍵盤按出正確順序，10 題計時。最佳：${best.keys?best.keys+' 秒':'—'}</small></button>
  <button class="lsn" data-ch="calc"><i>B</i><b>實機計算</b><small>用你的計算機算 Exam P 常見算式，輸入答案（誤差 0.5% 內算對），10 題計時。最佳：${best.calc?best.calc+' 秒':'—'}</small></button>`;
 const cgs=Object.keys(CHT).map((id,i)=>`<button class="lsn" data-cgc="${id}"><i>${i+1}</i><b>${esc(CHT[id])}</b><small>${esc(CHTIP[id].slice(0,34))}…</small><span class="ok">${best[id]?best[id]+' 秒':''}</span></button>`).join('');
 const body=tab==='t'?`<h3>教學：一步一步按</h3><p class="lede">照著提示按下畫面上的按鍵，螢幕會模擬 TI-30XS / XB MultiView 的變化。建議手邊拿實機同步按一次。</p>${lsn}`
  :tab==='c'?`<h3>計時挑戰</h3><p class="lede">兩種挑戰，都是 10 題計時，會記住最佳秒數。</p>${chs}`
  :tab==='s'?`<h3>模擬計算機</h3><p class="lede">沒有實體計算機時用這個，可以真的運算。練習題頁面也有，並且能把結果直接填入答案。</p>${devHTML(false)}`
  :`<h3>各章加強練習</h3><p class="lede">每章一組題型，都是那一章的題目最常需要算的式子。先看技巧卡，再做 8 題，答對 6 題以上算過關。</p>${cgs}`;
 root.innerHTML=`<style>${CSS}${SIMCSS}.cct{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0 4px}.cct button{min-height:46px;border:1px solid var(--rule);border-radius:12px;background:var(--card);color:var(--ink);font-weight:600;font-size:15px;cursor:pointer;box-shadow:0 1px 0 rgba(0,0,0,.04)}.cct button.on{background:var(--teal);border-color:var(--teal);color:#fff}</style><div class="cw">
  <div class="cct cct4" role="tablist">${[['t','教學'],['c','挑戰'],['g','各章練習'],['s','計算機']].map(([k,n])=>`<button type="button" role="tab" data-ct="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}</div>
  ${body}
  <p class="note2">按鍵流程依照 TI 官方說明整理；畫面為示意，實機顯示可能略有不同。考試前請確認計算機在 MathPrint、Float 預設模式。</p></div>`;
}
const sp=t=>esc(t).replace(/\^\(([^)]+)\)/g,'<sup>$1</sup>').replace(/\^(−?\d+)/g,'<sup>$1</sup>');
const GOAL={second:'算 e^1（e 的 1 次方）',ncr:'算 C(10,3)（10 取 3 的組合）',npr:'算 P(10,3)（10 取 3 的排列）',fact:'算 5!',frac:'算 3/8 + 1/6（用 n/d 分數鍵輸入），算完再切換成小數',exp:'算 e^(−0.5)',pow:'算 1 − 0.95^10：先算 0.95^10，再用 Ans 去減',sto:'把 0.3 存進 x，再算 x(1−x)',sto2:'把 x 換成 0.5，再換成 0.8，各重算一次 x(1−x)（先練第 8 課）',stat:'輸入資料 2, 4, 4, 6，算 1-Var 統計（平均、標準差）',clear:'算 5×7，改成 5×8 再 enter；最後用 ▲ 叫回上一條並 clear 清掉'};
let L=null,LB=false;
const PRE=l=>{const p=l.pre&&LESSONS.find(x=>x.id===l.pre);return p?p.steps.map(x=>x[0]):[]};
function lessonSim(keys,keep){const bak=structuredClone(DEV);
 Object.assign(DEV,{ex:'',car:0,ans:0,out:'',err:false,fresh:false,sec:false,menu:null,hist:[],hi:-1,vars:{x:0,y:0,z:0,t:0,a:0,b:0,c:0},lastVar:false,frac:false,note:'',ang:'DEG',L:[[],[],[]],scr:null,hyp:false,mix:false,off:false,pct:false,ins:false,K:null,fillOk:false});
 let h='';try{keys.forEach(k=>devKey(k));h=devLcd()}catch(e){h='<div class="lcd"><div class="ind">ERROR</div></div>'}
 if(!keep){Object.keys(DEV).forEach(k=>delete DEV[k]);Object.assign(DEV,bak)}return h}
function lesson(i){
 const l=LESSONS[i];L={i,step:0,miss:0,blind:LB};
 const draw=()=>{const s=l.steps,k=L.step;const cur=s[k];st.calc.rs=k>=s.length?null:{k:'l',i,step:k,blind:L.blind,miss:L.miss};save();
  const fin=k>=s.length;let lcd='';if(fin)lessonSim([...PRE(l),...s.map(x=>x[0])],true);else lcd=lessonSim([...PRE(l),...s.slice(0,k).map(x=>x[0])]);
  root.innerHTML=`<style>${CSS}${SIMCSS}</style><div class="cw"><h3>${sp(l.t)}</h3><p class="lede">${esc(l.d)}</p>
   <div class="lmode"><button class="btn" id="lback" aria-label="返回">返回</button><button class="btn ${L.blind?'':'pri'}" data-lm="g">引導</button><button class="btn ${L.blind?'pri':''}" data-lm="b">盲打</button>${L.blind&&!fin?`<button class="btn" data-lh="1">提示</button><span class="lmiss">錯 ${L.miss}</span>`:''}${fin?`<span class="lmiss okc">完成${L.blind?`・失誤 ${L.miss}`:''}</span>`:''}<div class="lnav"><button class="btn" data-l="${i-1}" aria-label="上一課" ${i<=0?'disabled':''}>‹</button><span class="lno">${i+1}/${LESSONS.length}</span><button class="btn ${fin?'pri':''}" data-l="${i+1}" aria-label="下一課" ${i>=LESSONS.length-1?'disabled':''}>›</button></div></div>
   <div class="stk"><div class="goal">題目：${sp(GOAL[l.id]||l.t)}</div>
   <div class="seq">${s.map((x,j)=>`<span class="${j<k?'done':''} ${(!L.blind||L.hint)&&j===k?'now':''}">${L.blind&&j>=k&&!(L.hint&&j===k)?'?':esc(keyName(x[0]))}</span>`).join('')}</div></div>
   <div class="say sayb">${k?sp(s[k-1][2]||''):(L.blind?'憑記憶按鍵，按錯會閃紅、不會前進。不知道按哪顆，點「提示」（算失誤 1 次）。':'按下發亮的按鍵開始。')}</div>
   ${fin?devHTML(true):kp(L.blind&&!L.hint?null:cur[0],lcd)}
   </div>`};
 L.draw=draw;draw();
}
let CH=null;
function chal(mode,cid){
 CH={mode,cid:cid||null,gen:cid?GEN[cid]:null,i:0,n:cid?8:10,ok:0,miss:0,t0:Date.now(),pos:0};CH.task=mode==='keys'?genKeyTask():CH.gen?CH.gen():genCalcTask();
 drawCh();
}
function chIntro(cid){
 root.innerHTML=`<style>${CSS}${SIMCSS}</style><div class="cw"><h3>${esc(CHT[cid])}：計算機加強練習</h3><div class="rc" style="background:var(--card);border:1px solid var(--rule);border-radius:14px;padding:14px 16px;line-height:1.7"><b>這章的按法技巧</b><br>${esc(CHTIP[cid])}</div>
  <p class="lede" style="margin-top:12px">接下來 8 題，用你的計算機算出結果並輸入（誤差 0.5% 內算對）。卡住可以點「看答案」，會附上按鍵提示。</p>
  <div class="cbar"><button class="btn pri" data-cgo="${cid}">開始練習</button><button class="btn" data-go="home">回列表</button></div></div>`;
}
function drawCh(){
 const c=CH;st.calc.rs=c.i>=c.n?null:{k:'ch',mode:c.mode,cid:c.cid,i:c.i,n:c.n,ok:c.ok,miss:c.miss,el:Date.now()-c.t0,pos:c.pos,task:c.task,dev:c.mode==='keys'?null:devSnap()};if(c.i<c.n)save();if(c.i>=c.n){const sec=Math.round((Date.now()-c.t0)/1000);const b=st.calc.best||(st.calc.best={});const key=c.cid||c.mode,need=c.cid?6:8;if(c.ok>=need&&(!b[key]||sec<b[key]))b[key]=sec;save();
  root.innerHTML=`<style>${CSS}${SIMCSS}</style><div class="cw"><h3>挑戰完成</h3><div class="chs"><div><small>答對</small><b>${c.ok}/${c.n}</b></div><div><small>${c.mode==='keys'?'按錯':'答錯'}</small><b>${c.miss}</b></div><div><small>秒</small><b>${sec}</b></div></div><p class="lede">${c.ok>=(c.cid?6:8)?'答對 8 題以上，成績已記錄。':'答對 8 題以上才會記錄最佳時間，再挑戰一次吧。'}</p><div class="cbar"><button class="btn" data-go="home">回列表</button><button class="btn pri" data-ch="${c.mode}">再挑戰</button></div></div>`;return}
 const head=`<div class="chs"><div><small>題目</small><b>${c.i+1}/${c.n}</b></div><div><small>答對</small><b>${c.ok}</b></div><div><small>${c.mode==='keys'?'按錯':'答錯'}</small><b>${c.miss}</b></div></div>`;
 if(c.mode==='keys'){const t=c.task;
  root.innerHTML=`<style>${CSS}${SIMCSS}</style><div class="cw"><div class="stk">${head}<div class="chq cq">${esc(t.q)}</div><div class="scr">${esc(t.keys.slice(0,c.pos).map(keyName).join(' '))||'□'}</div>
   <div class="seq">${t.keys.map((x,j)=>`<span class="${j<c.pos?'done':''}">${j<c.pos?esc(keyName(x)):'?'}</span>`).join('')}</div></div>${kp(c.showHint?(t.keys[c.pos].startsWith('2nd+')&&!c.half?'2nd':t.keys[c.pos].replace('2nd+','')):null)}
   <div class="cbar"><button class="btn" data-hint="1">提示下一鍵</button><button class="btn" data-go="home">結束</button></div></div>`;
 }else{const t=c.task;
  root.innerHTML=`<style>${CSS}${SIMCSS}</style><div class="cw"><div class="stk"><div class="mini">題目 ${c.i+1}/${c.n}　答對 ${c.ok}　答錯 ${c.miss}</div><div class="chq cq">${esc(t.q)}</div>
   <form data-f="1"><input class="ain" readonly inputmode="none" autocomplete="off" placeholder="按 enter 填入答案" aria-label="答案"><button class="btn pri">送出</button><button class="btn" type="button" data-skip="1">看答案</button></form>
   <div class="fb" data-fb></div><div class="note2" data-hint2 hidden>按法提示：${esc(t.hint)}</div></div>${devHTML(true)}<div class="cbar"><button class="btn" data-go="home">結束</button></div></div>`;
 }
}
function nextTask(){DEV.scr=null;DEV.menu=null;DEV.sec=false;DEV.ex="";DEV.car=0;DEV.out="";DEV.fresh=false;DEV.err=false;CH.i++;CH.pos=0;CH.half=false;CH.showHint=false;CH.task=CH.mode==='keys'?genKeyTask():CH.gen?CH.gen():genCalcTask();drawCh()}
function press(id,btn){
 if(L&&!CH){const l=LESSONS[L.i];const want=l.steps[L.step]&&l.steps[L.step][0];if(!want)return;
  if(id===want){L.hint=false;L.step++;if(L.step>=l.steps.length){(st.calc.done||(st.calc.done={}))[l.id]=1;if(L.blind)(st.calc.blind||(st.calc.blind={}))[l.id]=Math.min(L.miss,(st.calc.blind||{})[l.id]??99);save()}L.draw()}else{if(L.blind){L.miss++;const m=root.querySelector('.lmiss');if(m)m.textContent='失誤 '+L.miss}btn.classList.add('bad');setTimeout(()=>btn.classList.remove('bad'),350)}return}
 if(CH&&CH.mode==='keys'){const t=CH.task,want=t.keys[CH.pos];let ok=false;
  if(want.startsWith('2nd+')){if(!CH.half&&id==='2nd'){CH.half=true;btn.classList.add('hint');setTimeout(()=>btn.classList.remove('hint'),200);return}if(CH.half&&id===want.slice(4))ok=true}else ok=id===want;
  if(ok){CH.pos++;CH.half=false;CH.showHint=false;if(CH.pos>=t.keys.length){CH.ok++;drawCh();setTimeout(nextTask,500)}else drawCh()}
  else{CH.miss++;CH.half=false;btn.classList.add('bad');setTimeout(()=>btn.classList.remove('bad'),350)}}
}
/* 模擬計算機：TI-30XS MultiView 風格，可實際運算（prb 選單、2nd、Ans、sto→、↔ 分數切換、算式歷史） */
const SIMCSS=`.lcd{background:#cdd6c0;color:#1c2418;border-radius:8px;border:3px solid #1b1f22;padding:6px 10px;min-height:98px;display:flex;flex-direction:column;justify-content:space-between;font-family:"Courier New",ui-monospace,monospace;box-shadow:inset 0 2px 5px rgba(0,0,0,.25)}
.lcd .ind{font-size:11px;font-weight:700;min-height:14px;letter-spacing:.06em}.lcd .l1{font-size:17px;line-height:1.35;overflow-x:auto;white-space:pre;min-height:46px}.lcd .l1 u{text-decoration:none;border-left:2px solid #1c2418;margin-left:-1px;animation:cur 1s steps(2) infinite}
@keyframes cur{50%{border-color:transparent}}.lcd .l2{font-size:24px;font-weight:700;text-align:right;overflow-x:auto;white-space:nowrap;min-height:30px}.lcd .l2.err{font-size:15px}.lcd .mn{font-size:16px;line-height:1.5;white-space:pre}
.devw{background:linear-gradient(#2f8aa0,#226a7f);border:4px solid #e8edee;border-radius:24px;padding:12px 10px 14px;margin:12px 0;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.devw .brand{display:flex;justify-content:space-between;color:#fff;font:700 12px Inter,sans-serif;letter-spacing:.08em;margin:0 4px 8px}
.devw .kp{background:transparent;border:0;padding:0;gap:7px 6px;margin-top:10px}
.devw .kc{display:flex;flex-direction:column;min-width:0}.devw .kc small{font:600 9.5px Inter,sans-serif;color:#c8ec6c;text-align:center;min-height:12px;white-space:nowrap;overflow:hidden}
.devw .ky{min-height:40px;padding:0 1px;border:0;border-bottom:3px solid #17414f;border-radius:999px;background:#1c5a6d;color:#fff;font:700 14px Inter,sans-serif}
.devw .ky.nm{background:#f4f6f6;color:#17262c;border-bottom-color:#8fa1a7}.devw .ky.s2{background:#a9d65a;border-bottom-color:#76a02f;color:#1d2c08}.devw .ky.en{background:#d3e6ea;border-bottom-color:#5f8c99;color:#12303a}
.devw .ky{transition:transform .09s ease-out,border-bottom-width .14s,filter .14s,box-shadow .14s;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none}
.devw .ky:active,.devw .ky.prs{transform:translateY(3px);border-bottom-width:1px;filter:brightness(.86);box-shadow:inset 0 2px 5px rgba(0,0,0,.4)}
.devw .ky.s2.lit{box-shadow:0 0 0 3px #eaffb8,0 0 14px #a9d65a;filter:brightness(1.08)}.devw .ky.hint{box-shadow:0 0 0 3px #ffd54a}
.devw .ky[data-dk=tog],.devw .ky[data-k=tog]{font-size:0!important;display:flex;align-items:center;justify-content:center;gap:7px}
.devw .ky[data-dk=tog]::before,.devw .ky[data-dk=tog]::after,.devw .ky[data-k=tog]::before,.devw .ky[data-k=tog]::after{content:'';border:6px solid transparent}
.devw .ky[data-dk=tog]::before,.devw .ky[data-k=tog]::before{border-width:6px 9px 6px 0;border-right-color:#fff}.devw .ky[data-dk=tog]::after,.devw .ky[data-k=tog]::after{border-width:6px 0 6px 9px;border-left-color:#fff}
.devw.cmp .ky[data-dk=tog]::before,.devw.cmp .ky[data-k=tog]::before{border-width:5px 7px 5px 0}.devw.cmp .ky[data-dk=tog]::after,.devw.cmp .ky[data-k=tog]::after{border-width:5px 0 5px 7px}
.devw .dp{grid-column:4/6;grid-row:1/3;place-self:center;width:92px;height:92px;position:relative;border-radius:50%;background:radial-gradient(#556a73 0 24%,#2b3b42 25%);border:2px solid #1c272c;overflow:hidden}
.devw .dp .ky{position:absolute;inset:0;min-height:0;width:100%;height:100%;padding:0;border:0;border-radius:0;background:transparent;font-size:0;color:transparent;box-shadow:none}
.devw .dp .ky:active,.devw .dp .ky.prs{transform:none;filter:none;box-shadow:none;background:rgba(255,255,255,.24)}
.devw .dp .ky::after{content:"";position:absolute;width:0;height:0;border:8px solid transparent}
.devw .dp [data-dk=up],.devw .dp [data-k=up]{clip-path:polygon(0 0,100% 0,50% 50%)}.devw .dp [data-dk=up]::after,.devw .dp [data-k=up]::after{border-width:0 8px 13px;border-bottom-color:#f0f5f6;left:calc(50% - 8px);top:10%}
.devw .dp [data-dk=down],.devw .dp [data-k=down]{clip-path:polygon(0 100%,100% 100%,50% 50%)}.devw .dp [data-dk=down]::after,.devw .dp [data-k=down]::after{border-width:13px 8px 0;border-top-color:#f0f5f6;left:calc(50% - 8px);bottom:10%}
.devw .dp [data-dk=left],.devw .dp [data-k=left]{clip-path:polygon(0 0,0 100%,50% 50%)}.devw .dp [data-dk=left]::after,.devw .dp [data-k=left]::after{border-width:8px 13px 8px 0;border-right-color:#f0f5f6;top:calc(50% - 8px);left:10%}
.devw .dp [data-dk=right],.devw .dp [data-k=right]{clip-path:polygon(100% 0,100% 100%,50% 50%)}.devw .dp [data-dk=right]::after,.devw .dp [data-k=right]::after{border-width:8px 0 8px 13px;border-left-color:#f0f5f6;top:calc(50% - 8px);right:10%}
.devw .dp .ky.hint{box-shadow:inset 0 0 0 40px rgba(255,213,74,.35)}
.sim .sf,.devw .sf{display:flex;gap:8px;margin-top:8px}
.stk{position:sticky;top:0;z-index:6;background:var(--bg);padding:6px 0 8px;border-bottom:1px solid var(--rule);margin:0 -2px}
.stk .mini{font-size:12.5px;color:var(--mut);margin-bottom:2px}.stk .chq.cq{font-size:17px;line-height:1.5;margin:2px 0 6px}.stk .chs{margin:0 0 4px}.stk .chs>div{padding:4px 8px}.stk .chs b{font-size:16px}.stk .scr{min-height:44px;padding:6px 10px;font-size:14px}.stk .seq{margin:4px 0 0}.stk .say{margin:4px 0 0;font-size:14px;min-height:20px}.sayb{margin:10px 2px 0;font-size:15px;line-height:1.5;color:var(--ink);min-height:44px}.stk .seq span{font-size:12px;padding:3px 8px}
.stk form{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:6px;margin:0}.stk .ain{min-width:0;font-size:18px;padding:8px 10px}.stk form .btn{min-height:44px;padding:0 12px}
.stk .fb{margin:6px 0 0;font-size:14px;min-height:0}.stk .fb:empty{display:none}.stk .note2{margin:4px 0 0}
.devw.cmp{padding:8px 8px 10px;margin:8px 0;border-radius:16px}.devw.cmp .brand{display:none}.devw.cmp .lcd{min-height:84px;box-sizing:border-box;padding:3px 8px}.devw.cmp .lcd .ind{min-height:11px;font-size:10px}.devw.cmp .lcd .l1{font-size:14px;min-height:22px;line-height:1.3}.devw.cmp .lcd .l2{font-size:19px;min-height:24px}.devw.cmp .mn{font-size:13px}
.devw.cmp .kp{gap:2px 5px;margin-top:4px}.devw.cmp .kc small{font-size:7.5px;min-height:8px}.devw.cmp .ky{min-height:26px;font-size:12px;border-bottom-width:2px}.devw.cmp .dp{width:84px;height:84px}.devw.cmp .kc:nth-child(-n+3) .ky,.devw.cmp .kc:nth-child(n+5):nth-child(-n+7) .ky{min-height:33px}.devw.cmp{border-width:3px}
.lcd .l1 u.ov{border-left:0;margin:0;border-bottom:2px solid #1c2418;animation:cur 1s steps(2) infinite}
.lcdw .lcd{min-height:78px;padding:4px 10px}.lcdw .lcd .l1{font-size:16px;min-height:26px}.lcdw .lcd .l2{font-size:21px;min-height:26px}.lcdw .lcd .mn{font-size:14px}.lcdw .lcd .ind{font-size:10px}
.stk .goal{font-weight:700;font-size:14.5px;line-height:1.4;margin:0 0 6px}
sup{font-size:.68em;line-height:0;vertical-align:super;margin-left:1px}
.fin{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0 0}.fin .ok{font-weight:700;color:var(--teal);font-size:13px;margin-right:2px}.fin .btn{min-height:32px;padding:0 11px;font-size:13px}.fin .fh{flex-basis:100%;font-size:12px;color:var(--mut)}
.lnav{display:flex;gap:6px;align-items:center;margin-left:auto}.lnav .btn{min-height:32px;min-width:34px;padding:0 8px;font-size:16px}.lnav .btn:disabled{opacity:.35}.lno{font-size:13px;color:var(--mut)}
.lmode .okc{color:var(--teal);font-weight:700}.lmode .nx{min-height:32px;padding:0 12px;font-size:13px;margin-left:6px}
.lmode{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:0 0 4px}.lmode .btn{min-height:32px;padding:0 9px;font-size:13px}.lmiss{font-size:13px;color:var(--mut)}
.dock{position:sticky;bottom:0;z-index:7;background:var(--bg);padding:0 0 6px;margin-top:6px;border-top:1px solid var(--rule)}.dock .devw{margin:4px 0 0}
.hand{display:flex;gap:6px;align-items:center;justify-content:flex-end;margin:4px 0 0;font-size:12px;color:var(--mut)}.hand span{margin-right:2px}.hand button{min-height:26px;padding:0 10px;border-radius:999px;border:1px solid var(--rule);background:transparent;color:var(--ink);font-weight:600;font-size:12px;font-family:inherit}.hand button.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.devw.hl,.devw.hr{width:80%}.devw.hl{margin-left:0;margin-right:auto}.devw.hr{margin-left:auto;margin-right:0}
.devw.hl .ky,.devw.hr .ky{font-size:11px}.devw.hl .kc small,.devw.hr .kc small{font-size:7.5px}.devw.hl .dp,.devw.hr .dp{width:76px;height:76px}.devw.hl .lcd .l1,.devw.hr .lcd .l1{font-size:13px}.devw.hl .lcd .l2,.devw.hr .lcd .l2{font-size:17px}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 3px;line-height:1.15}.fr .nu{border-bottom:1.5px solid currentColor;padding:0 3px}.fr .de{padding:0 3px}.ph{display:inline-block;width:.65em;height:.9em;border:1px dashed currentColor;opacity:.55;vertical-align:middle;box-sizing:border-box}
.cct4{grid-template-columns:repeat(4,minmax(0,1fr))!important}.cct4 button{font-size:14px!important}`;
const DEV={ex:'',car:0,ans:0,out:'',err:false,fresh:false,sec:false,menu:null,hist:[],hi:-1,vars:{x:0,y:0,z:0,t:0,a:0,b:0,c:0},lastVar:false,frac:false,note:'',ang:'DEG',L:[[],[],[]],scr:null,hyp:false,mix:false,off:false,ct:0,pct:false,ins:false,K:null};
const VLET=['x','y','z','t','a','b','c'];
const DKEY={
 '0':'0','1':'1','2':'2','3':'3','4':'4','5':'5','6':'6','7':'7','8':'8','9':'9',dot:'.',add:'+',sub:'−',mul:'×',div:'÷',lp:'(',rp:')',pow:'^',sq:'^2',inv:'^(−1)',neg:'−',pi:'π',ln:'ln(',log:'log(',ee:'E',sto:'→',sin:'sin(',cos:'cos(',tan:'tan('};
const DSEC={ln:'e^(',log:'10^(',sq:'√(',neg:'Ans',sin:'sin⁻¹(',cos:'cos⁻¹(',tan:'tan⁻¹(',lp:'%',rp:'▸%',pow:'ˣ√',dot:',',nd:'⟦¦⁄⟧'};
const OPSTART=new Set(['+','−','×','÷','^','^2','^(−1)','ˣ√']);
function simEval(src){
 let s=src.replace(/\s+/g,'');s=s.replace(/(\d+\.?\d*)°(?:(\d+\.?\d*)′)?(?:(\d+\.?\d*)″)?/g,(m,d,mi,se)=>'(('+d+')+('+(mi||0)+')÷60+('+(se||0)+')÷3600)°');for(let g=0;g<40&&/[⟨⟩⟦⟧¦⁄]/.test(s);g++)s=s.replace(/⟨([^⟨⟩⟦⟧¦⁄]*)⁄([^⟨⟩⟦⟧¦⁄]*)⟩/g,'(($1)÷($2))').replace(/⟦([^⟨⟩⟦⟧¦⁄]*)¦([^⟨⟩⟦⟧¦⁄]*)⁄([^⟨⟩⟦⟧¦⁄]*)⟧/g,'(($1)+($2)÷($3))');const o=(s.match(/\(/g)||[]).length-(s.match(/\)/g)||[]).length;if(o>0)s+=')'.repeat(o);
 const T=[];let i=0;
 while(i<s.length){const r=s.slice(i);let m;
  if(m=r.match(/^(?:\d+\.?\d*|\.\d+)(?:E[+−-]?\d+)?/)){T.push({t:'n',v:parseFloat(m[0].replace('−','-'))});i+=m[0].length;continue}
  if(r.startsWith('nCr')){T.push({t:'o',v:'nCr'});i+=3;continue}if(r.startsWith('nPr')){T.push({t:'o',v:'nPr'});i+=3;continue}
  if(r.startsWith('rand')&&!r.startsWith('randint')){T.push({t:'n',v:Math.random()});i+=4;continue}
  if(r.startsWith('▸%')){T.push({t:'o',v:'▸%'});i+=2;continue}
  if(r.startsWith('ˣ√')){T.push({t:'o',v:'ˣ√'});i+=2;continue}
  if(r.startsWith('Ans')){T.push({t:'n',v:DEV.ans});i+=3;continue}
  {const tm=r.match(/^(sinh⁻¹|cosh⁻¹|tanh⁻¹|sinh|cosh|tanh|sin⁻¹|cos⁻¹|tan⁻¹|sin|cos|tan|randint)\(/);if(tm){T.push({t:'f',v:tm[1]});i+=tm[0].length;continue}}
  if(r.startsWith('π')){T.push({t:'n',v:Math.PI});i++;continue}
  if(r.startsWith('e^(')){T.push({t:'f',v:'exp'});i+=3;continue}
  if(r.startsWith('ln(')){T.push({t:'f',v:'ln'});i+=3;continue}
  if(r.startsWith('log(')){T.push({t:'f',v:'log'});i+=4;continue}
  if(r.startsWith('√(')){T.push({t:'f',v:'sqrt'});i+=2;continue}
  if(r[0]==='e'){T.push({t:'n',v:Math.E});i++;continue}
  if(VLET.includes(r[0])){T.push({t:'n',v:DEV.vars[r[0]]});i++;continue}
  const c=r[0];if('+−-×÷*/^!%(),°ʳ'.includes(c)){T.push({t:'o',v:c==='-'?'−':c==='*'?'×':c==='/'?'÷':c});i++;continue}
  throw new Error('syntax')}
 let p=0;const pk=()=>T[p],nx=()=>T[p++];
 const isOp=v=>pk()&&pk().t==='o'&&pk().v===v;
 const fact=n=>{if(n<0||Math.abs(n-Math.round(n))>1e-9||n>69)throw new Error('domain');let r=1;for(let k=2;k<=Math.round(n);k++)r*=k;return r};
 function atom(){const t=nx();if(!t)throw new Error('syntax');
  if(t.t==='n')return t.v;
  if(t.t==='f'&&t.v==='randint'){const a=expr();if(!isOp(','))throw new Error('syntax');nx();const b=expr();if(!isOp(')'))throw new Error('syntax');nx();const lo=Math.round(a),hi=Math.round(b);if(hi<lo)throw new Error('domain');return lo+Math.floor(Math.random()*(hi-lo+1))}
  if(t.t==='f'){const v=expr();if(!isOp(')'))throw new Error('syntax');nx();
   if(t.v==='exp')return Math.exp(v);if(t.v==='ln'){if(v<=0)throw new Error('domain');return Math.log(v)}if(t.v==='log'){if(v<=0)throw new Error('domain');return Math.log10(v)}if(t.v==='sqrt'){if(v<0)throw new Error('domain');return Math.sqrt(v)}
   {const Dg=DEV.ang==='DEG',rad=x=>Dg?x*Math.PI/180:x,deg=x=>Dg?x*180/Math.PI:x,z=x=>Math.abs(x)<1e-12?0:x;
    if(t.v==='sin')return z(Math.sin(rad(v)));if(t.v==='cos')return z(Math.cos(rad(v)));
    if(t.v==='tan'){const c=Math.cos(rad(v));if(Math.abs(c)<1e-12)throw new Error('domain');return z(Math.sin(rad(v)))/c}
    if(t.v==='sin⁻¹'||t.v==='cos⁻¹'){if(Math.abs(v)>1)throw new Error('domain');return z(deg(t.v==='sin⁻¹'?Math.asin(v):Math.acos(v)))}
    if(t.v==='tan⁻¹')return z(deg(Math.atan(v)));
    if(t.v==='sinh')return Math.sinh(v);if(t.v==='cosh')return Math.cosh(v);if(t.v==='tanh')return Math.tanh(v);if(t.v==='sinh⁻¹')return Math.asinh(v);
    if(t.v==='cosh⁻¹'){if(v<1)throw new Error('domain');return Math.acosh(v)}if(t.v==='tanh⁻¹'){if(Math.abs(v)>=1)throw new Error('domain');return Math.atanh(v)}}}
  if(t.t==='o'&&t.v==='('){const v=expr();if(!isOp(')'))throw new Error('syntax');nx();return v}
  throw new Error('syntax')}
 function post(){let v=atom();while(isOp('!')||isOp('%')||isOp('°')||isOp('ʳ')||isOp('▸%')){const o=nx().v;if(o==='▸%'){DEV.pct=true;v=v*100;continue}v=o==='!'?fact(v):o==='%'?v/100:o==='°'?(DEV.ang==='RAD'?v*Math.PI/180:v):(DEV.ang==='DEG'?v*180/Math.PI:v)}return v}
 function pw(){const b=post();if(isOp('ˣ√')){nx();const r=post();if(b===0)throw new Error('domain');if(r<0){if(Number.isInteger(b)&&Math.abs(b)%2===1)return -Math.pow(-r,1/b);throw new Error('domain')}return b===3?Math.cbrt(r):Math.pow(r,1/b)}if(isOp('^')){nx();const e=unary();return Math.pow(b,e)}return b}
 function unary(){if(isOp('−')){nx();return -unary()}if(isOp('+')){nx();return unary()}return pw()}
 function perm(){let v=unary();while(pk()&&pk().t==='o'&&(pk().v==='nCr'||pk().v==='nPr')){const op=nx().v;const r=unary();const n=v;if(n<0||r<0||r>n||Math.abs(n-Math.round(n))>1e-9||Math.abs(r-Math.round(r))>1e-9)throw new Error('domain');let a=1;const nn=Math.round(n),rr=Math.round(r);if(op==='nPr'){for(let k=0;k<rr;k++)a*=(nn-k)}else{const q=Math.min(rr,nn-rr);for(let k=1;k<=q;k++)a=a*(nn-q+k)/k}v=a}return v}
 function term(){let v=perm();for(;;){const t=pk();if(!t)break;if(t.t==='o'&&(t.v==='×'||t.v==='÷')){nx();const r=perm();if(t.v==='÷'&&r===0)throw new Error('div0');v=t.v==='×'?v*r:v/r}else if(t.t==='n'||t.t==='f'||(t.t==='o'&&t.v==='(')){v*=perm()}else break}return v}
 function expr(){let v=term();while(pk()&&pk().t==='o'&&(pk().v==='+'||pk().v==='−')){const o=nx().v;const r=term();v=o==='+'?v+r:v-r}return v}
 const v=expr();if(p<T.length)throw new Error('syntax');if(!isFinite(v))throw new Error('domain');return v}
function simFmt(v){if(v===0)return '0';const a=Math.abs(v);if(a>=1e10||a<1e-9)return v.toExponential(6).replace(/\.?0+e/,'e').replace('e+','E').replace('e','E').replace('-','−');return parseFloat(v.toPrecision(10)).toString().replace('-','−')}
function toFrac(v){const neg=v<0;let x=Math.abs(v),h1=1,h0=0,k1=0,k0=1,b=x;for(let i=0;i<20;i++){const a=Math.floor(b);const h=a*h1+h0,k=a*k1+k0;h0=h1;h1=h;k0=k1;k1=k;if(k1>9999)return null;if(Math.abs(x-h1/k1)<1e-10)return (neg?'−':'')+(k1===1?String(h1):h1+'/'+k1);b=1/(b-a);if(!isFinite(b))break}return null}
const PH='<i class="ph"></i>';
function exHTML(e,c){const ov=!DEV.ins&&c<e.length&&!/[⟨⟩⟦⟧¦⁄]/.test(e[c]);let cl=false;const s=e.slice(0,c)+'\u0001'+e.slice(c);const st=[{k:'t',p:['','',''],s:0}];
 const add=h=>{const f=st[st.length-1];f.p[f.s]+=h};
 const fr=(n,d)=>`<span class="fr"><span class="nu">${n||PH}</span><span class="de">${d||PH}</span></span>`;
 const mk=f=>f.k==='m'?(f.p[0]||'')+fr(f.p[1],f.p[2]):fr(f.p[0],f.p[1]);
 for(const ch of s){if(ch==='\u0001'){if(ov){add('<u class="ov">');cl=true}else add('<u></u>')}else if(cl&&!'⟨⟩⟦⟧¦⁄'.includes(ch)){add(esc(ch)+'</u>');cl=false}else if(ch==='⟨')st.push({k:'f',p:['','',''],s:0});else if(ch==='⟦')st.push({k:'m',p:['','',''],s:0});else if(ch==='⁄'||ch==='¦')st[st.length-1].s++;else if(ch==='⟩'||ch==='⟧'){if(st.length>1)add(mk(st.pop()))}else add(esc(ch))}
 while(st.length>1)add(mk(st.pop()));return st[0].p[0]}
function tblRow(S,i){const x=S.s+i*S.p;const k=DEV.vars.x;DEV.vars.x=x;let y;try{y=simEval(S.f)}catch(e){y=null}DEV.vars.x=k;return [x,y]}
const fm=v=>v==null||!isFinite(v)?'ERROR':simFmt(v);
const MENUS={rcl:{it:[]},prb:{it:['nPr','nCr','!','rand','randint(']},ang:{it:['°','′','″','ʳ','▸DMS']}};
const LN=['L1','L2','L3'];
const nrows=()=>Math.max(0,...DEV.L.map(c=>c.length));
function scrText(S){
 if(S.t==='mode')return `MODE 角度單位\n${S.sel===0?'▸':' '}DEG    ${S.sel===1?'▸':' '}RAD\n左右鍵選擇　enter 確定`;
 if(S.t==='stm'){const it=['1-VAR STATS','2-VAR STATS','CLRDATA'];return 'STAT 統計\n'+it.map((t,i)=>`${S.sel===i?'▸':' '}${i+1}:${t}`).join('\n')}
 if(S.t==='sup')return (S.two?'':'1-VAR\n')+S.F.map((f,i)=>`${S.f===i?'▸':' '}${f.n.padEnd(6)}${S.f===i?'◄':' '}${f.o[f.v]}${S.f===i?'►':' '}`).join('\n');
 if(S.t==='str'){const n=S.L.length,st=Math.max(0,Math.min(S.i-1,n-3));return S.L.slice(st,st+3).map((r,k)=>`${st+k===S.i?'▸':' '}${r[0]}=${fm(r[1])}`).join('\n')}
 if(S.t==='data'){const st=Math.max(0,S.r-1);let o=' '+LN.map(x=>x.padEnd(10)).join('');for(let k=st;k<st+2;k++){o+='\n'+String(k+1);for(let c=0;c<3;c++){const cur=k===S.r&&c===S.c;const v=DEV.L[c][k];let tx=cur&&S.buf!==''?S.buf.replace('-','−'):v==null?'':simFmt(v);tx=cur?`[${tx}]`:tx;o+=tx.padEnd(10)}}return o}
 if(S.t==='tbl'){let o='   x          f(x)';for(let k=S.r;k<S.r+2;k++){const [x,y]=tblRow(S,k);o+=`\n${String(simFmt(x)).padEnd(12)}${fm(y)}`}return o}
 return ''}
function devLcd(){const h=devLcd0();return h.replace('<div class="lcd">',`<div class="lcd" style="filter:contrast(${1+DEV.ct*.18}) brightness(${1-DEV.ct*.05})">`)}
function devLcd0(){
 if(DEV.off)return '<div class="lcd"><div class="ind">OFF　按任一鍵開機</div></div>';
 if(DEV.menu){const M=MENUS[DEV.menu.k],n=M.it.length,sel=DEV.menu.sel,st=Math.max(0,Math.min(sel-1,n-3));return `<div class="lcd"><div class="ind">${{ang:'ANGLE',rcl:'RECALL',prb:'PRB'}[DEV.menu.k]}</div><div class="mn">${esc(M.it.slice(st,st+3).map((t,i)=>(st+i===sel?'▸':' ')+(st+i+1)+':'+t).join('\n'))}</div><div class="l2"></div></div>`}
 const S=DEV.scr;
 if(S&&(S.t!=='tbl'||S.st===3))return `<div class="lcd"><div class="ind">${DEV.ang}${DEV.note?'　'+esc(DEV.note):''}</div><div class="mn">${esc(scrText(S))}</div></div>`;
 const lab=S&&S.t==='tbl'?['f(x)=','Start=','Step='][S.st]+' ':'';
 const e=DEV.ex,c=DEV.car;const shown=exHTML(e,c);
 return `<div class="lcd"><div class="ind">${DEV.ang} ${DEV.sec?'2ND ':''}${DEV.hyp?'HYP ':''}${DEV.ins?'INS ':''}${DEV.K?'K ':''}${esc(lab)}${DEV.note?'　'+esc(DEV.note):''}</div><div class="l1" data-sex>${shown}</div><div class="l2 ${DEV.err?'err':''}" data-srs>${esc(DEV.frac&&DEV.out&&!DEV.err?fracTxt():DEV.out)}</div></div>`}
function fracTxt(){const f=toFrac(DEV.ans);if(!f)return DEV.out;if(!DEV.mix)return f;const m=f.match(/^(−?)(\d+)\/(\d+)$/);if(!m)return f;const p=+m[2],q=+m[3];if(p<q)return f;const w=Math.floor(p/q),r=p%q;return m[1]+w+(r?' '+r+'/'+q:'')}
function dmsTxt(v){const sg=v<0?'−':'',a=Math.abs(v);let d=Math.floor(a),m=Math.floor((a-d)*60),sc=Math.round(((a-d)*60-m)*60*100)/100;if(sc>=60){sc-=60;m++}if(m>=60){m-=60;d++}return `${sg}${d}°${m}′${sc}″`}
function devMenuPick(k,i){
 if(k==='ang'&&i===4){if(DEV.out&&!DEV.err&&isFinite(DEV.ans)){DEV.out=dmsTxt(DEV.ans);DEV.frac=false}return}
 const T=k==='prb'?[' nPr ',' nCr ','!','rand','randint(']:k==='rcl'?VLET.map(v=>simFmt(DEV.vars[v])):['°','′','″','ʳ'];const t=T[i];
 if(DEV.fresh){DEV.fresh=false;if(/^( n|!|°|′|″|ʳ)/.test(t)){DEV.ex='Ans';DEV.car=3}else{DEV.ex='';DEV.car=0}DEV.out='';DEV.err=false}
 devIns(t)}
function statCalc(S){
 const col=v=>DEV.L[v],g=S.F.map(f=>f.v);let X=[],Y=[],W=[];
 const fi=S.two?g[2]:g[1];const frq=fi>0?col(fi-1):null;const xi=g[0],yi=S.two?g[1]:-1;
 const R=nrows();for(let i=0;i<R;i++){const x=col(xi)[i],y=S.two?col(yi)[i]:0,w=frq?frq[i]:1;if(!isFinite(x)||x==null||(S.two&&(y==null||!isFinite(y)))||w==null||!isFinite(w)||w<=0)continue;X.push(x);Y.push(y);W.push(w)}
 let n=0,sx=0,sxx=0,sy=0,syy=0,sxy=0;X.forEach((x,i)=>{const w=W[i],y=Y[i];n+=w;sx+=w*x;sxx+=w*x*x;sy+=w*y;syy+=w*y*y;sxy+=w*x*y});
 if(!n){DEV.scr=null;DEV.out='ERROR: NO DATA';DEV.err=true;return}
 const mx=sx/n;let ssx=0;X.forEach((x,i)=>{ssx+=W[i]*(x-mx)*(x-mx)});const Sx=n>1?Math.sqrt(ssx/(n-1)):NaN,sgx=Math.sqrt(ssx/n);
 if(!S.two){const ex=[];X.forEach((x,i)=>{for(let k=0;k<Math.round(W[i]);k++)ex.push(x)});ex.sort((a,b)=>a-b);const N=ex.length;const med=a=>{const m=a.length;return m?(m%2?a[(m-1)/2]:(a[m/2-1]+a[m/2])/2):NaN};
  DEV.scr={t:'str',i:0,L:[['n',n],['x̄',mx],['Sx',Sx],['σx',sgx],['Σx',sx],['Σx²',sxx],['minX',ex[0]],['Q1',med(ex.slice(0,Math.floor(N/2)))],['Med',med(ex)],['Q3',med(ex.slice(Math.ceil(N/2)))],['maxX',ex[N-1]]]};return}
 const my=sy/n;let ssy=0;X.forEach((x,i)=>{ssy+=W[i]*(Y[i]-my)*(Y[i]-my)});const Sy=n>1?Math.sqrt(ssy/(n-1)):NaN,sgy=Math.sqrt(ssy/n);
 const dn=n*sxx-sx*sx,a=(n*sxy-sx*sy)/dn,b=my-a*mx,r=(n*sxy-sx*sy)/Math.sqrt(dn*(n*syy-sy*sy));
 DEV.scr={t:'str',i:0,L:[['n',n],['x̄',mx],['Sx',Sx],['σx',sgx],['ȳ',my],['Sy',Sy],['σy',sgy],['Σx',sx],['Σx²',sxx],['Σy',sy],['Σy²',syy],['Σxy',sxy],['a',a],['b',b],['r',r]]}}
function fracMove(d){const e=DEV.ex,c=DEV.car,op='⟨⟦',cl='⟩⟧',sp='⁄¦';
 if(d>0){let dp=0;for(let i=c;i<e.length;i++){const ch=e[i];if(op.includes(ch))dp++;else if(cl.includes(ch)){dp--;if(dp<0)return false}else if(sp.includes(ch)&&dp===0){DEV.car=i+1;return true}}return false}
 let dp=0;for(let i=c-1;i>=0;i--){const ch=e[i];if(cl.includes(ch))dp++;else if(op.includes(ch)){dp--;if(dp<0)return false}else if(sp.includes(ch)&&dp===0){DEV.car=i;return true}}return false}
function devScr(id,sec){const S=DEV.scr;
 const exit=()=>{if(S.t==='tbl'){DEV.ex=S.keep;DEV.car=S.kc}DEV.scr=null};
 if(S.t==='mode'){if(id==='left'||id==='up')S.sel=0;else if(id==='right'||id==='down')S.sel=1;else if(id==='enter'){DEV.ang=S.sel?'RAD':'DEG';DEV.scr=null}else if(id==='clear'||id==='mode')DEV.scr=null;return true}
 if(S.t==='stm'){if(id==='up')S.sel=(S.sel+2)%3;else if(id==='down')S.sel=(S.sel+1)%3;
  else if(/^[123]$/.test(id)||id==='enter'){const k=id==='enter'?S.sel:+id-1;
   if(k===2){DEV.L=[[],[],[]];DEV.scr=null;DEV.note='資料已清除'}
   else DEV.scr={t:'sup',two:k===1,f:0,F:k===1?[{n:'xDATA',o:LN,v:0},{n:'yDATA',o:LN,v:1},{n:'FRQ',o:['OFF',...LN],v:0}]:[{n:'DATA',o:LN,v:0},{n:'FRQ',o:['OFF',...LN],v:0}]}}
  else if(id==='clear')DEV.scr=null;return true}
 if(S.t==='sup'){const n=S.F.length,f=S.F[S.f];if(id==='up')S.f=(S.f+n-1)%n;else if(id==='down')S.f=(S.f+1)%n;else if(id==='left')f.v=(f.v+f.o.length-1)%f.o.length;else if(id==='right')f.v=(f.v+1)%f.o.length;else if(id==='enter')statCalc(S);else if(id==='clear')DEV.scr=null;return true}
 if(S.t==='str'){const n=S.L.length;if(id==='up')S.i=Math.max(0,S.i-1);else if(id==='down')S.i=Math.min(n-1,S.i+1);
  else if(id==='enter'){const v=S.L[S.i][1];if(!isFinite(v)){DEV.note='ERROR'}else{DEV.ans=v;DEV.out=simFmt(v);DEV.err=false;DEV.fresh=true;DEV.fillOk=true;DEV.frac=false;DEV.scr=null}}
  else if(id==='clear')DEV.scr=null;else if(id==='data')DEV.scr={t:'data',r:0,c:0,buf:''};return true}
 if(S.t==='data'){const R=nrows();
  const commit=()=>{if(S.buf===''||S.buf==='-'||S.buf==='.')return;const v=parseFloat(S.buf);if(!isFinite(v))return;DEV.L[S.c][S.r]=v;S.buf=''};
  if(sec&&id==='data'){commit();DEV.scr={t:'stm',sel:0};return true}
  if(sec&&id==='del'){DEV.L.forEach(c=>{if(c.length>S.r)c.splice(S.r,0,undefined)});return true}
  if(/^[0-9]$/.test(id)){if(S.buf.replace('-','').length<10)S.buf+=id}
  else if(id==='dot'){if(!S.buf.includes('.'))S.buf+='.'}
  else if(id==='neg'||id==='sub'){S.buf=S.buf.startsWith('-')?S.buf.slice(1):'-'+S.buf}
  else if(id==='enter'){commit();S.r=Math.min(S.r+1,nrows())}
  else if(id==='del'){if(S.buf)S.buf=S.buf.slice(0,-1);else if(S.r<R)DEV.L.forEach(c=>c.splice(S.r,1))}
  else if(id==='up'){commit();S.r=Math.max(0,S.r-1)}else if(id==='down'){commit();S.r=Math.min(nrows(),S.r+1)}
  else if(id==='left'){commit();S.c=Math.max(0,S.c-1)}else if(id==='right'){commit();S.c=Math.min(2,S.c+1)}
  else if(id==='clear'){if(S.buf)S.buf='';else DEV.scr=null}else if(id==='data')DEV.scr=null;
  return true}
 if(S.t==='tbl'){
  if(S.st===3){if(id==='up')S.r=Math.max(0,S.r-1);else if(id==='down')S.r=Math.min(97,S.r+1);else if(id==='clear'||id==='table')exit();return true}
  if(id==='table'){exit();return true}
  if(id==='clear'&&!DEV.ex){exit();return true}
  if(id==='enter'){const src=DEV.ex.trim();if(!src)return true;
   if(S.st===0){S.f=src;S.st=1;DEV.ex='';DEV.car=0;return true}
   let v;try{v=simEval(src)}catch(e){DEV.note='ERROR';return true}
   if(S.st===1){S.s=v;S.st=2;DEV.ex='';DEV.car=0}else{if(v===0){DEV.note='ERROR: STEP';return true}S.p=v;S.st=3;S.r=0}
   return true}
  return false}
 return false}
function devHTML(fill){return `<div class="dock">${handBar()}<div class="devw ${fill?'cmp':''} ${handCls()}"><div class="brand"><span>TI-30XS MultiView</span><span>模擬</span></div><div data-lcd>${devLcd()}</div>${dkp()}${fill?'':`<p class="note2" style="margin:8px 4px 0">黃綠色小字是第二功能（先按 2nd）。圓盤是方向鍵。n/d 分數（▼ 到分母、► 離開），2nd+n/d 帶分數。prb 選單、2nd+prb 角度選單。2nd+π 再按 sin/cos/tan 是雙曲函數。data 輸入資料（L1~L3）、2nd+data 統計。table 函數表。</p>`}</div></div>`}
function dkp(){return kpHTML('data-dk')}
function devSnap(){const a=root&&root.querySelector('.ain');return{ex:DEV.ex,car:DEV.car,out:DEV.out,ans:DEV.ans,ang:DEV.ang,vars:DEV.vars,ain:a?a.value:''}}
function devRefresh(){const s2=root.querySelector('[data-dk="2nd"]');if(s2)s2.classList.toggle('lit',!!DEV.sec);const b=root.querySelector('[data-lcd]');if(b)b.innerHTML=devLcd();const a=root.querySelector('.ain');if(a&&DEV.fillOk){a.value=DEV.out.replace('−','-').replace('%','');DEV.fillOk=false}
 if(st&&st.calc&&st.calc.rs&&st.calc.rs.k==='ch'&&st.calc.rs.mode!=='keys'){st.calc.rs.dev=devSnap();clearTimeout(DEV._st);DEV._st=setTimeout(()=>save(),700)}}
const FWD=/^(sinh⁻¹\(|cosh⁻¹\(|tanh⁻¹\(|sinh\(|cosh\(|tanh\(|randint\(|rand|ˣ√|▸%|sin⁻¹\(|cos⁻¹\(|tan⁻¹\(|sin\(|cos\(|tan\(|nCr|nPr|Ans|e\^\(|10\^\(|ln\(|log\(|√\(|\^\(−1\)|\^2|.)/;
function devIns(t){const e=DEV.ex,c=DEV.car;let end=c;if(!DEV.ins&&c<e.length&&!/[⟨⟩⟦⟧¦⁄]/.test(e[c])){const m=e.slice(c).match(FWD);end=c+(m?m[0].length:1)}DEV.ex=e.slice(0,c)+t+e.slice(end);DEV.car=c+t.length}
function devDel(){const e=DEV.ex,c=DEV.car;if(!c)return;const pv=e[c-1];if(pv==='⁄'||pv==='⟩'||pv==='¦'||pv==='⟧'){DEV.car=c-1;return}if(pv==='⟨'||pv==='⟦'){const em=pv==='⟨'?'⁄⟩':'¦⁄⟧';if(e.slice(c,c+em.length)===em){DEV.ex=e.slice(0,c-1)+e.slice(c+em.length)}DEV.car=c-1;return}
 const m=e.slice(0,c).match(/(▸%|sinh⁻¹\(|cosh⁻¹\(|tanh⁻¹\(|sinh\(|cosh\(|tanh\(|randint\(|rand|ˣ√|sin⁻¹\(|cos⁻¹\(|tan⁻¹\(|sin\(|cos\(|tan\(|nCr|nPr|Ans|e\^\(|10\^\(|ln\(|log\(|√\(|\^\(−1\)|\^2|.)$/);const n=m?m[0].length:1;DEV.ex=e.slice(0,c-n)+e.slice(c);DEV.car=c-n}
function devEnter(){
 let src=DEV.ex.trim(),vn=null;if(DEV.K){if(!src)src='Ans';if(!/[+−×÷]/.test(src.replace(/^−/,'')))src='('+src+')'+DEV.K.op+'('+DEV.K.b+')'}else if(!src)return;
 const ai=src.indexOf('→');if(ai>=0){vn=src.slice(ai+1).trim();src=src.slice(0,ai);if(!VLET.includes(vn)){DEV.out='ERROR: SYNTAX';DEV.err=true;return}}
 try{DEV.pct=false;const v=simEval(src);DEV.ans=v;if(vn)DEV.vars[vn]=v;DEV.out=simFmt(v)+(DEV.pct?'%':'');DEV.err=false;DEV.fresh=true;DEV.hist.push(DEV.ex);DEV.hi=DEV.hist.length;DEV.fillOk=true;DEV.frac=/[⟨⟦]/.test(src)}
 catch(e){DEV.out=e.message==='div0'?'ERROR: DIVIDE BY 0':e.message==='domain'?'ERROR: DOMAIN':'ERROR: SYNTAX';DEV.err=true;DEV.fresh=false}}
function devKey(id){
 DEV.note='';
 if(DEV.menu){const m=DEV.menu,n=MENUS[m.k].it.length;
  if(id==='up'){m.sel=(m.sel+n-1)%n}else if(id==='down'){m.sel=(m.sel+1)%n}else if(id==='clear'||id==='prb'||id==='2nd'||id==='mode'){DEV.menu=null}
  else if(id==='enter'||/^[1-9]$/.test(id)){const k=id==='enter'?m.sel:+id-1;if(k<n){DEV.menu=null;devMenuPick(m.k,k)}}
  devRefresh();return}
 if(DEV.off){DEV.off=false;DEV.sec=false;devRefresh();return}
 if(id==='2nd'){DEV.sec=!DEV.sec;devRefresh();return}
 const sec=DEV.sec;DEV.sec=false;const hp=DEV.hyp;DEV.hyp=false;
 if(sec&&id==='mode'){if(DEV.scr&&DEV.scr.t==='tbl'){DEV.ex=DEV.scr.keep;DEV.car=DEV.scr.kc}DEV.scr=null;DEV.menu=null;devRefresh();return}
 if(DEV.scr&&devScr(id,sec)){devRefresh();return}
 if(sec&&id==='data'){DEV.scr={t:'stm',sel:0};devRefresh();return}
 if(sec&&id==='mode'){devRefresh();return}
 if(sec&&id==='var'){MENUS.rcl={it:VLET.map(v=>v+'='+simFmt(DEV.vars[v]))};DEV.menu={k:'rcl',sel:0};devRefresh();return}
 if(sec&&id==='0'){DEV.vars={x:0,y:0,z:0,t:0,a:0,b:0,c:0};DEV.L=[[],[],[]];DEV.hist=[];DEV.hi=-1;DEV.ang='DEG';DEV.ex='';DEV.car=0;DEV.out='';DEV.err=false;DEV.ans=0;DEV.frac=false;DEV.mix=false;DEV.ct=0;DEV.fresh=false;DEV.note='已重設';devRefresh();return}
 if(sec&&id==='on'){DEV.off=true;devRefresh();return}
 if(sec&&(id==='sub'||id==='add')){DEV.ct=Math.max(-3,Math.min(3,DEV.ct+(id==='add'?1:-1)));DEV.note='對比 '+DEV.ct;devRefresh();return}
 if(sec&&id==='del'){DEV.ins=!DEV.ins;DEV.note=DEV.ins?'插入模式':'覆蓋模式';devRefresh();return}
 if(sec&&id==='div'){if(DEV.K){DEV.K=null;DEV.note='K 已關';devRefresh();return}const m=DEV.ex.replace(/\s/g,'').match(/^(.*?)(\+|−|×|÷)([^+−×÷]+)$/);if(!m){DEV.note='先輸入 運算 加 數字，如 + 3';devRefresh();return}DEV.K={op:m[2],b:m[3]};if(!m[1])DEV.ex='Ans'+DEV.ex;devEnter();devRefresh();return}
 if(sec&&id==='prb'){DEV.menu={k:'ang',sel:0};devRefresh();return}
 if(sec&&id==='pi'){DEV.hyp=true;devRefresh();return}
 if(sec&&id==='ee'){if(DEV.out&&!DEV.err){DEV.frac=true;DEV.mix=!DEV.mix}devRefresh();return}
 if(sec&&id==='nd'){if(DEV.fresh){DEV.fresh=false;DEV.ex='';DEV.car=0}devIns('⟦¦⁄⟧');DEV.car-=3;DEV.out='';DEV.err=false;devRefresh();return}
 if(sec){let t=DSEC[id];if(t&&hp&&/^(sin|cos|tan)/.test(t))t=t.replace(/^(sin|cos|tan)/,'$1h');if(t){if(DEV.fresh){DEV.ex='';DEV.car=0;DEV.fresh=false}devIns(t);DEV.out='';DEV.err=false}else if(id==='clear'){DEV.vars={x:0,y:0,z:0,t:0,a:0,b:0,c:0};DEV.note='變數已清除'}else{DEV.note='此第二功能未支援'}devRefresh();return}
 if(id==='enter'){DEV.lastVar=false;devEnter();devRefresh();return}
 if(id==='clear'){if(DEV.ex){DEV.ex='';DEV.car=0}else{DEV.out='';DEV.err=false;DEV.K=null}DEV.fresh=false;DEV.menu=null;devRefresh();return}
 if(id==='del'){devDel();devRefresh();return}
 if(id==='left'){if(DEV.car>0)DEV.car--;devRefresh();return}
 if(id==='right'){if(DEV.car<DEV.ex.length)DEV.car++;devRefresh();return}
 if(id==='up'&&fracMove(-1)){devRefresh();return}
 if(id==='down'&&fracMove(1)){devRefresh();return}
 if(id==='up'){if(DEV.hist.length&&DEV.hi>0){DEV.hi--;DEV.ex=DEV.hist[DEV.hi];DEV.car=DEV.ex.length;DEV.fresh=false}devRefresh();return}
 if(id==='down'){if(DEV.hi<DEV.hist.length-1){DEV.hi++;DEV.ex=DEV.hist[DEV.hi];DEV.car=DEV.ex.length}devRefresh();return}
 if(id==='tog'){if(DEV.out&&!DEV.err)DEV.frac=!DEV.frac;devRefresh();return}
 if(id==='prb'){DEV.menu={k:'prb',sel:0};devRefresh();return}
 if(id==='var'){if(DEV.fresh){DEV.fresh=false;DEV.ex='';DEV.car=0;DEV.out='';DEV.err=false}if(DEV.lastVar&&VLET.includes(DEV.ex[DEV.car-1])){const i=VLET.indexOf(DEV.ex[DEV.car-1]);devDel();devIns(VLET[(i+1)%VLET.length])}else{devIns('x')}DEV.lastVar=true;devRefresh();return}
 DEV.lastVar=false;
 if(id==='mode'){DEV.scr={t:'mode',sel:DEV.ang==='RAD'?1:0};devRefresh();return}
 if(id==='data'){DEV.scr={t:'data',r:0,c:0,buf:''};devRefresh();return}
 if(id==='table'){DEV.scr={t:'tbl',st:0,keep:DEV.ex,kc:DEV.car,f:'',s:0,p:1,r:0};DEV.ex='';DEV.car=0;DEV.fresh=false;DEV.out='';DEV.err=false;devRefresh();return}
 if(id==='nd'){if(DEV.fresh){DEV.fresh=false;DEV.ex='⟨Ans⁄⟩';DEV.car=5}else{devIns('⟨⁄⟩');DEV.car-=2}DEV.out='';DEV.err=false;devRefresh();return}
 let t=DKEY[id];if(t&&hp&&/^(sin|cos|tan)/.test(t))t=t.replace(/^(sin|cos|tan)/,'$1h');if(t==null){DEV.note=id==='on'?'':'此鍵模擬器未支援';devRefresh();return}
 if(DEV.fresh){DEV.fresh=false;if(OPSTART.has(t)||t==='→'){DEV.ex='Ans';DEV.car=3}else{DEV.ex='';DEV.car=0}DEV.out='';DEV.err=false}
 devIns(t);devRefresh()}
function pressFx(box){if(box._pf)return;box._pf=1;box.addEventListener('pointerdown',e=>{const b=e.target.closest('.ky');if(b){b.classList.add('prs');b._t=Date.now()}},true);const up=()=>box.querySelectorAll('.ky.prs').forEach(b=>setTimeout(()=>b.classList.remove('prs'),Math.max(0,120-(Date.now()-(b._t||0)))));['pointerup','pointercancel'].forEach(t=>box.addEventListener(t,up,true));document.addEventListener('pointerup',up,true)}
window.CALC={mountDev(box,state,saver){root=box;pressFx(box);st=state;st.calc=st.calc||{};save=saver;L=null;CH=null;box.innerHTML=`<style>${CSS}${SIMCSS}</style>`+devHTML(true);
 box.onclick=e=>{const hd=e.target.closest('[data-hand]');if(hd){st.calc.hand=hd.dataset.hand;save();box.querySelectorAll('.devw').forEach(d=>{d.classList.remove('hl','hr');const c=handCls();if(c)d.classList.add(c)});box.querySelectorAll('[data-hand]').forEach(b=>b.classList.toggle('on',b.dataset.hand===hd.dataset.hand));return}
  const dk=e.target.closest('[data-dk]');if(dk)devKey(dk.dataset.dk)}},
 press(id){if(root&&root.querySelector('[data-lcd]'))devKey(id)},
 last(){return DEV.out&&!DEV.err?{ex:DEV.hist.length?DEV.hist[DEV.hist.length-1]:DEV.ex,out:DEV.out}:null},
 intro:cid=>{if(root&&GEN[cid])chIntro(cid)},render(box,state,saver){root=box;pressFx(box);st=state;st.calc=st.calc||{};save=saver;L=null;CH=null;home();
 const rs=st.calc.rs;if(rs){try{if(rs.k==='l'){LB=!!rs.blind;lesson(rs.i);L.step=rs.step;L.miss=rs.miss||0;L.draw()}else if(rs.k==='ch'&&rs.task){CH={mode:rs.mode,cid:rs.cid,gen:rs.cid?GEN[rs.cid]:null,i:rs.i,n:rs.n,ok:rs.ok,miss:rs.miss,t0:Date.now()-(rs.el||0),pos:rs.pos||0,task:rs.task};drawCh();if(rs.dev&&rs.mode!=='keys'){Object.assign(DEV,{ex:rs.dev.ex||'',car:rs.dev.car||0,out:rs.dev.out||'',ans:rs.dev.ans||0,ang:rs.dev.ang||'DEG',vars:rs.dev.vars||DEV.vars,fresh:!!rs.dev.out,err:false,scr:null,menu:null});const a=root.querySelector('.ain');if(a&&rs.dev.ain)a.value=rs.dev.ain;devRefresh()}}}catch(e){st.calc.rs=null;L=null;CH=null;home()}}

 box.onclick=e=>{const hd=e.target.closest('[data-hand]');if(hd){st.calc.hand=hd.dataset.hand;save();root.querySelectorAll('.devw').forEach(d=>{d.classList.remove('hl','hr');const c=handCls();if(c)d.classList.add(c)});root.querySelectorAll('[data-hand]').forEach(b=>b.classList.toggle('on',b.dataset.hand===hd.dataset.hand));return}
 const lh=e.target.closest('[data-lh]');if(lh&&L){L.hint=true;L.miss++;L.draw();return}
 const lm=e.target.closest('[data-lm]');if(lm&&L){LB=lm.dataset.lm==='b';lesson(L.i);return}
 const dk=e.target.closest('[data-dk]');if(dk){devKey(dk.dataset.dk);return}const ct=e.target.closest('[data-ct]');if(ct){st.calc.tab=ct.dataset.ct;save();home();return}const k=e.target.closest('[data-k]');if(k){press(k.dataset.k,k);return}
  if(e.target.closest('#lback')){document.getElementById('calcback').click();return}
  const l=e.target.closest('[data-l]');if(l){CH=null;lesson(+l.dataset.l);return}
  const c=e.target.closest('[data-ch]');if(c){L=null;chal(c.dataset.ch);return}
  const cg=e.target.closest("[data-cgc]");if(cg){L=null;CH=null;chIntro(cg.dataset.cgc);return}
  const cgo=e.target.closest('[data-cgo]');if(cgo){L=null;chal('ch',cgo.dataset.cgo);return}
  if(e.target.closest('[data-go=home]')){L=null;CH=null;st.calc.rs=null;save();home();return}
  if(e.target.closest('[data-hint]')&&CH){CH.showHint=true;CH.miss++;drawCh();return}
  if(e.target.closest('[data-skip]')&&CH){const fb=root.querySelector('[data-fb]');fb.className='fb no';fb.textContent='答案：'+sig(CH.task.ans);root.querySelector('[data-hint2]').hidden=false;CH.miss++;const sk=e.target.closest('[data-skip]');sk.textContent='下一題';sk.removeAttribute('data-skip');const sb=root.querySelector('form .btn.pri');if(sb){sb.disabled=true;sb.style.opacity='.45'}sk.setAttribute('data-next','1');sk.classList.add('pri');return}
  if(e.target.closest('[data-next]')&&CH){nextTask();return}};
 box.onsubmit=e=>{e.preventDefault();if(!CH)return;const v=parseFloat(root.querySelector('.ain').value);if(!root.querySelector('.ain').value){const fb0=root.querySelector('[data-fb]');fb0.className='fb';fb0.textContent='先用下方計算機算出答案，按 enter 後再送出。';return}const a=CH.task.ans;const fb=root.querySelector('[data-fb]');
  const ok=isFinite(v)&&Math.abs(v-a)<=Math.max(Math.abs(a)*0.005,1e-6);
  if(ok){CH.ok++;fb.className='fb ok';fb.textContent='答對了：'+sig(a);setTimeout(nextTask,900)}
  else{CH.miss++;fb.className='fb no';fb.textContent='不對，再試一次（或看答案）';root.querySelector('[data-hint2]').hidden=false}};
}};
})();
