window.STEPS=window.STEPS||{};
STEPS.e08={
vocab:[
 {id:'variance',w:'variance',ipa:'/ˈvɛriəns/',pos:'n.',zh:'變異數',ex:'Calculate the variance of the annual cost.'},
 {id:'sd',w:'standard deviation',ipa:'/ˈstændərd ˌdiviˈeɪʃən/',pos:'n.',zh:'標準差',ex:'Calculate the standard deviation of the amount paid.'},
 {id:'moment',w:'moment',ipa:'/ˈmoʊmənt/',pos:'n.',zh:'動差',ex:'The third moment about the origin is 136.'},
 {id:'central',w:'central moment',ipa:'/ˈsɛntrəl ˈmoʊmənt/',pos:'n.',zh:'中心動差',ex:'Skewness is the third central moment divided by the cube of the standard deviation.'},
 {id:'cv',w:'coefficient of variation',ipa:'/ˌkoʊɪˈfɪʃənt əv ˌvɛriˈeɪʃən/',pos:'n.',zh:'變異係數',ex:'Both the mean and the coefficient of variation are 2.'},
 {id:'skewness',w:'skewness',ipa:'/ˈskjuːnəs/',pos:'n.',zh:'偏態',ex:'Determine the distribution\'s skewness.'},
 {id:'kurtosis',w:'kurtosis',ipa:'/kərˈtoʊsɪs/',pos:'n.',zh:'峰態',ex:'Calculate the kurtosis of this sample.'},
 {id:'dispersion',w:'dispersion',ipa:'/dɪˈspɜːrʒən/',pos:'n.',zh:'離散程度',ex:'Variance measures the dispersion of a distribution.'},
 {id:'withinone',w:'within one standard deviation',ipa:'/wɪˈðɪn wʌn/',pos:'phr.',zh:'在一個標準差之內',ex:'Find the percentage of claims within one standard deviation of the mean.'},
 {id:'origin',w:'about the origin',ipa:'/əˈbaʊt ði ˈɔrɪdʒɪn/',pos:'phr.',zh:'對原點（原點動差）',ex:'The second moment about the origin is E[X²].'},
 {id:'symmetric',w:'symmetric',ipa:'/sɪˈmɛtrɪk/',pos:'adj.',zh:'對稱的',ex:'A symmetric distribution has zero skewness.'},
],
units:{
0:{terms:['moment','central','cv','skewness','kurtosis'],en:['The k-th moment is the expected value of X to the k-th power. Central moments measure powers of the distance from the mean.','The coefficient of variation is the standard deviation divided by the mean; skewness is the third central moment divided by sigma cubed.']},
1:{terms:['variance','sd','dispersion'],en:['To calculate the variance, take the second moment and subtract the square of the mean.']},
2:{terms:['variance','sd'],en:['A statistics calculator can find the mean and standard deviation of a discrete distribution by entering the probabilities as frequencies.']},
3:{terms:['variance'],en:['Adding a constant does not change the variance. Multiplying by a constant multiplies the variance by the square of that constant.']},
4:{terms:['variance','symmetric'],en:['If a random variable takes only two values, its variance is the squared difference of the values times p times one minus p.']},
5:{terms:['variance','sd'],en:['Apply the two-point shortcut whenever only two outcomes are possible, even if neither value is zero.']},
}};
