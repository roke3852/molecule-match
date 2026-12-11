window.STEPS=window.STEPS||{};
STEPS.f20={title:'負二項與幾何分配',cards:[
 {id:'nbp',t:'公式',q:'負二項 P(N = n)（N 為失敗數）？',a:'C(n+k−1, n) p^k (1−p)^n',e:'n = 0, 1, 2, …。',f:'nbpmf'},
 {id:'nbm',t:'公式',q:'負二項的平均與變異數？',a:'k(1−p)/p；k(1−p)/p²',e:'失敗次數的平均。',f:'nbmv'},
 {id:'tot',t:'觀念',q:'要「總試驗次數」時怎麼換？',a:'平均 + k，變異數不變',e:'加常數不改變異數。',f:'nbmv'},
 {id:'gp',t:'公式',q:'幾何 P(N = n)（從 0 起）？',a:'p(1−p)^n',e:'前 n 次失敗，第 n+1 次成功。',f:'geompmf'},
 {id:'gm',t:'公式',q:'幾何的平均與變異數？',a:'(1−p)/p；(1−p)/p²',e:'從 1 起：平均 1/p，變異數不變。',f:'geompmf'},
 {id:'gt',t:'公式',q:'幾何 P(N ≥ n)？',a:'(1−p)^n',e:'前 n 次都失敗。',f:'geomtail'},
 {id:'mem',t:'觀念',q:'幾何的無記憶性？',a:'已 ≥ n，之後分配不變',e:'E[N | N ≥ n] = n + E[N]。',f:'geommem'},
 {id:'sumk',t:'觀念',q:'負二項相加？',a:'同 p，k 相加',e:'幾何 = k = 1。',f:'nbpmf'},
 {id:'race',t:'技巧',q:'第 k 次成功先於第 m 次失敗？',a:'前 k+m−1 次，成功 ≥ k',e:'換成二項。',f:'nbvsbin'},
 {id:'ser',t:'級數',q:'Σ n rⁿ（n ≥ 1）？',a:'r/(1−r)²',e:'|r| < 1。',f:'ariggeom'}
]};
