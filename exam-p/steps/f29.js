window.STEPS=window.STEPS||{};
STEPS.f29={title:'變數變換',cards:[
 {id:'cdf',t:'公式',q:'CDF 法？',a:'F_Y(y) = P(g(X) ≤ y)',e:'改寫成 X 的範圍。',f:'trcdf'},
 {id:'inc',t:'公式',q:'遞增變換？',a:'F_Y(y) = F_X(g⁻¹(y))',e:'遞減用 1 − F_X。',f:'trcdf'},
 {id:'den',t:'公式',q:'密度法？',a:'f_Y(y) = f_X(h(y)) |h′(y)|',e:'h 是反函數。',f:'trden'},
 {id:'rng',t:'技巧',q:'範圍怎麼轉？',a:'把 x 的端點代進 g',e:'有遞減時端點會對調。',f:'trden'},
 {id:'many',t:'技巧',q:'多對一？',a:'各個反函數的貢獻相加',e:'或用 P(−√y ≤ X ≤ √y)。',f:'trmany'},
 {id:'scale',t:'公式',q:'Y = aX？',a:'f_Y(y) = f(y/a)/a',e:'平均、標準差都乘 a。',f:'trlin'},
 {id:'inv',t:'公式',q:'Y = 1/X？',a:'f_Y = f(1/y)/y²',e:'範圍：端點倒數。',f:'trden'},
 {id:'ln',t:'觀念',q:'Y = −ln U（U 均勻）？',a:'平均 1 的指數',e:'P(Y > y) = e^(−y)。',f:'trcdf'}
]};
