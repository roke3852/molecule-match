window.STEPS=window.STEPS||{};
STEPS.e19={
vocab:[
 {id:'binomial',w:'binomial distribution',ipa:'/baɪˈnoʊmiəl/',pos:'n.',zh:'二項分配',ex:'The number of defective screws follows a binomial distribution.'},
 {id:'bernoulli',w:'Bernoulli',ipa:'/bɜːrˈnuːli/',pos:'n.',zh:'白努利（兩點）',ex:'A Bernoulli variable takes the value 1 with probability p.'},
 {id:'hyper',w:'hypergeometric',ipa:'/ˌhaɪpərˌdʒiːəˈmetrɪk/',pos:'adj.',zh:'超幾何的',ex:'Sampling without replacement gives a hypergeometric distribution.'},
 {id:'trinomial',w:'trinomial',ipa:'/traɪˈnoʊmiəl/',pos:'adj.',zh:'三項的',ex:'The trinomial distribution has three possible outcomes.'},
 {id:'replacement',w:'with replacement',ipa:'/rɪˈpleɪsmənt/',pos:'phr.',zh:'有放回',ex:'Five balls are selected with replacement.'},
 {id:'independent',w:'independent',ipa:'/ˌɪndɪˈpendənt/',pos:'adj.',zh:'獨立的',ex:'The tosses are independent.'},
 {id:'defective',w:'defective',ipa:'/dɪˈfektɪv/',pos:'adj.',zh:'有瑕疵的',ex:'Fifteen of the screws are defective.'},
 {id:'atleast',w:'at least',ipa:'/ət liːst/',pos:'phr.',zh:'至少',ex:'Calculate the probability that at least two are defective.'}
],
units:{
0:{terms:['bernoulli','binomial','independent'],en:['A Bernoulli random variable takes the value 1 with probability p.']},
1:{terms:['binomial','independent','atleast','replacement'],en:['The number of successes in n independent trials follows a binomial distribution.','Calculate the probability that at least two are defective.']},
2:{terms:['defective','replacement','binomial'],en:['Screws are selected with replacement.']},
3:{terms:['hyper','replacement'],en:['Without replacement, the number of defective items is hypergeometric.']},
4:{terms:['hyper','defective'],en:['Repeat the example, but assume screws are not replaced.']},
5:{terms:['trinomial','independent'],en:['The trinomial distribution has three possible outcomes on each trial.']},
6:{terms:['trinomial','atleast'],en:['Calculate the probability of at least two preferred policies.']}
}};
