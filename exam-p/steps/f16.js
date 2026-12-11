window.STEPS=window.STEPS||{};
STEPS.f16={title:'條件分配',cards:[
 {id:'def',t:'公式',q:'f(y | x)？',a:'f(x, y) ÷ f_X(x)',e:'分母是 x 的邊際密度。',f:'condden'},
 {id:'step',t:'步驟',q:'算條件機率的第一步？',a:'固定 x，積 y 得邊際',e:'再相除、再積分。',f:'condint'},
 {id:'range',t:'技巧',q:'固定 x 後 y 的範圍？',a:'會跟著 x 改變',e:'三角形區域尤其要注意。',f:'condden'},
 {id:'unif',t:'技巧',q:'均勻的條件密度？',a:'1 ÷ 線段長度',e:'機率 = 長度比。',f:'condunif'},
 {id:'joint',t:'公式',q:'聯合密度由邊際與條件？',a:'f_X(x) · f(y | x)',e:'題目常給這兩樣。',f:'jointfrom'},
 {id:'tot',t:'公式',q:'連續全機率？',a:'∫ f(y | x) f_X(x) dx',e:'對 x 加權積分。',f:'totalp'},
 {id:'bay',t:'公式',q:'連續貝氏？',a:'f(x | y) ∝ f_X(x) f(y | x)',e:'最後除以積分。',f:'bayesc'},
 {id:'two',t:'技巧',q:'兩個事件一起的條件機率？',a:'同時成立 ÷ 條件事件',e:'兩個各算一次機率。',f:'cond'},
 {id:'ind',t:'觀念',q:'獨立時的條件分配？',a:'等於邊際分配',e:'已知 x 不改變 y。',f:'condden'},
 {id:'sw',t:'觀念',q:'f(x | y) 和 f(y | x) 一樣嗎？',a:'不一樣',e:'分母分別是 f_Y 與 f_X。',f:'condden'}
]};
