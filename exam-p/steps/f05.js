window.STEPS=window.STEPS||{};
STEPS.f05={title:'隨機變數',cards:[
 {id:'cdf',t:'定義',q:'分配函數 F(x) 的定義？',a:'F(x) = P(X ≤ x)',e:'不減、右連續、從 0 到 1。',f:'cdf'},
 {id:'int',t:'公式',q:'P(a < X ≤ b) 用 F 表示？',a:'F(b) − F(a)',e:'連續型時端點的等號不影響。',f:'cdf'},
 {id:'jump',t:'公式',q:'P(X = a) 用 F 表示？',a:'F(a) − F(a⁻)',e:'跳的高度；連續型時為 0。',f:'jump'},
 {id:'incl',t:'陷阱',q:'P(a ≤ X ≤ b) 在離散型怎麼算？',a:'F(b) − F(a⁻)',e:'要把 a 那一點的機率也算進去。',f:'jump'},
 {id:'pmf',t:'定義',q:'機率函數 p(x) 要滿足？',a:'p(x) ≥ 0 且 Σ p(x) = 1',e:'有未知常數時用總和 1 解。',f:'pmf'},
 {id:'pdf',t:'定義',q:'密度 f(x) 要滿足？',a:'f(x) ≥ 0 且 ∫ f(x)dx = 1',e:'f 本身不是機率，面積才是；f 可以大於 1。',f:'pdf'},
 {id:'fF',t:'關係',q:'密度和分配函數的關係？',a:'F′(x) = f(x)，F(x) = ∫₋∞ˣ f(t)dt',e:'先積出 F 再代值，常比直接積分好算。',f:'pdf'},
 {id:'prop',t:'技巧',q:'「密度正比於 g(x)」怎麼處理？',a:'f = c·g，c = 1 / ∫g',e:'例：正比於 1/x，1≤x≤20 ⇒ c = 1/ln 20。',f:'pdf'},
 {id:'geo',t:'公式',q:'等比級數 a + ar + ar² + … = ?',a:'a / (1 − r)，|r| < 1',e:'只要偶數項時公比變 r²。',f:'geomser'},
 {id:'mixed',t:'觀念',q:'混合型分配是什麼？',a:'有點機率（跳躍）也有密度（斜坡）',e:'找 F(a) = q 時先看 q 落在哪一段。',f:'mixed'},
 {id:'ded',t:'技巧',q:'自負額 d，理賠至少 y 的機率？',a:'P(X ≥ d + y)',e:'理賠 = max(X − d, 0)。',f:'deduct'},
 {id:'ceil',t:'技巧',q:'Y = ⌈X⌉（無條件進位），P(Y = y) = ?',a:'P(y − 1 < X ≤ y) = F(y) − F(y − 1)',e:'捨去版本是 P(y ≤ X < y + 1)。',f:'cdf'},
 {id:'xa',t:'技巧',q:'f(x) = c·xᵃ，0 < x < L，F(x) = ?',a:'(x/L)^(a+1)',e:'c = (a+1)/L^(a+1) 自動被吸收。',f:'pdf'},
 {id:'order',t:'技巧',q:'1–n 選 m 個，第 k 大是 x 的機率？',a:'C(n−x, k−1)·C(x−1, m−k) / C(n, m)',e:'比 x 大的要選 k−1 個，比 x 小的選其餘。',f:'orderpmf'},
]};
