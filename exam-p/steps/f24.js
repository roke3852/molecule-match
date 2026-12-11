window.STEPS=window.STEPS||{};
STEPS.f24={title:'二元常態',cards:[
 {id:'marg',t:'觀念',q:'二元常態的邊際分配？',a:'X、Y 各自是常態',e:'線性組合也是常態。',f:'bvlin'},
 {id:'ind',t:'觀念',q:'何時獨立？',a:'Cov = 0（二元常態才成立）',e:'一般變數只有獨立 ⇒ Cov = 0。',f:'bvlin'},
 {id:'cm',t:'公式',q:'E[X | Y = y]？',a:'μ_X + ρ(σ_X/σ_Y)(y − μ_Y)',e:'迴歸直線。',f:'bvcond'},
 {id:'cv',t:'公式',q:'Var(X | Y)？',a:'σ_X²(1 − ρ²)',e:'與 y 無關。',f:'bvcond'},
 {id:'lin',t:'公式',q:'Var(aX + bY)？',a:'a²σ_X² + b²σ_Y² + 2ab·Cov',e:'Cov = ρσ_Xσ_Y。',f:'bvlin'},
 {id:'sl',t:'技巧',q:'兩條迴歸斜率相乘？',a:'ρ²',e:'正負看斜率符號。',f:'bvslope'},
 {id:'rho',t:'技巧',q:'由條件變異數求 ρ？',a:'1 − ρ² = 條件變異數 ÷ 變異數',e:'只能得 |ρ|。',f:'bvcond'}
]};
