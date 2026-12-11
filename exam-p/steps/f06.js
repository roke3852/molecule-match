window.STEPS=window.STEPS||{};
STEPS.f06={title:'隨機變數的條件機率',cards:[
 {id:'def',t:'公式',q:'P(X ∈ A | X ∈ B) = ?',a:'P(X ∈ A ∩ B) / P(X ∈ B)',e:'分子要取兩個範圍的交集。',f:'condrv'},
 {id:'surv',t:'定義',q:'存活函數 S(x) = ?',a:'1 − F(x) = P(X > x)',e:'尾端問題用 S 比較方便。',f:'survratio'},
 {id:'ratio',t:'公式',q:'P(X > b | X > a)，b > a？',a:'S(b) / S(a)',e:'密度裡的常數會約掉。',f:'survratio'},
 {id:'memo',t:'觀念',q:'指數分配的無記憶性？',a:'P(X > a + t | X > a) = P(X > t)',e:'已經等了 a，再等 t 的機率跟從頭開始一樣。',f:'survratio'},
 {id:'paid',t:'技巧',q:'自負額 d，「有給付」的條件是？',a:'X > d',e:'分母用 S(d)。',f:'deduct'},
 {id:'gy',t:'公式',q:'有給付時，給付 Y 的密度 g(y)？',a:'f(y + d) / S(d)',e:'把原密度右邊那段左移 d，再放大成總面積 1。',f:'perpay'},
 {id:'Gy',t:'公式',q:'有給付時，給付的分配函數 G(y)？',a:'[F(y + d) − F(d)] / S(d)',e:'給付 ≤ y ⇔ d < X ≤ y + d。',f:'perpay'},
 {id:'tele',t:'技巧',q:'1/((n+1)(n+2)) 加總怎麼算？',a:'拆成 1/(n+1) − 1/(n+2)，相消',e:'Σ 從 a 到 b = 1/(a+1) − 1/(b+2)。',f:'pmf'},
 {id:'sumcond',t:'技巧',q:'已知 X + Y = s，求 P(X = x)？',a:'P(X = x)P(Y = s − x) / Σ 所有組合',e:'X、Y 獨立時才能直接相乘。',f:'bayes'},
 {id:'triS',t:'技巧',q:'f(x) = c(L − x)，0 < x < L，S(x) = ?',a:'(L − x)² / L²',e:'所以 S(b)/S(a) = ((L−b)/(L−a))²。',f:'survratio'},
]};
