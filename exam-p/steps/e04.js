window.STEPS=window.STEPS||{};
STEPS.e04={
vocab:[
 {id:'bayes',w:"Bayes' theorem",ipa:'/beɪz ˈθɪərəm/',pos:'n.',zh:'貝氏定理',ex:"Bayes' theorem reverses the direction of a conditional probability."},
 {id:'prior',w:'prior probability',ipa:'/ˈpraɪər ˌprɑːbəˈbɪləti/',pos:'n.',zh:'事前機率',ex:'The prior probability is the group proportion before seeing the result.'},
 {id:'posterior',w:'posterior probability',ipa:'/pɑːˈstɪriər ˌprɑːbəˈbɪləti/',pos:'n.',zh:'事後機率',ex:'The posterior probability updates the prior after observing the event.'},
 {id:'policyholder',w:'policyholder',ipa:'/ˈpɑːləsiˌhoʊldər/',pos:'n.',zh:'保戶',ex:'A policyholder dies in the next year.'},
 {id:'smoker',w:'smoker / nonsmoker',ipa:'/ˈsmoʊkər/',pos:'n.',zh:'吸菸者／不吸菸者',ex:'Ten percent of policyholders are smokers.'},
 {id:'standard',w:'standard / preferred',ipa:'/ˈstændərd prɪˈfɜːrd/',pos:'adj.',zh:'標準體／優體',ex:'Preferred policyholders have lower mortality.'},
 {id:'mortality',w:'mortality',ipa:'/mɔːrˈtæləti/',pos:'n.',zh:'死亡率',ex:'Mortality is higher for the high-risk group.'},
 {id:'risk',w:'high-risk / low-risk',ipa:'/haɪ rɪsk/',pos:'adj.',zh:'高風險／低風險',ex:'The company classifies drivers as high-risk or low-risk.'},
 {id:'present',w:'present',ipa:'/ˈprɛzənt/',pos:'adj.',zh:'（疾病）存在的',ex:'The test is positive when the disease is present.'},
 {id:'indicate',w:'indicate',ipa:'/ˈɪndɪˌkeɪt/',pos:'v.',zh:'顯示、表明',ex:'The test indicates the disease in five percent of cases.'},
 {id:'positive',w:'positive / negative',ipa:'/ˈpɑːzətɪv/',pos:'adj.',zh:'陽性／陰性',ex:'Given a positive test, find the probability of disease.'},
 {id:'survive',w:'survive',ipa:'/sərˈvaɪv/',pos:'v.',zh:'存活',ex:'Given that the patient survived, find the probability the patient was critical.'},
 {id:'classified',w:'classified as',ipa:'/ˈklæsɪfaɪd æz/',pos:'phr.',zh:'被歸類為',ex:'Patients are classified as critical, serious, or stable.'},
 {id:'twicelikely',w:'twice as likely',ipa:'/twaɪs æz ˈlaɪkli/',pos:'phr.',zh:'機率是兩倍',ex:'Light smokers are twice as likely to die as nonsmokers.'},
 {id:'halfas',w:'half as likely',ipa:'/hæf æz ˈlaɪkli/',pos:'phr.',zh:'機率是一半',ex:'They are only half as likely to die as heavy smokers.'},
 {id:'proportion',w:'proportion of',ipa:'/prəˈpɔːrʃən əv/',pos:'phr.',zh:'占…的比例',ex:'Determine the proportion of employees in their first five years.'},
],
units:{
0:{terms:['bayes','prior','posterior','policyholder'],en:["Bayes' theorem answers questions of the form: given that we observed a result, which group did it come from? Multiply each group's proportion by the probability of the result in that group. Then divide the chosen group's product by the sum of all the products.",'The denominator is the total probability of the result. Laying the numbers out in a table makes the calculation hard to get wrong.'],phr:[['given that the policyholder died','condition on the result'],['was a smoker','which group (posterior)']]},
1:{terms:['positive','present','indicate','mortality'],en:['For medical test questions, think about ten thousand people. Count the true positives and the false positives. The chance of disease given a positive test is true positives divided by all positives.']},
2:{terms:['twicelikely','halfas','risk','classified'],en:['When the problem only gives ratios between groups, let the smallest probability be p and write the others as multiples. In the posterior probability, p cancels.']},
}};
