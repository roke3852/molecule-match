window.STEPS=window.STEPS||{};
STEPS.m03={themes:[
 {id:'fx',t:'公式 ↔ 意思',d:'看公式，配對它在算什麼',cols:2,pairs:[
  ['P(A∩B)/P(B)','P(A | B)'],['P(B)·P(A|B)','P(A ∩ B)'],['ΣP(A|Bᵢ)P(Bᵢ)','全機率'],['P(A)P(B)','獨立時的 P(A∩B)'],['1 − ∏(1 − pᵢ)','獨立事件至少一個'],
  ['p + q − 2pq','獨立時恰好一個'],['(1 − p)ⁿ','超過 n 次才成功'],['P(A)/(P(A)+P(B))','A 比 B 先發生'],['1 − P(A|C)','P(A′ | C)'],['0','互斥時的 P(A∩B)']]},
 {id:'phr',t:'考題英文 ↔ 意思',d:'英文卡點一下會唸出來',cols:2,en:'L',pairs:[
  ['given that','已知'],['of those','在那些人之中'],['independent','獨立'],['pairwise independent','兩兩獨立'],['mutually exclusive','互斥'],['twice as likely','機率是兩倍'],
  ['exceeds by 0.14','多 0.14'],['before','在…之前'],['more than three are required','需要超過三次'],['neither … nor','兩者都不']]},
 {id:'en',t:'英文單字 ↔ 中文',d:'英文卡點一下會唸出來',cols:2,en:'L',fromVocab:true,pairs:[]},
]};
