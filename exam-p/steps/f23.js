window.STEPS=window.STEPS||{};
STEPS.f23={title:'常態分配',cards:[
 {id:'std',t:'公式',q:'標準化？',a:'z = (x − μ)/σ',e:'P(X < x) = Φ(z)。',f:'normstd'},
 {id:'sym',t:'觀念',q:'Φ(−z)？',a:'1 − Φ(z)',e:'對稱。',f:'normstd'},
 {id:'pct',t:'公式',q:'第 100p 百分位？',a:'μ + σ z_p',e:'z₀.₉ = 1.28，z₀.₉₅ = 1.645。',f:'normpct'},
 {id:'lin',t:'公式',q:'aX + bY（獨立）？',a:'平均 aμ_X + bμ_Y；變異數 a²σ²_X + b²σ²_Y',e:'相減變異數也相加。',f:'normlin'},
 {id:'avg',t:'公式',q:'n 個獨立樣本的平均？',a:'平均 μ；標準差 σ/√n',e:'題目給變異數要先開根號。',f:'normavg'},
 {id:'two',t:'技巧',q:'已知兩個百分位？',a:'z 相減得 σ，再解 μ',e:'兩個方程式兩個未知數。',f:'normpct'},
 {id:'trunc',t:'公式',q:'E[X | X > a]？',a:'μ + σ φ(z)/(1 − Φ(z))',e:'z = (a − μ)/σ。',f:'normtrunc'},
 {id:'cv',t:'觀念',q:'變異係數？',a:'σ/μ',e:'中位數 = 平均。',f:'normpct'}
]};
