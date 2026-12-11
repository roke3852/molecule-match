window.STEPS=window.STEPS||{};
STEPS.f03={title:'條件機率',cards:[
 {id:'def',t:'公式',q:'條件機率 P(A | B) = ?',a:'P(A ∩ B) / P(B)',e:'已知 B，樣本空間縮成 B，看 A 在 B 裡占多少。',f:'cond'},
 {id:'mult',t:'公式',q:'乘法規則 P(A ∩ B) = ?',a:'P(B) · P(A | B) = P(A) · P(B | A)',e:'「of those…」的比例乘上那一群的比例。',f:'mult'},
 {id:'total',t:'公式',q:'全機率公式？',a:'P(A) = Σ P(A | Bᵢ) P(Bᵢ)',e:'Bᵢ 要互斥且涵蓋全部；樹狀圖每條路徑相乘、相同結果相加。',f:'totalp'},
 {id:'ind',t:'定義',q:'A、B 獨立的定義？',a:'P(A ∩ B) = P(A) P(B)，等價於 P(A | B) = P(A)',e:'知道 B 發生不會改變 A 的機率。',f:'indep'},
 {id:'indcomp',t:'觀念',q:'A、B 獨立，Aᶜ 和 Bᶜ 呢？',a:'也獨立（A 與 Bᶜ、Aᶜ 與 B 也是）',e:'所以都沒發生 = ∏(1 − pᵢ)。',f:'indepcomp'},
 {id:'atleast',t:'技巧',q:'n 個獨立事件「至少一個發生」？',a:'1 − ∏(1 − pᵢ)',e:'先算全部沒發生再用 1 減。',f:'indepcomp'},
 {id:'mut',t:'觀念',q:'三個事件相互獨立需要什麼？',a:'三對都獨立，且 P(A∩B∩C) = P(A)P(B)P(C)',e:'兩兩獨立不保證相互獨立。',f:'mutual'},
 {id:'mvsi',t:'觀念',q:'互斥 vs. 獨立？',a:'互斥：P(A∩B)=0；獨立：P(A∩B)=P(A)P(B)',e:'機率都大於 0 時，互斥一定不獨立。',f:'indep'},
 {id:'exone',t:'公式',q:'A、B 獨立，恰好一個發生？',a:'p + q − 2pq',e:'一般式 P(A)+P(B)−2P(A∩B)，再代入乘積。',f:'sym'},
 {id:'indu',t:'技巧',q:'A、B 獨立，已知 P(A) 和 P(A∪B)，求 P(B)？',a:'P(A∪B) = a + b − ab ⇒ b = (P(A∪B) − a)/(1 − a)',e:'或用補集：1 − P(A∪B) = (1 − a)(1 − b)。',f:'incl2'},
 {id:'condrule',t:'觀念',q:'條件下的補集 P(Aᶜ | C) = ?',a:'1 − P(A | C)',e:'固定條件後所有機率規則照樣成立；但 P(A | C) 和 P(A | Cᶜ) 之間沒有固定關係。',f:'condprob'},
 {id:'wait',t:'公式',q:'每次成功率 p，超過 n 次才第一次成功？',a:'(1 − p)ⁿ',e:'前 n 次都失敗。',f:'geomwait'},
 {id:'memless',t:'觀念',q:'已經失敗 m 次，再失敗 n 次的機率？',a:'(1 − p)ⁿ（跟 m 無關）',e:'無記憶性。',f:'geomwait'},
 {id:'race',t:'公式',q:'獨立重複，A 比 B 先發生的機率？',a:'P(A) / (P(A) + P(B))',e:'其他結果等於重來，可以忽略。',f:'race'},
 {id:'atleastc',t:'技巧',q:'P(恰好 2 個 | 至少 2 個)？',a:'P(恰 2) / [P(恰 2) + P(恰 3) + …]',e:'分子本身就包含在分母的事件裡，所以分子不用再取交集。',f:'cond'},
 {id:'givenvs',t:'陷阱',q:'P(A | B) 和 P(B | A) 一樣嗎？',a:'通常不一樣',e:'P(A|B)·P(B) = P(B|A)·P(A)，只有 P(A) = P(B) 時才會相等。',f:'cond'},
]};
