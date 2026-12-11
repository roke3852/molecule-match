window.STEPS=window.STEPS||{};
STEPS.f30={title:'兩個變數的變換',cards:[
 {id:'add',t:'步驟',q:'第一步？',a:'補一個變數 W（通常 W = X 或 Y）',e:'讓變換變成二對二。',f:'jcob'},
 {id:'inv',t:'步驟',q:'第二步？',a:'反解 x、y 用 z、w 表示',e:'Z = X/Y、W = X ⇒ y = w/z。',f:'jcob'},
 {id:'jac',t:'公式',q:'Jacobian？',a:'∂x/∂z·∂y/∂w − ∂x/∂w·∂y/∂z',e:'用絕對值。',f:'jcob'},
 {id:'dens',t:'公式',q:'聯合密度？',a:'f(z,w) = f(x(z,w), y(z,w)) |J|',e:'舊密度代入，乘縮放倍率。',f:'jcob'},
 {id:'dom',t:'技巧',q:'範圍怎麼找？',a:'把原不等式代入反函數',e:'要對 w 積分，所以把 w 的上下限用 z 表示。',f:'jdom'},
 {id:'marg',t:'步驟',q:'最後一步？',a:'對 w 積分',e:'分段時每段各積一次。',f:'jmarg'},
 {id:'ratio',t:'例子',q:'兩個獨立指數的比 X/Y？',a:'f = 1/(1 + z)²',e:'中位數是 1。',f:'jmarg'},
 {id:'sum',t:'例子',q:'Z = X + Y 的邊際？',a:'f(z) = ∫ f(z − w, w) dw',e:'|J| = 1。',f:'jmarg'}
]};
