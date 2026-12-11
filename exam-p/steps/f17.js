window.STEPS=window.STEPS||{};
STEPS.f17={title:'條件動差',cards:[
 {id:'mean',t:'公式',q:'E[Y | x]？',a:'∫ y f(x, y) dy ÷ f_X(x)',e:'先積分子，最後除一次。',f:'condmean'},
 {id:'var',t:'公式',q:'Var(Y | x)？',a:'E[Y² | x] − (E[Y | x])²',e:'兩個動差同分母。',f:'condvar'},
 {id:'unif',t:'技巧',q:'均勻時的條件平均與變異數？',a:'中點；長度²/12',e:'固定 x 後線段長 L。',f:'condunifmv'},
 {id:'event',t:'技巧',q:'條件是事件時？',a:'∬ y f 在事件 ÷ P(事件)',e:'分母是事件機率。',f:'condevent'},
 {id:'disc',t:'技巧',q:'離散表怎麼算？',a:'取那一列，除以列和',e:'再算平均或變異數。',f:'condmean'},
 {id:'bern',t:'技巧',q:'Y 只有 0、1 時 Var？',a:'p(1 − p)',e:'p 是條件機率。',f:'condvar'},
 {id:'post',t:'公式',q:'後驗密度？',a:'先驗 × 似然，再正規化',e:'與 θ 無關的常數可丟。',f:'posterior'},
 {id:'shift',t:'觀念',q:'平移 x 對條件變異數的影響？',a:'沒有影響',e:'平移只改平均。',f:'condvar'},
 {id:'geo',t:'觀念',q:'幾何分配的平均？',a:'1/p',e:'p = 成功機率。',f:'condmean'},
 {id:'fn',t:'觀念',q:'E[Y | x] 是什麼的函數？',a:'x 的函數',e:'x 變，答案變。',f:'condmean'}
]};
