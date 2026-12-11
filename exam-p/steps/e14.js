window.STEPS=window.STEPS||{};
STEPS.e14={
vocab:[
 {id:'expected',w:'expected value',ipa:'/ɪkˈspektɪd ˈvæljuː/',pos:'n.',zh:'期望值',ex:'Calculate the expected value of the total loss.'},
 {id:'moment',w:'joint moment',ipa:'/ˈmoʊmənt/',pos:'n.',zh:'聯合動差',ex:'The joint moment E[XY] requires a double integral.'},
 {id:'maximum',w:'maximum',ipa:'/ˈmæksɪməm/',pos:'n.',zh:'最大值',ex:'The machine operates until both components fail, so we need the maximum.'},
 {id:'minimum',w:'minimum',ipa:'/ˈmɪnɪməm/',pos:'n.',zh:'最小值',ex:'The machine stops when one component fails: the minimum.'},
 {id:'symmetric',w:'symmetric',ipa:'/sɪˈmetrɪk/',pos:'adj.',zh:'對稱的',ex:'The density is symmetric around the y axis.'},
 {id:'variance',w:'variance',ipa:'/ˈveriəns/',pos:'n.',zh:'變異數',ex:'Calculate the variance of X.'},
 {id:'backup',w:'backup',ipa:'/ˈbækʌp/',pos:'n.',zh:'備用的',ex:'The second circuit is a backup for the first.'},
 {id:'benefit',w:'benefit',ipa:'/ˈbenɪfɪt/',pos:'n.',zh:'給付',ex:'The policy pays a monthly benefit.'}
],
units:{
0:{terms:['expected','moment','maximum','minimum','symmetric','variance'],en:['To calculate E[g(X, Y)], double-integrate g(x, y) times the joint density.','If the variables are independent, the expectation factors.']},
1:{terms:['expected','moment'],en:['Calculate E[X + Y].']},
2:{terms:['expected','moment'],en:['Calculate E[XY²].']},
3:{terms:['expected','moment'],en:['The variables are independent because the density factors and the range is a rectangle.']}
}};
