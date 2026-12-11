/* 第 1 章對對碰配對（原創整理） */
window.STEPS=window.STEPS||{};
STEPS.m01={themes:[
 {id:'sym',t:'符號 ↔ 意思',d:'看到集合符號，配對它的白話意思',cols:2,pairs:[
  ['A ∪ B','A 或 B（至少一個）'],['A ∩ B','A 且 B（兩個都有）'],['A′','不是 A'],['A ∩ B′','只有 A，沒有 B'],['(A ∪ B)′','兩個都沒有'],
  ['(A ∩ B)′','不是兩個都有'],['A ∩ B = ∅','A、B 互斥'],['A ⊆ B','A 是 B 的子集合'],['S（或 Ω）','樣本空間'],['∅','空集合'],
  ['A ∩ B ∩ C','三個都有'],['(A ∪ B ∪ C)′','三個都沒有']]},
 {id:'fx',t:'公式 ↔ 它算的是',d:'看公式，配對它求出來的機率',cols:2,pairs:[
  ['P(A) + P(B) − P(A∩B)','P(A ∪ B)'],['1 − P(A)','P(A′)'],['P(A) − P(A∩B)','P(A ∩ B′)'],['P(A) + P(B) − 2P(A∩B)','P(恰好一個)'],
  ['max(0, a + b − 1)','P(A∩B) 的最小值'],['min(a, b)','P(A∩B) 的最大值'],['A′ ∩ B′','(A ∪ B)′'],['A′ ∪ B′','(A ∩ B)′'],
  ['(A∩B) ∪ (A∩C)','A ∩ (B ∪ C)'],['(A∪B) ∩ (A∪C)','A ∪ (B ∩ C)'],['ΣP(A∩B) − 3P(A∩B∩C)','三集合恰好兩個'],['ΣP(A∩B) − 2P(A∩B∩C)','三集合至少兩個'],
  ['1 − 1/2! + 1/3! − 1/4!','4 人配對至少一人對到'],['1 − P(A ∪ B)','P(兩個都沒有)']]},
 {id:'phr',t:'考題英文 ↔ 集合式',d:'英文卡點一下會唸出來',cols:2,en:'L',pairs:[
  ['neither A nor B','(A ∪ B)′'],['A but not B','A ∩ B′'],['at least one of A and B','A ∪ B'],['both A and B','A ∩ B'],
  ['exactly one of A and B','(A∩B′) ∪ (A′∩B)'],['none of the three','(A ∪ B ∪ C)′'],['all three','A ∩ B ∩ C'],['not both A and B','A′ ∪ B′'],
  ['A and B are mutually exclusive','P(A ∩ B) = 0'],['A is a subset of B','A ⊆ B'],['the complement of A','A′'],['the sample space','S']]},
 {id:'en',t:'英文單字 ↔ 中文',d:'英文卡點一下會唸出來',cols:2,en:'L',fromVocab:true,pairs:[]},
]};
