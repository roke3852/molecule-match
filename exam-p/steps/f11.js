window.STEPS=window.STEPS||{};
STEPS.f11={title:'聯合分配',cards:[
 {id:'F',t:'定義',q:'聯合分配函數 F(x, y) 是什麼？',a:'P(X ≤ x 且 Y ≤ y)',e:'左下角那一整塊的機率。',f:'jointF'},
 {id:'rect',t:'公式',q:'長方形 a<X≤b、c<Y≤d 的機率？',a:'F(b,d) − F(a,d) − F(b,c) + F(a,c)',e:'大角減兩個、加回小角。',f:'rect'},
 {id:'dens',t:'公式',q:'由 F 求聯合密度？',a:'f = ∂²F/∂x∂y',e:'先對 x 再對 y 偏微分。',f:'jointf'},
 {id:'one',t:'觀念',q:'聯合密度全部積起來等於？',a:'1',e:'可用來解 k。',f:'region'},
 {id:'ind',t:'觀念',q:'獨立的判斷？',a:'密度拆成 x 的函數乘 y 的函數，區域是長方形',e:'區域 x < y 這種三角形不獨立。',f:'indepj'},
 {id:'indp',t:'公式',q:'獨立時 P(X∈A, Y∈B)？',a:'P(X∈A) · P(Y∈B)',e:'各自算再相乘。',f:'indepj'},
 {id:'reg',t:'技巧',q:'雙重積分第一步？',a:'先畫區域',e:'內層上下限可含另一個變數，外層必須是常數。',f:'region'},
 {id:'cpl',t:'技巧',q:'P(X + Y > c) 怎麼算快？',a:'1 − P(X + Y ≤ c)',e:'反面是下限為 0 的三角形。',f:'compl2'},
 {id:'tab',t:'觀念',q:'離散聯合表怎麼算事件機率？',a:'挑出符合的格子加總',e:'全部格子加起來是 1。',f:'jtable'},
 {id:'sum',t:'技巧',q:'離散 X + Y 的分配？',a:'相同和的格子歸一組再加',e:'獨立時每格是兩個邊際相乘。',f:'sumdist'}
]};
