window.STEPS=window.STEPS||{};
STEPS.m04={themes:[
 {id:'fx',t:'名詞 ↔ 機率式',d:'配對名稱和它代表的條件機率',cols:2,pairs:[
  ['事前機率','P(群)'],['事後機率','P(群 | 結果)'],['敏感度','P(陽性 | 有病)'],['偽陽性率','P(陽性 | 沒病)'],['陽性預測值','P(有病 | 陽性)'],['全機率','Σ P(結果|群)P(群)'],['一條路徑','P(群)·P(結果|群)'],['存活條件下','用 1 − 死亡率']]},
 {id:'phr',t:'考題英文 ↔ 意思',d:'英文卡點一下會唸出來',cols:2,en:'L',pairs:[
  ['given that the test is positive','已知檢驗陽性'],['the disease is present','有病'],['twice as likely','兩倍可能'],['half as likely','一半可能'],['classified as','歸類為'],['given that the patient survived','已知病人存活'],['preferred','優體'],['randomly selected policyholder','隨機選一位保戶']]},
 {id:'en',t:'英文單字 ↔ 中文',d:'英文卡點一下會唸出來',cols:2,en:'L',fromVocab:true,pairs:[]},
]};
