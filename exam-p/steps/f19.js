window.STEPS=window.STEPS||{};
STEPS.f19={title:'二項分配',cards:[
 {id:'pmf',t:'公式',q:'二項機率函數？',a:'C(n,k) p^k (1−p)^(n−k)',e:'k = 0, 1, …, n。',f:'binompmf'},
 {id:'mv',t:'公式',q:'二項的平均與變異數？',a:'np；np(1 − p)',e:'兩點分配的 n 倍。',f:'binommv'},
 {id:'ber',t:'觀念',q:'兩點分配的平均與變異數？',a:'p；p(1 − p)',e:'二項取 n = 1。',f:'binommv'},
 {id:'sum',t:'觀念',q:'同 p 獨立二項相加？',a:'n 相加、p 不變',e:'p 不同就不是二項。',f:'binomsum'},
 {id:'atl',t:'技巧',q:'「至少 1 次」？',a:'1 − P(0)',e:'補集少算幾項。',f:'binomtail'},
 {id:'hg',t:'公式',q:'超幾何 P(d)？',a:'C(D,d)C(N−D,n−d)/C(N,n)',e:'不放回。',f:'hyper'},
 {id:'hgm',t:'公式',q:'超幾何的平均？',a:'nD/N',e:'與放回相同。',f:'hypermv'},
 {id:'hgv',t:'公式',q:'超幾何變異數多了什麼？',a:'(N − n)/(N − 1)',e:'修正因子。',f:'hypermv'},
 {id:'tri',t:'公式',q:'三類別機率？',a:'n!/(a!b!c!) p₁^a p₂^b p₃^c',e:'a + b + c = n。',f:'trinom'},
 {id:'cov',t:'公式',q:'三類別的共變異數？',a:'−n p_i p_j',e:'負的。',f:'trinomcov'}
]};
