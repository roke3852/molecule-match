window.STEPS=window.STEPS||{};
STEPS.f25={title:'中央極限定理',cards:[
 {id:'mean',t:'公式',q:'樣本平均 X̄ 的平均與變異數？',a:'μ；σ²/n',e:'標準差 σ/√n。',f:'cltmean'},
 {id:'sum',t:'公式',q:'n 筆的和？',a:'平均 nμ；變異數 nσ²',e:'標準差 σ√n。',f:'cltsum'},
 {id:'pct',t:'公式',q:'和的第 100p 百分位？',a:'nμ + z_p σ√n',e:'z₀.₉ = 1.282。',f:'cltpct'},
 {id:'cc',t:'技巧',q:'連續性校正？',a:'整數取相鄰整數的中點',e:'≥ k 用 k − 0.5；≤ k 用 k + 0.5。',f:'cltcc'},
 {id:'bin',t:'公式',q:'二項近似？',a:'平均 np；變異數 np(1 − p)',e:'再做連續性校正。',f:'cltcc'},
 {id:'poi',t:'公式',q:'Poisson 的和？',a:'仍是 Poisson，平均相加',e:'變異數 = 平均。',f:'cltcc'},
 {id:'diff',t:'技巧',q:'兩個樣本平均相減？',a:'平均相減；變異數相加',e:'σ₁²/n₁ + σ₂²/n₂。',f:'cltmean'},
 {id:'use',t:'觀念',q:'何時才用近似？',a:'題目要求，或大樣本又難精確算',e:'有精確解就不要近似。',f:'cltsum'}
]};
