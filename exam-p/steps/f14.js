window.STEPS=window.STEPS||{};
STEPS.f14={title:'聯合動差',cards:[
 {id:'g',t:'公式',q:'E[g(X, Y)]？',a:'∬ g(x, y) f(x, y) dy dx',e:'離散：每格 g × 機率。',f:'expg'},
 {id:'one',t:'技巧',q:'g 只含 X 時？',a:'用 X 的邊際積分',e:'E[X²] = ∫ x² f_X dx。',f:'expg'},
 {id:'ind',t:'公式',q:'獨立時 E[g(X)h(Y)]？',a:'E[g(X)] · E[h(Y)]',e:'區域要是長方形。',f:'expind'},
 {id:'max',t:'技巧',q:'E[max] 的捷徑？',a:'對稱：算 X > Y 的一半再加倍',e:'max + min = X + Y。',f:'minmax'},
 {id:'umax',t:'公式',q:'兩個 [0, θ] 均勻的 E[max]、E[min]？',a:'2θ/3、θ/3',e:'相加 = θ = E[X + Y]。',f:'minmax'},
 {id:'sym',t:'技巧',q:'左右對稱的變異數？',a:'E[X] = 0，Var = E[X²]',e:'二次動差的一半乘 2。',f:'symm0'},
 {id:'var',t:'公式',q:'變異數公式？',a:'E[X²] − (E[X])²',e:'離散先求邊際再算。',f:'mvar'},
 {id:'shift',t:'觀念',q:'Var(X − 1)？',a:'= Var(X)',e:'平移不改變變異數。',f:'mvar'},
 {id:'ded',t:'技巧',q:'(X + Y − 1)⁺ 的期望？',a:'只在 X + Y > 1 積分',e:'超過的部分才有賠付。',f:'region'},
 {id:'indbad',t:'觀念',q:'三角形區域可以拆 E[X]E[Y] 嗎？',a:'不行',e:'三角形區域不獨立。',f:'indepj'}
]};
