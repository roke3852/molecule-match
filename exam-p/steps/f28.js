window.STEPS=window.STEPS||{};
STEPS.f28={title:'機率母函數',cards:[
 {id:'def',t:'公式',q:'PGF 的定義？',a:'P(z) = E[z^N] = Σ pₙ zⁿ',e:'P(1) = 1。',f:'pgfdef'},
 {id:'mgf',t:'公式',q:'PGF 與 MGF？',a:'P(z) = M(ln z)',e:'M(t) = P(eᵗ)。',f:'pgfdef'},
 {id:'f1',t:'公式',q:'P′(1)？',a:'E[N]',e:'階乘動差第一階。',f:'pgffact'},
 {id:'f2',t:'公式',q:'P″(1)？',a:'E[N(N − 1)]',e:'E[N²] = P″(1) + P′(1)。',f:'pgffact'},
 {id:'var',t:'公式',q:'用 PGF 算變異數？',a:'P″(1) + P′(1) − P′(1)²',e:'要補回 E[N]。',f:'pgffact'},
 {id:'pn',t:'公式',q:'由 PGF 求機率？',a:'pₙ = P⁽ⁿ⁾(0)/n!',e:'或看 zⁿ 的係數。',f:'pgfprob'},
 {id:'mul',t:'公式',q:'獨立和的 PGF？',a:'P_X(z)P_Y(z)',e:'Poisson：λ 相加。',f:'pgfmul'},
 {id:'lin',t:'公式',q:'aX + b 的 PGF？',a:'zᵇ P(zᵃ)',e:'z 要同時換兩處。',f:'pgflin'},
 {id:'poi',t:'公式',q:'Poisson 的 PGF？',a:'e^(λ(z − 1))',e:'每階導數在 1 是 λᵏ。',f:'pgfdef'}
]};
