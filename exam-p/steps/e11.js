window.STEPS=window.STEPS||{};
STEPS.e11={
vocab:[
 {id:'joint',w:'joint distribution',ipa:'/dʒɔɪnt/',pos:'n.',zh:'聯合分配',ex:'The joint density of X and Y is f(x, y).'},
 {id:'indep',w:'independent',ipa:'/ˌɪndɪˈpendənt/',pos:'adj.',zh:'獨立的',ex:'X and Y are independent random variables.'},
 {id:'region',w:'region',ipa:'/ˈriːdʒən/',pos:'n.',zh:'區域',ex:'The density is positive in the region 0 < x < y < 1.'},
 {id:'integral',w:'double integral',ipa:'/ˈdʌbəl ˈɪntɪɡrəl/',pos:'n.',zh:'雙重積分',ex:'Set up the double integral over the region.'},
 {id:'cdf',w:'cumulative distribution function',ipa:'/ˈkjuːmjələtɪv/',pos:'n.',zh:'累積分配函數',ex:'The joint cumulative distribution function is F(x, y).'},
 {id:'atleast',w:'at least one',ipa:'/æt liːst wʌn/',pos:'phr.',zh:'至少一個',ex:'The device fails when at least one component fails.'},
 {id:'absdiff',w:'absolute difference',ipa:'/ˈæbsəluːt ˈdɪfrəns/',pos:'n.',zh:'差的絕對值',ex:'X is the absolute difference of the two dice.'},
 {id:'rolled',w:'rolled',ipa:'/roʊld/',pos:'v.',zh:'擲（骰子）',ex:'Two fair dice are rolled.'},
],
units:{
0:{terms:['joint','indep'],en:['A joint distribution describes two random variables at the same time.','The total loss is the sum of the two losses X and Y.']},
1:{terms:['indep','joint'],en:['X and Y are independent if the joint density factors into the two marginal densities.']},
2:{terms:['joint','cdf','region','integral'],en:['The joint cumulative distribution function is the probability that both variables are at most x and y.','To find a probability, integrate the density over the region.']},
3:{terms:['joint','cdf'],en:['Two discrete random variables have the joint probabilities shown in the table.']},
4:{terms:['joint','rolled'],en:['Find the probability function of X + Y.']},
5:{terms:['region','integral'],en:['Calculate the probability that X is less than 0.5 and Y is less than 0.4.']},
6:{terms:['region','atleast'],en:['It is easier to compute the complement than to integrate over the larger region.']}
}};
