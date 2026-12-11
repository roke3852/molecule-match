window.STEPS=window.STEPS||{};
STEPS.f08={title:'變異數與動差',cards:[
 {id:'var',t:'公式',q:'Var(X) 的計算式？',a:'E[X²] − (E[X])²',e:'定義是 E[(X − μ)²]，計算多半用這個。',f:'varalt'},
 {id:'lin',t:'公式',q:'Var(aX + b) = ?',a:'a²·Var(X)',e:'加常數不影響變異數。',f:'varlin'},
 {id:'ind',t:'公式',q:'X、Y 獨立，Var(aX − bY) = ?',a:'a²Var(X) + b²Var(Y)',e:'減號也是加。',f:'varind'},
 {id:'shift',t:'技巧',q:'E[(X + c)²] = ?',a:'Var(X) + (μ + c)²',e:'把它看成 Var(X + c) + (E[X + c])²。',f:'varalt'},
 {id:'cv',t:'定義',q:'變異係數 CV？',a:'σ / μ',e:'沒有單位。',f:'cv'},
 {id:'skew',t:'定義',q:'偏態係數？',a:'E[(X − μ)³] / σ³',e:'右尾長為正；對稱為 0。',f:'skew'},
 {id:'kurt',t:'定義',q:'峰態係數？',a:'E[(X − μ)⁴] / σ⁴',e:'常態分配的峰態 = 3。',f:'kurt'},
 {id:'c3',t:'公式',q:'E[(X − μ)³] 用原點動差表示？',a:'E[X³] − 3μE[X²] + 2μ³',e:'把立方展開逐項取期望值。',f:'central3'},
 {id:'bern',t:'捷徑',q:'X 只取 a 或 b（P(b) = p），Var(X)？',a:'(b − a)²p(1 − p)',e:'p = 0.5 時最大。',f:'bernvar'},
 {id:'beta',t:'積分',q:'∫₀¹ x^(a−1)(1 − x)^(b−1) dx？',a:'(a−1)!(b−1)!/(a+b−1)!',e:'Beta 型密度求 E[g(X)] 的主力。',f:'betaint'},
 {id:'unif',t:'結果',q:'(0, c) 均勻分配的變異數？',a:'c²/12',e:'一般區間長度 L：L²/12。',f:'varalt'},
 {id:'lim2',t:'公式',q:'上限 u 的給付平方期望值？',a:'∫₀ᵘ 2x·S(x) dx',e:'跟 E[min(X,u)] = ∫₀ᵘ S(x) dx 同一個想法。',f:'moment'},
]};
