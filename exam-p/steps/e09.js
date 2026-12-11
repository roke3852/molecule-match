window.STEPS=window.STEPS||{};
STEPS.e09={
vocab:[
 {id:'percentile',w:'percentile',ipa:'/pərˈsɛntaɪl/',pos:'n.',zh:'百分位數',ex:'What is the 25th percentile of the distribution?'},
 {id:'median',w:'median',ipa:'/ˈmiːdiən/',pos:'n.',zh:'中位數',ex:'Calculate the median loss size.'},
 {id:'quartile',w:'quartile',ipa:'/ˈkwɔːrtaɪl/',pos:'n.',zh:'四分位數',ex:'The first quartile is the 25th percentile.'},
 {id:'samplemed',w:'sample median',ipa:'/ˈsæmpəl ˈmiːdiən/',pos:'n.',zh:'樣本中位數',ex:'Let g(x) be the sample median as a function of x.'},
 {id:'distinct',w:'distinct',ipa:'/dɪˈstɪŋkt/',pos:'adj.',zh:'互不相同的',ex:'The sample consists of ten distinct data points.'},
 {id:'elapsed',w:'elapsed',ipa:'/ɪˈlæpst/',pos:'adj.',zh:'經過的（時間）',ex:'Find the number of elapsed days before registration.'},
 {id:'range',w:'range',ipa:'/reɪndʒ/',pos:'n.',zh:'全距（最大 − 最小）',ex:'What is the probability that the range of the sample equals 3?'},
 {id:'symmetricabout',w:'symmetric about',ipa:'/sɪˈmɛtrɪk əˈbaʊt/',pos:'phr.',zh:'以…為中心對稱',ex:'The density is symmetric about t = 6.5.'},
 {id:'difference',w:'difference between',ipa:'/ˈdɪfərəns bɪˈtwiːn/',pos:'phr.',zh:'兩者的差',ex:'Calculate the difference between the 30th and 70th percentiles.'},
],
units:{
0:{terms:['percentile','median','samplemed'],en:['The 100p-th percentile of a continuous distribution is the value where the distribution function equals p. The median is the 50th percentile.','For a sample with an even number of items, the sample median is the average of the two middle items.']},
1:{terms:['percentile','quartile'],en:['To find a percentile, set the distribution function equal to p and solve for x. For tail-type distributions it is easier to set the survival function equal to one minus p.']},
2:{terms:['percentile','symmetricabout'],en:['If the distribution function jumps past p at some point, that point is the percentile.']},
}};
