window.STEPS=window.STEPS||{};
STEPS.f26={title:'順序統計量',cards:[
 {id:'mxcdf',t:'公式',q:'最大值的 CDF？',a:'F(x)ⁿ',e:'全部都 ≤ x。',f:'ordmax'},
 {id:'mxpdf',t:'公式',q:'最大值的密度？',a:'n F(x)ⁿ⁻¹ f(x)',e:'F 的 CDF 微分。',f:'ordmax'},
 {id:'mncdf',t:'公式',q:'最小值的存活函數？',a:'(1 − F(x))ⁿ',e:'全部都 > x。',f:'ordmin'},
 {id:'mnpdf',t:'公式',q:'最小值的密度？',a:'n(1 − F(x))ⁿ⁻¹ f(x)',e:'由 CDF 微分。',f:'ordmin'},
 {id:'expmin',t:'公式',q:'指數最小值？',a:'速率相加，平均 θ/n',e:'不同平均：1/Σ(1/θᵢ)。',f:'ordexp'},
 {id:'kth',t:'公式',q:'第 k 順序統計量的密度？',a:'n!/((k−1)!(n−k)!) Fᵏ⁻¹ f (1−F)ⁿ⁻ᵏ',e:'或用二項計數。',f:'ordk'},
 {id:'uni',t:'公式',q:'均勻 (0, θ) 第 k 小的期望？',a:'kθ/(n + 1)',e:'最大值 nθ/(n+1)。',f:'orduni'},
 {id:'surv',t:'技巧',q:'期望用存活函數積分？',a:'E[Y] = ∫ P(Y > y) dy',e:'x > 1 的分配：1 + ∫₁^∞。',f:'ordmin'}
]};
