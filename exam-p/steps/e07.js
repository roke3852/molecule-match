window.STEPS=window.STEPS||{};
STEPS.e07={
vocab:[
 {id:'expected',w:'expected value',ipa:'/ɪkˈspɛktɪd ˈvælju/',pos:'n.',zh:'期望值',ex:'Calculate the expected value of X.'},
 {id:'mean',w:'mean',ipa:'/miːn/',pos:'n.',zh:'平均數',ex:'The mean of the exponential distribution is θ.'},
 {id:'weighted',w:'weighted average',ipa:'/ˈweɪtɪd ˈævərɪdʒ/',pos:'n.',zh:'加權平均',ex:'The expected value is a probability-weighted average.'},
 {id:'benefitlimit',w:'benefit limit',ipa:'/ˈbɛnɪfɪt ˈlɪmɪt/',pos:'n.',zh:'給付上限',ex:'The policy reimburses a loss up to a benefit limit of 10.'},
 {id:'perloss',w:'per loss',ipa:'/pɜːr lɔs/',pos:'phr.',zh:'每次損失（含零給付）',ex:'Calculate the expected payment per loss.'},
 {id:'hospital',w:'hospitalization',ipa:'/ˌhɑːspɪtələˈzeɪʃən/',pos:'n.',zh:'住院',ex:'The policy pays 100 per day of hospitalization.'},
 {id:'thereafter',w:'thereafter',ipa:'/ˌðɛrˈæftər/',pos:'adv.',zh:'此後',ex:'It pays 50 per day thereafter.'},
 {id:'incur',w:'incur',ipa:'/ɪnˈkɜːr/',pos:'v.',zh:'發生（費用、損失）',ex:'The probability that the insured will incur a loss is 0.05.'},
 {id:'proportional',w:'proportional to',ipa:'/prəˈpɔːrʃənəl tuː/',pos:'adj.',zh:'正比於',ex:'The density is proportional to (1 + x)⁻⁴.'},
 {id:'notpaid',w:'not paid by',ipa:'/nɑːt peɪd baɪ/',pos:'phr.',zh:'沒有被…支付',ex:'Calculate the mean of the losses not paid by the policy.'},
 {id:'cashback',w:'cash-back bonus',ipa:'/ˈkæʃ bæk ˈboʊnəs/',pos:'n.',zh:'現金回饋',ex:'Drivers with no accidents receive a cash-back bonus.'},
],
units:{
0:{terms:['expected','mean','weighted'],en:['The expected value is the probability-weighted average of all possible values. It is the balance point of the distribution.']},
1:{terms:['expected'],en:['For a discrete random variable, multiply each value by its probability and add the products.']},
2:{terms:['mean','proportional'],en:['For a continuous random variable, integrate x times the density over the range where the density is positive.']},
3:{terms:['expected'],en:['If X is never negative, the expected value equals the integral of the survival function from zero to infinity.']},
4:{terms:['expected'],en:['The survival formula also works for discrete variables: the survival function is a step function, so the integral is a sum of rectangles.']},
5:{terms:['benefitlimit','perloss'],en:['With a benefit limit u, the expected payment per loss is the integral of the survival function from zero to u.'],phr:[['up to a benefit limit of 10','給付 = min(X, 10)']]},
6:{terms:['perloss','notpaid','incur'],en:['With a deductible d, the expected payment per loss is the integral of the survival function from d to infinity. The part not paid by the policy has mean E[min(X, d)].']},
}};
