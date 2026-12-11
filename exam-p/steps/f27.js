window.STEPS=window.STEPS||{};
STEPS.f27={title:'動差母函數',cards:[
 {id:'def',t:'公式',q:'MGF 的定義？',a:'M(t) = E[e^(tX)]',e:'M(0) = 1。',f:'mgfdef'},
 {id:'mom',t:'公式',q:'怎麼求動差？',a:'Mⁿ(0) = E[Xⁿ]',e:'Var = M″(0) − M′(0)²。',f:'mgfmom'},
 {id:'mul',t:'公式',q:'獨立和的 MGF？',a:'M_X(t) M_Y(t)',e:'認出乘積就知道分配。',f:'mgfmul'},
 {id:'gam',t:'公式',q:'伽瑪的 MGF？',a:'(1 − θt)⁻ⁿ',e:'平均 nθ，變異數 nθ²。',f:'mgfgam'},
 {id:'exp',t:'公式',q:'指數平均 θ 的 MGF？',a:'1/(1 − θt)，t < 1/θ',e:'伽瑪 n = 1。',f:'mgfgam'},
 {id:'nor',t:'公式',q:'常態的 MGF？',a:'e^(μt + σ²t²/2)',e:'一次項是 μ，二次項是 σ²/2。',f:'mgfnorm'},
 {id:'dis',t:'技巧',q:'離散 MGF 怎麼讀？',a:'係數 = 機率；e 的指數 = 取值',e:'先檢查係數和是 1。',f:'mgfdisc'},
 {id:'lin',t:'公式',q:'aX + b 的 MGF？',a:'e^(bt) M_X(at)',e:'兩處都要改。',f:'mgflin'},
 {id:'jt',t:'公式',q:'聯合離散 MGF？',a:'e^(t₁x + t₂y) 的係數 = p(x, y)',e:'E[XY] = ∂²M/∂t₁∂t₂ 在 0。',f:'mgfjoint'}
]};
