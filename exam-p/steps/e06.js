window.STEPS=window.STEPS||{};
STEPS.e06={
vocab:[
 {id:'survival',w:'survival function',ipa:'/sərˈvaɪvəl ˈfʌŋkʃən/',pos:'n.',zh:'存活函數 S(x)',ex:'The survival function gives the probability that X exceeds x.'},
 {id:'exceed',w:'exceeds',ipa:'/ɪkˈsiːdz/',pos:'v.',zh:'超過',ex:'Given that a loss exceeds 8, find the chance it exceeds 16.'},
 {id:'atmost',w:'at most',ipa:'/æt moʊst/',pos:'phr.',zh:'至多',ex:'Given at most four claims, find the chance of at least one.'},
 {id:'nonzero',w:'nonzero payment',ipa:'/ˌnɑːnˈzɪroʊ ˈpeɪmənt/',pos:'n.',zh:'有給付（給付大於 0）',ex:'Given a nonzero payment, find the density of the payment.'},
 {id:'reimburse',w:'reimburse',ipa:'/ˌriːɪmˈbɜːrs/',pos:'v.',zh:'報銷、償付',ex:'The insurer reimburses half of the costs above 120.'},
 {id:'memoryless',w:'memoryless',ipa:'/ˈmɛməriləs/',pos:'adj.',zh:'無記憶的',ex:'The exponential distribution is memoryless.'},
 {id:'consecutive',w:'consecutive',ipa:'/kənˈsɛkjətɪv/',pos:'adj.',zh:'連續的',ex:'Find the chance of more than three claims in two consecutive months.'},
 {id:'insuredvalue',w:'insured value',ipa:'/ɪnˈʃʊrd ˈvælju/',pos:'n.',zh:'保額',ex:'The insured value of a home follows a Pareto-type density.'},
 {id:'damages',w:'damages',ipa:'/ˈdæmɪdʒɪz/',pos:'n.',zh:'損害金額',ex:'The damages exceeded the deductible.'},
 {id:'subjectto',w:'subject to',ipa:'/ˈsʌbdʒɪkt tuː/',pos:'phr.',zh:'受…限制、適用',ex:'The policy pays a loss subject to a deductible of 500.'},
],
units:{
0:{terms:['survival','exceed','atmost'],en:['Conditional probability works the same way for random variables: divide the probability of the overlap by the probability of the condition.','For tail conditions, the answer is a ratio of survival functions: the chance of exceeding b given that X exceeds a is S(b) divided by S(a).'],phr:[['given that the loss exceeds 8','condition X > 8'],['at most four claims','N ≤ 4']]},
1:{terms:['memoryless','exceed'],en:['For the exponential distribution, the answer depends only on the extra amount b minus a, because the distribution is memoryless.']},
2:{terms:['nonzero','reimburse','subjectto'],en:['Given a nonzero payment, the payment equals the loss minus the deductible. Its density is the loss density shifted left by d, divided by S(d).']},
}};
