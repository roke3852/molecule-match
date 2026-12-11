window.STEPS=window.STEPS||{};
STEPS.f15={title:'共變異數',cards:[
 {id:'def',t:'定義',q:'Cov(X, Y)？',a:'E[(X − μ_X)(Y − μ_Y)]',e:'一起升降的程度。',f:'cov'},
 {id:'short',t:'捷徑',q:'Cov 的捷徑公式？',a:'E[XY] − E[X]E[Y]',e:'和變異數捷徑同型。',f:'cov'},
 {id:'sum',t:'公式',q:'Var(X + Y)？',a:'Var X + Var Y + 2Cov',e:'負的 Cov 讓風險抵消。',f:'varsum'},
 {id:'ab',t:'公式',q:'Var(aX + bY)？',a:'a²VarX + b²VarY + 2abCov',e:'常數不影響。',f:'varsum'},
 {id:'ind',t:'觀念',q:'獨立與 Cov？',a:'獨立 ⇒ Cov = 0',e:'反過來不一定。',f:'indcov'},
 {id:'sc',t:'性質',q:'Cov(aX, bY)？',a:'ab Cov(X, Y)',e:'加常數不變。',f:'covbil'},
 {id:'bil',t:'性質',q:'Cov(X, aY + bZ)？',a:'aCov(X, Y) + bCov(X, Z)',e:'雙線性，逐項展開。',f:'covbil'},
 {id:'rho',t:'公式',q:'相關係數 ρ？',a:'Cov/(σ_X σ_Y)',e:'介於 −1 與 1。',f:'corr'},
 {id:'lin',t:'觀念',q:'ρ = ±1 的意思？',a:'Y 是 X 的線性函數',e:'符號看斜率。',f:'corr'},
 {id:'div',t:'技巧',q:'n 個獨立相同變數的平均的變異數？',a:'σ²/n',e:'同一支買 n 股則是 n²σ²。',f:'varsum'}
]};
