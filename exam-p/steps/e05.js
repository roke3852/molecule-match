window.STEPS=window.STEPS||{};
STEPS.e05={
vocab:[
 {id:'rv',w:'random variable',ipa:'/ˈrændəm ˈvɛriəbəl/',pos:'n.',zh:'隨機變數',ex:'A random variable assigns a number to each outcome.'},
 {id:'discrete',w:'discrete',ipa:'/dɪˈskriːt/',pos:'adj.',zh:'離散的',ex:'The number of claims is a discrete random variable.'},
 {id:'continuous',w:'continuous',ipa:'/kənˈtɪnjuəs/',pos:'adj.',zh:'連續的',ex:'The size of a loss is usually modeled as continuous.'},
 {id:'pmf',w:'probability function',ipa:'/ˌprɑːbəˈbɪləti ˈfʌŋkʃən/',pos:'n.',zh:'機率函數（pmf）',ex:'The probability function gives P(X = x) for each value.'},
 {id:'pdf',w:'probability density function',ipa:'/ˈdɛnsəti/',pos:'n.',zh:'機率密度函數',ex:'Integrate the density function to get a probability.'},
 {id:'cdf',w:'distribution function',ipa:'/ˌdɪstrɪˈbjuːʃən ˈfʌŋkʃən/',pos:'n.',zh:'分配函數（cdf）',ex:'The distribution function F(x) equals P(X ≤ x).'},
 {id:'cumulative',w:'cumulative',ipa:'/ˈkjuːmjələtɪv/',pos:'adj.',zh:'累積的',ex:'The cumulative distribution function never decreases.'},
 {id:'proportional',w:'proportional to',ipa:'/prəˈpɔːrʃənəl tuː/',pos:'phr.',zh:'正比於',ex:'The density is proportional to one over x.'},
 {id:'support',w:'support',ipa:'/səˈpɔːrt/',pos:'n.',zh:'（變數的）可能值範圍',ex:'The support of X is the interval from zero to forty.'},
 {id:'mixed',w:'mixed distribution',ipa:'/mɪkst ˌdɪstrɪˈbjuːʃən/',pos:'n.',zh:'混合型分配',ex:'A mixed distribution has both point masses and a density.'},
 {id:'deductible',w:'deductible',ipa:'/dɪˈdʌktəbəl/',pos:'n.',zh:'自負額',ex:'The insurer pays the loss minus the deductible.'},
 {id:'payment',w:'payment',ipa:'/ˈpeɪmənt/',pos:'n.',zh:'理賠金額、給付',ex:'Find the probability that the payment is at least one hundred.'},
 {id:'lifetime',w:'lifetime',ipa:'/ˈlaɪfˌtaɪm/',pos:'n.',zh:'壽命',ex:'The lifetime of the part has a continuous distribution.'},
 {id:'integer',w:'smallest integer greater than or equal to',ipa:'/ˈɪntɪdʒər/',pos:'phr.',zh:'無條件進位（⌈x⌉）',ex:'Let Y be the smallest integer greater than or equal to X.'},
 {id:'secondlargest',w:'second largest',ipa:'/ˈsɛkənd ˈlɑːrdʒɪst/',pos:'phr.',zh:'第二大',ex:'X is the second largest of the four selected integers.'},
],
units:{
0:{terms:['rv','discrete','continuous','cdf'],en:['A random variable is a number determined by chance. A discrete one takes separate values such as 0, 1, 2. A continuous one can take any value in an interval.','The distribution function F(x) gives the probability that X is at most x. It starts at zero and climbs to one without ever going down.']},
1:{terms:['pmf','cumulative'],en:['For a discrete variable, the jump of F at a point is the probability of that point.']},
2:{terms:['pmf'],en:['If a probability function contains an unknown constant, set the sum of all probabilities equal to one.']},
3:{terms:['pdf','proportional'],en:['For a continuous variable, probabilities are areas under the density. A single point has probability zero.']},
4:{terms:['pdf','support'],en:['Integrating the density gives F; differentiating F gives the density.']},
5:{terms:['deductible','payment','mixed'],en:['With a deductible d, the insurer pays the part of the loss above d. A payment of at least y means a loss of at least d plus y.']},
6:{terms:['mixed','integer','secondlargest'],en:['A mixed distribution has both jumps and slopes. When solving F(a) = q, first find which piece of the function q falls on.']},
}};
