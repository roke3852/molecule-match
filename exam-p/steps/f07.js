window.STEPS=window.STEPS||{};
STEPS.f07={title:'期望值',cards:[
 {id:'disc',t:'公式',q:'離散 E[X] = ?',a:'Σ x·p(x)',e:'機率加權平均，也是分配的平衡點。',f:'meand'},
 {id:'cont',t:'公式',q:'連續 E[X] = ?',a:'∫ x·f(x) dx',e:'只積密度不為 0 的範圍。',f:'meanc'},
 {id:'surv',t:'公式',q:'X ≥ 0 時，用存活函數求 E[X]？',a:'∫₀^∞ S(x) dx',e:'F 有跳點也能用；一定從 0 開始積。',f:'meansurv'},
 {id:'lim',t:'公式',q:'上限 u 的期望給付 E[min(X, u)]？',a:'∫₀ᵘ S(x) dx',e:'或 ∫₀ᵘ x f(x) dx + u·S(u)。',f:'limitexp'},
 {id:'ded',t:'公式',q:'自負額 d 的每次損失期望給付？',a:'∫_d^∞ S(x) dx = E[X] − E[min(X, d)]',e:'保戶自付的平均是 E[min(X, d)]。',f:'deductexp'},
 {id:'lin',t:'觀念',q:'E[X + Y] 需要 X、Y 獨立嗎？',a:'不需要',e:'期望值的線性永遠成立；E[aX + b] = aE[X] + b。',f:'linmean'},
 {id:'xexp',t:'積分',q:'∫₀^∞ x e^(−ax) dx = ?',a:'1/a²',e:'指數分配平均 1/a 的由來。',f:'meanc'},
 {id:'pareto',t:'積分',q:'f(x) = (p − 1)x^(−p)，x > 1 的平均？',a:'(p − 1)/(p − 2)，需要 p > 2',e:'p ≤ 2 時平均是無窮大。',f:'meanc'},
 {id:'explim',t:'公式',q:'指數平均 θ，E[min(X, u)]？',a:'θ(1 − e^(−u/θ))',e:'把 e^(−x/θ) 從 0 積到 u。',f:'limitexp'},
 {id:'expded',t:'公式',q:'指數平均 θ，E[(X − d)₊]？',a:'θ e^(−d/θ)',e:'= 給付機率 S(d) × 有給付時平均 θ（無記憶）。',f:'deductexp'},
 {id:'halfn',t:'技巧',q:'f ∝ e^(−x²/(2σ²))，x > 0 的平均？',a:'σ√(2/π)',e:'令 u = x²/(2σ²) 直接代換。',f:'meanc'},
 {id:'table',t:'技巧',q:'給付是分段或天數制時怎麼算？',a:'先列給付表，再乘機率加總',e:'E[g(X)] 不需要先求 g(X) 的分配。',f:'gfun'},
]};
