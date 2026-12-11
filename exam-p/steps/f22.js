window.STEPS=window.STEPS||{};
STEPS.f22={title:'指數分配',cards:[
 {id:'cdf',t:'公式',q:'指數的 F(x) 與 S(x)？',a:'1 − e^(−x/θ)；e^(−x/θ)',e:'θ = 平均。',f:'expcdf'},
 {id:'mv',t:'公式',q:'指數的平均與變異數？',a:'θ；θ²',e:'標準差 = 平均。',f:'expcdf'},
 {id:'pct',t:'公式',q:'第 100p 百分位？',a:'−θ ln(1 − p)',e:'中位數 θ ln 2。',f:'expperc'},
 {id:'mem',t:'觀念',q:'無記憶性？',a:'X − x | X > x 同分配',e:'平均加 x，變異數不變。',f:'expmem'},
 {id:'ded',t:'公式',q:'免賠額 d，每筆損失期望給付？',a:'θ e^(−d/θ)',e:'付款機率 × θ。',f:'expded'},
 {id:'lim',t:'公式',q:'限額 u 的 E[min(X, u)]？',a:'θ(1 − e^(−u/θ))',e:'存活函數積到 u。',f:'explim'},
 {id:'dv',t:'技巧',q:'免賠額後的付款變異數（含 0）？',a:'θ²(2q − q²)，q = e^(−d/θ)',e:'條件變異數。',f:'expdedvar'},
 {id:'min',t:'觀念',q:'獨立指數的最小值？',a:'指數，速率相加',e:'1/θ = 1/θ₁ + 1/θ₂。',f:'expmin'},
 {id:'race',t:'技巧',q:'A 比 B 先到？',a:'λ_A/(λ_A + λ_B)',e:'λ = 1/θ。',f:'exprace'},
 {id:'gam',t:'公式',q:'n = 2 伽瑪的尾巴？',a:'e^(−t/θ)(1 + t/θ)',e:'兩段相加。',f:'expgamma'},
 {id:'int',t:'積分',q:'∫₀^∞ x e^(−ax) dx？',a:'1/a²',e:'x² 的是 2/a³。',f:'expint'}
]};
