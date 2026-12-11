window.STEPS=window.STEPS||{};
STEPS.f13={title:'邊際分配',cards:[
 {id:'c',t:'公式',q:'連續的 X 邊際密度？',a:'對 y 積分：f_X(x) = ∫ f(x, y) dy',e:'積掉另一個變數。',f:'marg'},
 {id:'d',t:'公式',q:'離散的 X 邊際？',a:'p_X(x) = Σ_y p(x, y)',e:'一列加起來。',f:'margd'},
 {id:'tri',t:'技巧',q:'三角形區域的範圍？',a:'固定一個變數，另一個的範圍含它',e:'畫圖再決定上下限。',f:'margl'},
 {id:'sum',t:'檢查',q:'邊際全部加起來？',a:'= 1',e:'每個邊際都是一個完整的分配。',f:'marg'},
 {id:'ind',t:'觀念',q:'獨立的充要條件？',a:'f = g(x)h(y)，區域是長方形',e:'三角形一定不獨立。',f:'indepj'},
 {id:'prod',t:'公式',q:'獨立時聯合與邊際？',a:'f(x, y) = f_X(x) f_Y(y)',e:'邊際相乘就是聯合。',f:'indepj'}
]};
