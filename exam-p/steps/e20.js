window.STEPS=window.STEPS||{};
STEPS.e20={
vocab:[
 {id:'negbin',w:'negative binomial',ipa:'/ˈneɡətɪv baɪˈnoʊmiəl/',pos:'adj.',zh:'負二項',ex:'The number of failures before the fourth win is negative binomial.'},
 {id:'geometric',w:'geometric distribution',ipa:'/ˌdʒiːəˈmetrɪk/',pos:'n.',zh:'幾何分配',ex:'The number of claims follows a geometric distribution.'},
 {id:'memoryless',w:'memoryless',ipa:'/ˈmeməriləs/',pos:'adj.',zh:'無記憶性的',ex:'The geometric distribution is memoryless.'},
 {id:'trial',w:'trial',ipa:'/ˈtraɪəl/',pos:'n.',zh:'試驗',ex:'Each trial is independent.'},
 {id:'success',w:'success',ipa:'/səkˈses/',pos:'n.',zh:'成功',ex:'The second success occurs on the sixth trial.'},
 {id:'fixed',w:'fixed',ipa:'/fɪkst/',pos:'adj.',zh:'修好的',ex:'The sidewalk is fixed on a given day.'},
 {id:'penalty',w:'penalty',ipa:'/ˈpenəlti/',pos:'n.',zh:'罰款',ex:'You pay a penalty of 100 per day.'},
 {id:'before',w:'occurs before',ipa:'/bɪˈfɔːr/',pos:'phr.',zh:'先於',ex:'The fourth win occurs before the third loss.'}
],
units:{
0:{terms:['negbin','geometric','trial','success','memoryless'],en:['The number of failures before the k-th success follows a negative binomial distribution.']},
1:{terms:['before','success'],en:['Calculate the probability that the fourth win occurs before the third loss.']},
2:{terms:['success','trial'],en:['Calculate the probability that the second purchase is made by the sixth customer.']},
3:{terms:['geometric'],en:['The number of claims on a policy follows a geometric distribution with mean 0.4.']},
4:{terms:['memoryless','geometric'],en:['You know that at least 20 claims were submitted. How many claims do you expect?']}
}};
