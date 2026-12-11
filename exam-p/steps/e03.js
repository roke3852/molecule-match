window.STEPS=window.STEPS||{};
STEPS.e03={
vocab:[
 {id:'conditional',w:'conditional probability',ipa:'/kənˈdɪʃənəl ˌprɑːbəˈbɪləti/',pos:'n.',zh:'條件機率',ex:'A conditional probability uses only the outcomes in the given event.'},
 {id:'given',w:'given that',ipa:'/ˈɡɪvən ðæt/',pos:'phr.',zh:'已知、在…的條件下',ex:'Find the probability of a claim given that the driver is young.'},
 {id:'independent',w:'independent',ipa:'/ˌɪndɪˈpɛndənt/',pos:'adj.',zh:'獨立的',ex:'Independent events do not change each other’s probabilities.'},
 {id:'pairwise',w:'pairwise independent',ipa:'/ˈpɛrwaɪz ˌɪndɪˈpɛndənt/',pos:'adj.',zh:'兩兩獨立',ex:'Three events can be pairwise independent without being mutually independent.'},
 {id:'mutually',w:'mutually independent',ipa:'/ˈmjuːtʃuəli ˌɪndɪˈpɛndənt/',pos:'adj.',zh:'相互獨立',ex:'Mutual independence also requires the triple product rule.'},
 {id:'multrule',w:'multiplication rule',ipa:'/ˌmʌltɪplɪˈkeɪʃən ruːl/',pos:'n.',zh:'乘法規則',ex:'By the multiplication rule, P(A and B) equals P(B) times P(A given B).'},
 {id:'totalprob',w:'law of total probability',ipa:'/lɔː əv ˈtoʊtəl ˌprɑːbəˈbɪləti/',pos:'n.',zh:'全機率公式',ex:'The law of total probability averages over the groups.'},
 {id:'ofthose',w:'of those',ipa:'/əv ðoʊz/',pos:'phr.',zh:'在那些人之中（條件比例）',ex:'Of those with an irregular heartbeat, one third have high blood pressure.'},
 {id:'respectively',w:'respectively',ipa:'/rɪˈspɛktɪvli/',pos:'adv.',zh:'分別地',ex:'The probabilities are 0.1 and 0.2, respectively.'},
 {id:'tree',w:'tree diagram',ipa:'/triː ˈdaɪəˌɡræm/',pos:'n.',zh:'樹狀圖',ex:'Multiply along each branch of the tree diagram.'},
 {id:'twice',w:'twice as likely',ipa:'/twaɪs æz ˈlaɪkli/',pos:'phr.',zh:'機率是兩倍',ex:'An owner is twice as likely to buy collision coverage.'},
 {id:'exceeds',w:'exceeds by',ipa:'/ɪkˈsiːdz baɪ/',pos:'phr.',zh:'比…多（差距）',ex:'The probability of A exceeds the probability of B by 0.14.'},
 {id:'before',w:'before',ipa:'/bɪˈfɔːr/',pos:'prep.',zh:'在…之前（誰先發生）',ex:'Find the probability that a seven is rolled before an eight.'},
 {id:'required',w:'required',ipa:'/rɪˈkwaɪərd/',pos:'adj.',zh:'需要的（次數）',ex:'More than three calls are required to get one completed survey.'},
 {id:'atleastone',w:'at least one',ipa:'/æt liːst wʌn/',pos:'phr.',zh:'至少一個',ex:'At least one server fails with probability one minus the product.'},
 {id:'neither',w:'neither … nor',ipa:'/ˈniːðər … nɔːr/',pos:'phr.',zh:'兩者都不',ex:'Neither collision nor disability coverage is purchased.'},
 {id:'portion',w:'portion',ipa:'/ˈpɔːrʃən/',pos:'n.',zh:'比例、部分',ex:'Calculate the portion of patients with low blood pressure.'},
],
units:{
0:{terms:['conditional','given','multrule','independent','pairwise','mutually','totalprob','ofthose'],en:['The conditional probability of A given B is the probability of both, divided by the probability of B. Knowing that B happened shrinks the sample space to B.','Two events are independent when knowing one does not change the probability of the other. For independent events, the probability that both happen is the product of their probabilities.','Pairwise independence is weaker than mutual independence: for three events, the probability of all three must also equal the product.'],phr:[['given that B','condition on B'],['of those with B, 30% have A','P(A | B) = 0.3'],['independent','P(A ∩ B) = P(A)P(B)'],['before','race: P(A)/(P(A)+P(B))']]},
1:{terms:['conditional','tree','atleastone'],en:['When the condition is an "at least" event, compute its probability first, often with a complement, and then divide.']},
}};
