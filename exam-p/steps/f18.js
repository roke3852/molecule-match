window.STEPS=window.STEPS||{};
STEPS.f18={title:'雙重期望',cards:[
 {id:'de',t:'公式',q:'雙重期望公式？',a:'E[X] = E[E[X | Y]]',e:'平均的平均。',f:'dblexp'},
 {id:'use',t:'做法',q:'怎麼用？',a:'分情形，各算平均再加權',e:'情形的機率當權重。',f:'dblexp'},
 {id:'cv',t:'公式',q:'條件變異數公式？',a:'E[Var(X|Y)] + Var(E[X|Y])',e:'兩項都要。',f:'condvarf'},
 {id:'two',t:'技巧',q:'兩情形的 Var(E[X|I])？',a:'(a − b)² p(1 − p)',e:'a、b 是兩情形的平均。',f:'indvar'},
 {id:'ded',t:'技巧',q:'均勻 [0, b]、免賠額 d 的給付？',a:'機率 (b−d)/b，給付 U(0, b−d)',e:'否則給 0。',f:'condunifmv'},
 {id:'lim',t:'技巧',q:'均勻 [0, b]、上限 u 的給付？',a:'< u：均勻；≥ u：固定 u',e:'平均 u − u²/(2b)。',f:'limitexp'},
 {id:'unif',t:'技巧',q:'均勻 [0, a] 的二次動差？',a:'a²/3',e:'變異數 a²/12。',f:'unifmv'},
 {id:'mix',t:'技巧',q:'兩群混合的變異數？',a:'群內平均 + 群間變異',e:'群間 = (差距)² p (1 − p)。',f:'indvar'},
 {id:'cov',t:'技巧',q:'E[XY] 在 Y | X 已知時？',a:'E[X · E[Y | X]]',e:'再套進 Cov。',f:'dblexp'},
 {id:'err',t:'觀念',q:'只加第一項會怎樣？',a:'少算群與群的差距',e:'常見錯誤。',f:'condvarf'}
]};
