window.STEPS=window.STEPS||{};
STEPS.f21={title:'卜瓦松分配',cards:[
 {id:'pmf',t:'公式',q:'Poisson 機率函數？',a:'e^(−λ) λⁿ / n!',e:'n = 0, 1, 2, …。',f:'poispmf'},
 {id:'mv',t:'公式',q:'Poisson 的平均、變異數、二階動差？',a:'λ；λ；λ + λ²',e:'平均 = 變異數。',f:'poismv'},
 {id:'sum',t:'觀念',q:'獨立 Poisson 相加？',a:'λ 相加',e:'時間拉長也是 λ 乘倍數。',f:'poissum'},
 {id:'thin',t:'觀念',q:'每件以機率 p 被選中？',a:'選中的是 Poisson(pλ)',e:'與沒被選中的獨立。',f:'poisthin'},
 {id:'mode',t:'觀念',q:'眾數？',a:'≤ λ 的最大整數',e:'λ 整數時 λ − 1 與 λ 並列。',f:'poismode'},
 {id:'trunc',t:'技巧',q:'E[N | N ≥ 1]？',a:'λ/(1 − e^(−λ))',e:'平均除以 1 − P(0)。',f:'poistrunc'},
 {id:'exc',t:'技巧',q:'E[(N − 1)⁺]？',a:'λ − 1 + e^(−λ)',e:'給付只算超過的部分。',f:'poisexcess'},
 {id:'mix',t:'公式',q:'Λ 隨機的 Poisson 變異數？',a:'E[Λ] + Var(Λ)',e:'條件變異數。',f:'poismix'},
 {id:'tail',t:'技巧',q:'P(N > k)？',a:'1 − 累積',e:'沒有簡單的封閉式。',f:'poispmf'}
]};
