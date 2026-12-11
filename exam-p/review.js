/* 每課總複習：一課一頁（原創內容） */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D={"c01":{"t":"集合","one":"把文字翻成集合圖，再用「加、減、補」算面積。三個工具：補集、排容、拆成互斥的塊。","map":[["都沒有／neither／沒發生","1 − P(聯集)","(A∪B)′"],["A 或 B（至少一個）","P(A)+P(B)−P(A∩B)","A∪B"],["只有 A","P(A) − P(A∩B)","A∩B′"],["只發生其中一個","兩個「只有」相加","(A∩B′)∪(A′∩B)"],["最大／最小可能","交集的上下界","P(A∩B) 的範圍"],["三個集合","加單個、減兩兩、加三個","A∪B∪C"]],"forms":["comp","incl2","incl3","only","sym","demorgan","bounds"],"pts":["先用最內層（三個都發生）填圖，再往外一層層填，不容易重複算。","所有的敘述都先改成「恰好哪幾個集合」的塊，最後相加。","交集的最大值 = min(P(A), P(B))；最小值 = max(0, P(A)+P(B)−1)。"],"traps":["「至少一個」包含兩個都發生；「恰好一個」不包含。","互斥是「不可能同時發生」，和獨立（乘起來）不是同一件事。","排容原理的最後一項正負號常寫反：三個集合的三重交集是加號。"],"fast":["畫圖、標數字、檢查全部加起來是 1。","算「至少」的題，先看補集（一個都沒有）是不是比較好算。"]},"c02":{"t":"排列組合","one":"先決定「順序重不重要」，再決定「有沒有放回」。大部分題目是組合除以組合。","map":[["順序重要","P(n,k) = n!/(n−k)!","P(n,k)"],["不看順序","C(n,k)","C(n,k)"],["有重複的字母／物件","n! ÷ 各重複數的階乘","n!/(n₁!n₂!…)"],["不放回抽 n 個","超幾何：組合除以組合","C(a,x)C(b,k−x)/C(n,k)"],["放回抽樣","每次獨立，直接相乘","(1/N)ᵏ"],["沒有人拿到自己的","錯排（用排容原理）","!n"]],"forms":["mprin","fact","permk","comb","multi","hyper","repl","derange"],"pts":["超幾何的分子是「每一類各選多少」的組合相乘，分母是總選法。","分堆問題先用 n!/(各堆階乘) 再看堆是否有區別、要不要再除以相同大小堆的排列。","抽到「至少一個」就用補集：1 − 一個都沒抽到。"],"traps":["組合與排列搞混：不看順序用 C，看順序用 P。","放回與不放回混用：不放回每次的總數會變。","計算機輸入 C(n,k) 時 n、k 順序不要顛倒。"],"fast":["先寫成 C(..) × C(..)/C(..) 的形狀，再一次輸入計算機。","答案一定介於 0 和 1，超過就是漏了分母。"]},"c03":{"t":"條件機率","one":"條件機率就是「縮小樣本空間」：在 B 發生的世界裡，A 佔幾成。","map":[["已知…，求…的機率","P(A|B) = P(A∩B)/P(B)","P(A|B)"],["兩件事都發生","乘法規則：P(A) × P(B|A)","P(A∩B)"],["分情況（好天氣／壞天氣）","全機率：各情況加權相加","P(A) = ΣP(A|Bᵢ)P(Bᵢ)"],["獨立","P(A∩B) = P(A)P(B)，補集也獨立","A ⫫ B"],["依序、一直到成功","幾何：失敗次數乘機率","P(N=k)"],["誰先發生","race：自己占總機率的比例","P(A先)"]],"forms":["mult","condprob","indep","indepcomp","totalp","seq","mutual","geomwait","race"],"pts":["畫樹狀圖：每個分枝是條件機率，同一條路徑相乘、不同路徑相加。","獨立的檢查：P(A∩B) 是否等於 P(A)P(B)。","「至少一次成功」= 1 − (全部失敗)。"],"traps":["P(A|B) 和 P(B|A) 不同，分母是「已知的那個」。","兩兩獨立不代表三個一起獨立。","互斥且機率非零的事件一定不獨立。"],"fast":["分母永遠是「條件」的機率。","先畫樹，再回頭填數字。"]},"c04":{"t":"貝氏定理","one":"先算「全機率」（分母），再算「某一群占的比例」（分子）。","map":[["已知結果，反推原因","貝氏：分子 ÷ 全機率","P(Bᵢ|A)"],["分成幾群的比例已知","全機率：各群比例 × 該群機率","P(A) = ΣP(A|Bᵢ)P(Bᵢ)"],["不想算機率","用人數想（自然頻率）","1000 人表"],["給倍數關係","設一個未知數，用比例解","P(A) = k·P(B)"],["連續依序","條件機率連乘","P(A₁∩A₂∩…)"]],"forms":["totalp","natfreq","condprob","ratiorel","seq","mult"],"pts":["把比例換成人數（例如 1000 人）最不容易出錯。","後驗機率加起來要等於 1，可以用來檢查。","「陽性」題：分母包含真陽性與偽陽性。"],"traps":["不要把 P(陽性|有病) 當成 P(有病|陽性)。","基礎比率很小時，偽陽性可能比真陽性多。","忘了分母要加總所有群。"],"fast":["先寫表格：群、比例、機率、乘積，最後一欄的和就是分母。"]},"c05":{"t":"隨機變數","one":"分配函數 F、機率函數 p、密度 f 是一體三面；離散看跳躍，連續看面積。","map":[["離散","p(x)：每個點的機率","p(x) = P(X=x)"],["連續","f(x)：面積才是機率","f(x), ∫f = 1"],["F 的跳躍","跳躍高度就是點機率","F(x)−F(x⁻)"],["有一段連續又有點","混合型：連續部分 + 點質量","F = 連續 + 跳躍"],["總和／面積必須是 1","解常數 c","Σp = 1, ∫f = 1"]],"forms":["pmf","pdf","jump","mixed","total","geomser"],"pts":["F 是累積：由 F 看 P(a < X ≤ b) = F(b) − F(a)。","解常數 c：讓所有機率（或面積）加起來等於 1。","F 對 x 微分得 f；f 對 x 積分得 F。"],"traps":["連續變數 f(x) 可以大於 1，只有面積不能超過 1。","離散變數的 < 與 ≤ 不同；連續則相同。","混合型的 F 在跳躍點取右極限。"],"fast":["先畫 F 的圖，跳躍與斜坡一眼看出來。"]},"c06":{"t":"隨機變數的條件機率","one":"在「已知超過 d」的條件下，把機率重新分配。","map":[["已知損失 > d","P(X > x | X > d) = S(x)/S(d)","P(X>x | X>d)"],["只看有給付時","每次給付的分配","Y = X | X>d"],["自負額 d","付款 = (X − d)⁺","Y = (X−d)⁺"],["有理賠條件下","縮小樣本空間再重新正規化","P(A | 理賠)"]],"forms":["survratio","perpay","deduct","condprob","mixed"],"pts":["條件分配的分母是「條件事件」的機率，不是 1。","自負額題：付款 0 的機率也要算進去（混合型）。","存活函數比值最乾淨：S(x)/S(d)。"],"traps":["「每次損失」和「每次給付」的分母不同，差在是否包含 0。","別忘了條件之後的值域改變了。"],"fast":["先決定是「每次損失」還是「每次給付」，這會決定分母。"]},"c07":{"t":"期望值","one":"期望值 = 平衡點，也等於存活函數底下的面積。","map":[["離散","Σ x × p(x)","E[X] = Σx·p"],["連續","∫ x f(x) dx","E[X] = ∫x·f"],["非負變數","∫ S(x) dx（存活函數）","E[X] = ∫S(x)dx"],["有上限 u","E[min(X, u)] = ∫₀ᵘ S(x) dx","E[X∧u]"],["有免賠額 d","E[(X − d)⁺] = ∫_d^∞ S(x) dx","E[(X−d)⁺]"],["線性","E[aX + b] = aE[X] + b","E[aX+b]"]],"forms":["meand","meanc","meansurv","limitexp","deductexp","linmean","gfun"],"pts":["非負變數用存活函數積分，常比直接積 x·f(x) 快很多。","E[g(X)] 不等於 g(E[X])，要用 ∫ g(x)f(x)dx。","限額 + 免賠額：兩個都有時，積分範圍是 d 到 u。"],"traps":["E[X²] 不是 E[X]²。","混合型分配要把連續部分和點質量分開加。"],"fast":["先畫 S(x) 的圖，要求的就是某一段的面積。"]},"c08":{"t":"變異數與動差","one":"變異數 = 離平均多遠（平方）的平均。計算用 E[X²] − E[X]²。","map":[["一般","Var = E[X²] − E[X]²","Var(X)"],["線性變換","Var(aX+b) = a²Var(X)","Var(aX+b)"],["獨立相加","Var(X+Y) = Var X + Var Y","Var(X+Y)"],["只有兩個值","兩點捷徑：(差)² × p × q","Var = (b−a)²pq"],["相對分散","變異係數 = σ/μ","CV = σ/μ"],["偏態／峰態","三階、四階中心動差","E[(X−μ)³], E[(X−μ)⁴]"]],"forms":["varalt","varlin","varind","bernvar","cv","skew","central3","kurt"],"pts":["常數不影響變異數；縮放 a 倍，變異數 a² 倍。","兩點分配：Var = (b − a)² p(1 − p)。","由原點動差算中心動差：展開後換成 E[X]、E[X²]、E[X³]。"],"traps":["獨立才能直接相加變異數；不然要加共變異數。","標準差不是變異數：σ 是平方根。","Var(aX + b) 的 b 要丟掉。"],"fast":["先算 E[X]、E[X²]，再相減；兩個都先 sto→ 存起來。"]},"c09":{"t":"百分位數","one":"第 p 百分位 = 讓 F(x) = p 的 x；先寫出 F，再反解。","map":[["第 p 百分位","解 F(x) = p","F(x) = p"],["中位數","解 F(x) = 0.5","F(m) = 0.5"],["對稱分配","百分位對稱：第 p 與第 1−p","F(μ+t) = 1−F(μ−t)"],["樣本中位數","排序後取中間那個","中間值"],["全距／順序統計","用計數看有幾個落在某區間","X₍ₖ₎"]],"forms":["pctl","median","pctlsym","smedian","ordcount"],"pts":["連續：直接解 F(x) = p。離散：找第一個 F ≥ p 的點。","已知百分位反推參數：把兩個百分位寫成兩條方程式。","指數：x = −θ ln(1 − p)。"],"traps":["離散變數的百分位可能落在跳躍點上。","1 − p 與 p 搞反：存活函數 S = 1 − F。"],"fast":["先畫 F 的圖，從高度 p 水平畫到曲線，再往下讀 x。"]},"c10":{"t":"眾數","one":"眾數 = 密度（或機率）最高的點。連續用微分，離散比較相鄰兩項。","map":[["連續","f′(x) = 0 並檢查最大","f′(x) = 0"],["離散","比較 p(k+1)/p(k) 與 1","p(k+1)/p(k) ≥ 1"],["混合型","比較各段的最高點","max f(x)"]],"forms":["mode","modedisc","modemix"],"pts":["連續：對 ln f 微分常比對 f 微分好算。","離散：p(k+1)/p(k) ≥ 1 時機率還在往上，找比值掉到 1 以下的位置。","邊界也要檢查：最大值可能在區間端點。"],"traps":["密度不是單峰時，要比較每一個局部最大。","離散眾數可能有兩個（比值剛好等於 1）。"],"fast":["先畫圖找可能的峰，再用微分確認。"]},"c11":{"t":"聯合分配","one":"聯合分配要先畫「區域」。機率 = 區域上的面積（或加總）。","map":[["離散","聯合機率表：加格子","P(X=x, Y=y)"],["連續","區域上的雙重積分","∬f(x,y)dxdy"],["長方形","四個角：F(b,d) − F(a,d) − F(b,c) + F(a,c)","F(b,d)−F(a,d)−F(b,c)+F(a,c)"],["獨立","聯合 = 邊際相乘","f = g(x)h(y)"],["和 X+Y","把表上的格子依和歸類","P(X+Y=s)"]],"forms":["jtable","sumdist","jointF","rect","jointf","region","indepj"],"pts":["先畫區域，標出積分上下限，再決定先積哪個變數。","獨立的檢查：密度能分解成 g(x)h(y) 且區域是長方形。","F(x,y) 是左下角的累積，F 對 x 與 y 各微分一次得 f。"],"traps":["區域不是長方形時，不可能獨立。","積分上下限的順序別弄反（外層是常數）。","忘了檢查整體積分是 1。"],"fast":["畫區域 → 切片 → 積分；所有題目大概都是這三步。"]},"c12":{"t":"均勻分配","one":"均勻 = 密度是常數 1/(b − a)，所以機率就是「長度比」或「面積比」。","map":[["一維","P = 區域長度 ÷ 總長度","X ~ U(a,b)"],["二維均勻","P = 區域面積 ÷ 總面積","P = A(R)/A(Ω)"],["平均與變異數","(a+b)/2，(b−a)²/12","(a+b)/2, (b−a)²/12"],["條件在某一段","縮小範圍重新均勻","X | X>b ~ U(b,c)"],["離散均勻","n 個點，等機率","P(X=k) = 1/n"]],"forms":["unifdef","unifmv","unifcond","unifgeo","discunif","dedu"],"pts":["二維均勻題：畫圖、算面積；不需要積分。","條件分配仍是均勻，只是範圍變小。","免賠額與上限題：把均勻拆成「不付、部分付、全額付」三段。"],"traps":["二維均勻，邊際分配通常不是均勻（例如三角形區域）。","密度 = 1/面積，不是 1/長度。"],"fast":["先畫圖，用幾何面積；省下大量積分時間。"]},"c13":{"t":"邊際分配","one":"邊際 = 把另一個變數「積掉」（或加掉）。表格就是加列、加欄。","map":[["離散","加每一列／每一欄","p_X(x) = Σ_y p"],["連續","對另一個變數積分","f_X(x) = ∫f dy"],["積分範圍","固定 x，看 y 跑多長","y 從 … 到 …"],["獨立","聯合 = 邊際相乘","f_X·f_Y"]],"forms":["marg","margd","margl","indepj"],"pts":["邊際密度的積分範圍可能依賴 x，畫圖最清楚。","邊際的總面積一定是 1，可作為檢查。","獨立的檢查：f(x,y) = f_X(x)·f_Y(y)。"],"traps":["積分範圍沒隨 x 變，就會算出常數而不是 x 的函數。","支撐集（有值的範圍）要寫完整，例如 0 < x < 1。"],"fast":["畫區域，在 x 上畫一條垂直線，線穿過區域的長度就是積分範圍。"]},"c14":{"t":"聯合動差","one":"E[g(X,Y)] = 每個點的 g 乘機率後加總（或積分）。","map":[["E[XY]","每格 xy·p","E[XY]"],["獨立","E[XY] = E[X]E[Y]","E[XY] = E[X]E[Y]"],["最大／最小","E[max] + E[min] = E[X] + E[Y]","max + min = X + Y"],["對稱","左右對稱的變異數簡化","E[g] 對稱"],["用動差算變異數","E[X²] − E[X]²","E[X²]−E[X]²"]],"forms":["expg","expind","minmax","symm0","mvar"],"pts":["先決定要算 g(x,y)，再看是離散逐格或連續雙重積分。","max(X,Y) + min(X,Y) = X + Y，常用來簡化。","對稱區域與對稱函數：只算一半再乘 2。"],"traps":["E[XY] ≠ E[X]E[Y]，除非獨立。","E[max] 不等於 max(E[X], E[Y])。"],"fast":["E[X+Y] = E[X] + E[Y] 永遠成立，不需要獨立。"]},"c15":{"t":"共變異數","one":"Cov 看兩個變數「同向還是反向」；相關係數是把它標準化到 −1 到 1。","map":[["定義","Cov = E[XY] − E[X]E[Y]","Cov(X,Y)"],["線性組合的變異數","Var(aX+bY) = a²VarX + b²VarY + 2abCov","Var(aX+bY)"],["相關係數","ρ = Cov/(σ_Xσ_Y)","ρ"],["獨立","Cov = 0（反過來不一定）","Cov = 0"],["雙線性","Cov(aX+b, cY+d) = ac × Cov","Cov(aX+b, cY+d)"]],"forms":["cov","varsum","corr","indcov","covbil"],"pts":["Var(X+Y) 與 Var(X−Y) 的差別只在交叉項的符號。","相關係數不受線性變換影響（斜率為正時）。","Cov 對每一邊都是線性的，可以逐項展開。"],"traps":["Cov = 0 不代表獨立。","相關係數必須在 −1 與 1 之間，超出就是算錯。","Var(aX − bY) 的交叉項是 −2ab·Cov。"],"fast":["先算 E[XY]、E[X]、E[Y] 三個數字，再套 Cov 公式。"]},"c16":{"t":"條件分配","one":"條件密度 = 聯合 ÷ 邊際。在 X = x 的「切片」上，把面積重新壓成 1。","map":[["條件密度","f(y|x) = f(x,y)/f_X(x)","f(y|x)"],["條件機率","對條件密度積分","P(Y∈A | X=x)"],["由邊際與條件造聯合","f(x,y) = f_X(x)f(y|x)","f(x,y)"],["均勻區域","切片仍是均勻","f(y|x) = 1/長度"],["連續版貝氏","分子聯合，分母邊際","f(x|y)"]],"forms":["condden","condint","jointfrom","condunif","bayesc"],"pts":["固定 x，看 y 的範圍，再除以那一片的面積。","條件分配的總面積是 1，可作檢查。","貝氏：先寫聯合，再除以邊際（全機率）。"],"traps":["條件的範圍會依 x 改變，不是固定值。","別把聯合密度當成條件密度。"],"fast":["想像切一片，再把這一片放大到面積 1。"]},"c17":{"t":"條件動差","one":"條件平均、條件變異數都是 x 的函數；先把 x 當成已知。","map":[["條件平均","E[Y|X=x] = ∫ y f(y|x) dy","E[Y|X=x]"],["條件變異數","Var(Y|X=x)","Var(Y|X=x)"],["均勻切片","平均＝中點，變異數 = 長度²/12","(c+d)/2, (d−c)²/12"],["條件在事件上","縮小範圍重新平均","E[Y | Y>a]"],["後驗平均","貝氏更新後的平均","E[Θ | 資料]"]],"forms":["condmean","condvar","condunifmv","condevent","posterior"],"pts":["均勻切片的平均與變異數直接用公式，免積分。","條件在事件（例如 X > a）時，要先重新正規化。","後驗平均 = 以後驗密度算的 E。"],"traps":["E[Y|X] 是隨機變數，不是常數。","條件變異數要以條件平均為中心。"],"fast":["畫切片、找中點、量長度，三步就完成均勻題。"]},"c18":{"t":"雙重期望","one":"把問題拆成兩層：先在「每一群」裡算，再對群做平均。","map":[["平均","E[X] = E[E[X|Y]]","E[E[X|Y]]"],["變異數","Var X = E[Var(X|Y)] + Var(E[X|Y])","Var X = E[Var] + Var[E]"],["複合分配","總和 = 次數 × 嚴重度","S = X₁+…+X_N"],["兩值的變異數捷徑","兩個值的 (差)² × p × q","(b−a)²pq"],["混合 Poisson","平均與變異數分開算","Λ ~ Gamma"]],"forms":["dblexp","condvarf","indvar","condmean","poismix"],"pts":["條件變異數公式的兩塊：組內的平均 + 組間的變異。","先算每一群的平均與變異數，列成小表格。","複合 Poisson：Var = λ·E[X²]。"],"traps":["只算 E[Var] 會漏掉組間差異。","Var(E[X|Y]) 是「群平均」本身的變異數，需要加權。"],"fast":["先分群、再算每群的 μ 與 σ²，最後套兩塊相加。"]},"c19":{"t":"二項分配","one":"固定 n 次、獨立、每次成功機率 p：數成功次數。","map":[["恰好 k 次","C(n,k)pᵏ(1−p)ⁿ⁻ᵏ","C(n,k)pᵏqⁿ⁻ᵏ"],["至少一次","1 − (1−p)ⁿ","1−qⁿ"],["平均與變異數","np，np(1−p)","np, npq"],["同 p 相加","Bin(n₁,p)+Bin(n₂,p) = Bin(n₁+n₂,p)","Bin(n₁+n₂, p)"],["不放回","超幾何","Hyper(N,K,n)"],["三類別","trinomial 共變異數為負","Trinomial"]],"forms":["binompmf","binommv","binomtail","binomsum","hypermv","trinom","trinomcov"],"pts":["「至少／至多」多半用補集比較快。","二項近似常態：平均 np，標準差 √(np(1−p))，加連續性校正。","超幾何的變異數多一個有限母體校正 (N−n)/(N−1)。"],"traps":["n 次不是獨立時不能用二項。","三類別共變異數是 −np₁p₂，永遠為負。"],"fast":["先確認「固定 n、獨立、同 p」三件事。"]},"c20":{"t":"負二項與幾何","one":"數「失敗次數」直到第 r 次成功：幾何是 r = 1 的特例。","map":[["第 k 次失敗後成功","p(1−p)ᵏ","p·qᵏ"],["等到第一次成功","幾何：平均 (1−p)/p","Geo(p)"],["等到第 r 次成功","負二項：平均 r(1−p)/p","NB(r,p)"],["無記憶性","已經失敗 m 次，剩下的分配一樣","P(N≥m+k | N≥m)"],["尾巴","P(N ≥ k) = (1−p)ᵏ","P(N≥k) = qᵏ"],["換成二項","「第 r 次成功前至多 k 次失敗」＝ 前 r+k−1 次至少 r 次成功","P(NB≤k) = P(Bin≥r)"]],"forms":["geompmf","geomtail","geommem","nbpmf","nbmv","nbvsbin","ariggeom"],"pts":["注意題目數的是「失敗次數」還是「總次數」。","幾何尾巴 P(N ≥ k) 很乾淨，不用加總。","負二項 = r 個獨立幾何相加。"],"traps":["從 0 數起與從 1 數起，平均差 1。","負二項的公式裡，r 在分子（r(1−p)/p）。"],"fast":["先決定「數什麼」，再套對應的平均公式。"]},"c21":{"t":"卜瓦松分配","one":"稀有事件的次數：平均 = 變異數 = λ。時間拉長，λ 同比例變大。","map":[["機率","e^(−λ)λᵏ/k!","e^{−λ}λᵏ/k!"],["平均與變異數","都是 λ","E = Var = λ"],["兩條獨立的流","λ 相加","N₁+N₂ ~ Poi(λ₁+λ₂)"],["稀釋（挑出一部分）","λp，仍是 Poisson","Poi(λp)"],["眾數","⌊λ⌋","⌊λ⌋"],["至少 k／截斷","條件在「N ≥ k」","P(N=k | N≥j)"],["混合 Poisson","Var = E[λ] + Var(λ)","Λ 隨機"]],"forms":["poispmf","poismv","poissum","poisthin","poismode","poistrunc","poisexcess","poismix"],"pts":["「每小時 3 次」→ 2 小時是 λ = 6，不是 9。","挑出的那一部分（稀釋）獨立於剩下的部分。","免賠額 d：賠付次數 = 超過 d 的那一部分，仍是 Poisson。"],"traps":["λ 的單位要和時間匹配。","截斷的期望不是 λ，要用條件平均。"],"fast":["e 的指數要用 2nd ln 與 (−) 負號。"]},"c22":{"t":"指數分配","one":"等待時間：無記憶。平均 θ，存活函數 e^(−x/θ)。","map":[["存活","S(x) = e^(−x/θ)","S(x) = e^{−x/θ}"],["百分位","x = −θ ln(1−p)","−θ ln(1−p)"],["無記憶性","剩下的壽命分配不變","P(X>s+t | X>s)"],["免賠額 d","平均賠付 θe^(−d/θ)","E[(X−d)⁺]"],["最小值","速率相加","min(X₁,…,Xₙ)"],["兩個指數比賽","先發生的機率 = 自己的速率占比","P(X₁<X₂)"],["n 個相加","伽瑪","Σ Xᵢ ~ Gamma"]],"forms":["expcdf","expperc","expmem","expded","explim","expdedvar","expmin","exprace","expgamma"],"pts":["指數＋免賠額 → 超過 d 的部分仍是指數（平均不變）。","存活函數乘起來：獨立的最小值速率相加。","伽瑪：n 個指數相加，用 Poisson 的和算機率。"],"traps":["平均是 θ（或 1/λ）：看題目給的是速率還是平均。","每次損失與每次給付的分母不同。"],"fast":["先把 S(x) 畫出來，要求的多半是某一段的面積。"]},"c23":{"t":"常態分配","one":"標準化 z = (x − μ)/σ；查表只用正的 z，負的用對稱。","map":[["標準化","z = (x − μ)/σ","z = (x−μ)/σ"],["百分位","x = μ + z × σ","x = μ + zσ"],["獨立線性組合","平均與變異數直接算","aX+bY ~ N"],["n 個的平均","N(μ, σ²/n)","X̄ ~ N(μ, σ²/n)"],["截尾平均","μ + σφ(z)/(1 − Φ(z))","E[X | X>a]"]],"forms":["normstd","normpct","normlin","normavg","normtrunc"],"pts":["和：平均相加、變異數相加（不是標準差）。","Φ(−z) = 1 − Φ(z)。","p 百分位 z：0.8→0.842、0.9→1.282、0.95→1.645、0.975→1.96。"],"traps":["查表時小心：表通常是左尾 Φ(z)。","把標準差當變異數代入。","n 個相加的標準差是 σ√n，不是 nσ。"],"fast":["畫一條常態曲線，把所求面積塗起來，再決定查表方向。"]},"c24":{"t":"二元常態","one":"二元常態的條件分配仍然是常態，平均沿著回歸線走。","map":[["條件平均","μ_Y + ρ(σ_Y/σ_X)(x − μ_X)","E[Y|X=x]"],["條件變異數","σ_Y²(1 − ρ²)","Var(Y|X=x)"],["線性組合","仍是常態","aX+bY"],["由斜率反推","ρ = 斜率 × σ_X/σ_Y","ρ = β·σ_X/σ_Y"]],"forms":["bvcond","bvlin","bvslope"],"pts":["條件變異數與 x 無關，只跟 ρ 有關。","aX + bY 的變異數要包含交叉項 2abρσ_Xσ_Y。","ρ = 0 時，二元常態才代表獨立。"],"traps":["只有二元常態「不相關」才等於「獨立」。","斜率與 ρ 差一個 σ 比。"],"fast":["先寫條件平均與條件變異數，再用標準化。"]},"c25":{"t":"中央極限定理","one":"很多個獨立項的和（或平均）近似常態：平均 nμ，標準差 σ√n。","map":[["和","近似 N(nμ, nσ²)","S ≈ N(nμ, nσ²)"],["平均","近似 N(μ, σ²/n)","X̄ ≈ N(μ, σ²/n)"],["離散整數值","連續性校正 ±0.5","P(S≥k−0.5)"],["由機率反推 n 或百分位","寫成 z 的方程式","Φ(z) = p"],["混合型","注意點質量","點質量"]],"forms":["cltmean","cltsum","cltpct","cltcc"],"pts":["標準步驟：先寫總和的平均與標準差，再標準化，再查表。","連續性校正：P(S ≥ k) 改成 P(S ≥ k − 0.5)。","反推 n：令 z 值對應已知機率，解 √n。"],"traps":["忘了把標準差乘 √n。","離散變數不加連續性校正，答案會偏。"],"fast":["先決定是和還是平均，再套對應公式。"]},"c26":{"t":"順序統計量","one":"最大、最小與第 k 小：用「F 的 n 次方」和「S 的 n 次方」。","map":[["最大值","F_max(x) = F(x)ⁿ","F_max = Fⁿ"],["最小值","S_min(x) = S(x)ⁿ","S_min = Sⁿ"],["指數最小值","速率相加 nλ","Exp(nλ)"],["第 k 小","二項式：至少 k 個 ≤ x","X₍ₖ₎"],["均勻的期望","k/(n+1) 倍的長度","E = k/(n+1)"]],"forms":["ordmax","ordmin","ordexp","ordk","orduni"],"pts":["最大值：所有人都 ≤ x；最小值：所有人都 > x。","均勻 (0,1) 的第 k 小：期望 k/(n+1)。","第 k 小的 CDF：至少 k 個 ≤ x 的二項機率。"],"traps":["最大值用 F^n，最小值用 S^n，不要搞混。","獨立同分配才能這樣乘。"],"fast":["先寫 F，再決定要最大還是最小。"]},"c27":{"t":"動差母函數","one":"MGF 是把整個分配壓成一個函數：微分取動差、相乘做獨立和。","map":[["定義","M(t) = E[e^(tX)]","M(t) = E[e^{tX}]"],["動差","M′(0)、M″(0)","M′(0), M″(0)"],["獨立和","M 相乘","M_{X+Y} = M_X·M_Y"],["常態","e^(μt + σ²t²/2)","e^{μt+σ²t²/2}"],["伽瑪／指數","(1 − θt)^(−n)","(1−θt)^{−n}"],["離散","e^(tx) 前面的係數是機率","Σ p·e^{tx}"],["線性變換","M_{aX+b}(t) = e^(bt)M(at)","e^{bt}M(at)"]],"forms":["mgfdef","mgfmom","mgfmul","mgfgam","mgfnorm","mgfdisc","mgflin","mgfjoint"],"pts":["看到 MGF 先辨認是哪一種分配，再直接讀參數。","兩個分配 MGF 相同就是同一個分配。","聯合 MGF 對 s、t 各微分一次可得 E[XY]。"],"traps":["M″(0) = E[X²]，不是變異數。","MGF 相乘要求獨立。"],"fast":["先辨認，再用已知公式，不要硬微分。"]},"c28":{"t":"機率母函數","one":"PGF 只用於非負整數變數：z 的 k 次方係數就是 P(N = k)。","map":[["定義","P(z) = E[zᴺ]","P(z) = E[zᴺ]"],["機率","P(N=k) = P⁽ᵏ⁾(0)/k!","P⁽ᵏ⁾(0)/k!"],["平均","P′(1)","P′(1)"],["階乘動差","E[N(N−1)] = P″(1)","P″(1)"],["獨立和","P 相乘","P_{N₁+N₂}"],["線性變換／截斷","代入或重新排列","P(az+b)"]],"forms":["pgfdef","pgffact","pgfprob","pgfmul","pgflin"],"pts":["P(1) = 1 永遠成立，可以用來檢查。","Var = P″(1) + P′(1) − P′(1)²。","複合分配：把 N 的 PGF 代入 X 的 PGF。"],"traps":["P″(1) 是階乘動差，不是 E[N²]。","展開成冪級數時，係數對應 z 的次方，不是別的。"],"fast":["先寫 P(z) 的展開式，再讀係數。"]},"c29":{"t":"變數變換","one":"單一變數的函數 Y = g(X)：CDF 法最穩，密度法最快。","map":[["CDF 法","P(Y ≤ y) = P(X ≤ g⁻¹(y))","F_Y(y) = P(g(X)≤y)"],["密度法","f_Y(y) = f_X(g⁻¹(y)) × |dx/dy|","f_X(x)|dx/dy|"],["線性","Y = aX + b","Y = aX+b"],["多對一","Y = X²：兩支加起來","Y = X²"],["單調遞減","CDF 法的不等號要翻向","F_Y = 1−F_X"]],"forms":["trcdf","trden","trmany","trlin"],"pts":["寫出反函數與值域，再套密度法。","Y = X² 這類多對一，兩支分別算再加。","最後 Y 的新範圍也要寫出來。"],"traps":["忘記 |dx/dy|。","單調遞減時 CDF 要用 1 − F。"],"fast":["先寫值域、再寫反函數、最後才是密度。"]},"c30":{"t":"兩個變數的變換","one":"加入一個輔助變數把兩變數變換成「一一對應」，再積掉不要的那個。","map":[["補變數","W = X（或 Y），使變換可逆","W = X"],["Jacobian","|∂(x,y)/∂(z,w)|","|J| = |∂(x,y)/∂(z,w)|"],["新範圍","把原區域換成 z、w 的區域","(z,w) 區域"],["邊際","積掉 W","∫f dw"],["和 Z = X+Y","卷積","Z = X+Y"]],"forms":["jcob","jdom","jmarg"],"pts":["步驟：補 W → 求反函數 → 算 Jacobian → 換範圍 → 積掉 W。","密度要乘 |J|，J 是反函數對新變數的偏導行列式。","範圍畫圖最不容易出錯。"],"traps":["Jacobian 用錯方向（應該是反函數對新變數）。","新範圍的上下限沒有隨 z 變化。"],"fast":["先畫 (x,y) 的區域，再把邊界逐條換成 (z,w) 的邊界。"]}};
const ICON={
 key:'<path d="M12 3a6 6 0 0 0-4 10.5V17h8v-3.5A6 6 0 0 0 12 3zM9.5 20h5"/>',
 map:'<path d="M4 6h6l2 3h8M4 12h8M4 18h6l2-3h8"/>',
 fx:'<path d="M5 5h14M8 5v14M16 12H9"/><path d="M13 16l4 4M17 16l-4 4"/>',
 ok:'<path d="M5 12l5 5L20 7"/>',
 warn:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
 fast:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
 img:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15l3-4 3 3 2-2 3 3"/>',
 go:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const ic=n=>`<svg class="rvi" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const CSS=`
.rv{max-width:820px;margin:0 auto;padding:6px 14px 56px}
.rv h2{font:700 24px "Libre Caslon Text","Noto Sans TC",serif;margin:6px 0 2px;line-height:1.25;border:0;padding:0}
.rv .sub{color:var(--mut);font-size:13px;margin:0 0 10px}
.rv .sec{margin:22px 0 8px;display:flex;align-items:center;gap:8px;font:700 16px "Noto Sans TC",sans-serif}
.rvi{width:20px;height:20px;fill:none;stroke:var(--teal);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.rv .hero{background:var(--tint);border:1px solid var(--rule);border-radius:16px;padding:14px 16px;line-height:1.75;font-size:16px}
.rv .flow{display:grid;grid-template-columns:minmax(0,1fr) 22px minmax(0,1fr);gap:6px 6px;align-items:stretch}
.rv .flow .a,.rv .flow .b{border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.5;display:flex;align-items:center}
.rv .flow .a{background:var(--card);border:1px solid var(--rule)}.rv .flow .a em{display:block;font:italic 600 14px "Libre Caslon Text",serif;color:var(--amb);margin-top:2px;word-break:break-word}
.rv .flow .b{background:var(--teal);color:#fff;font-weight:600}
.rv .flow .m{display:flex;align-items:center;justify-content:center}.rv .flow .m svg{width:18px;height:18px;fill:none;stroke:var(--amb);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.rv .fgrid{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.rv .fc{position:relative;background:var(--card);border:1px solid var(--rule);border-radius:14px;padding:12px 14px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;display:block;width:100%}
.rv .fc .ex{display:block;color:var(--mut);font-size:12.5px;line-height:1.5;margin-top:5px;border-top:1px dashed var(--rule);padding-top:4px}
.rv .fc .fpen{position:absolute;right:8px;top:8px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;color:var(--teal);border:1px solid var(--teal);border-radius:9px}.fc small{display:block;padding-right:40px;color:var(--mut);font-size:12px;margin-bottom:4px}
.rv .fc b{display:block;font:600 16px "Libre Caslon Text","Noto Sans TC",serif;line-height:1.55;color:var(--teal);word-break:break-word}
.rv .nt{display:grid;grid-template-columns:22px minmax(0,1fr);gap:10px;background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:10px 12px;margin:8px 0;line-height:1.65;font-size:15px}
.rv .nt .rvi{margin-top:2px}
.rv .t .rvi{stroke:var(--teal)}.rv .w{border-color:color-mix(in srgb,var(--red) 40%,var(--rule))}.rv .w .rvi{stroke:var(--red)}
.rv .q .rvi{stroke:var(--amb)}
.rv details.il{border:1px solid var(--rule);border-radius:14px;background:var(--card);margin:8px 0;overflow:hidden}
.rv details.il>summary{cursor:pointer;padding:12px 14px;font-weight:600;list-style:none;display:flex;align-items:center;gap:8px}
.rv details.il>summary::-webkit-details-marker{display:none}
.rv details.il>summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid var(--mut);border-bottom:2px solid var(--mut);transform:rotate(45deg);transition:transform .15s}
.rv details.il[open]>summary::after{transform:rotate(-135deg)}
.rv details.il .ib2{padding:0;margin:0 -14px 0 -14px}.rv details.il .ib2>*{padding-left:0;padding-right:0}
.rv .go{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}.rv .go .btn{flex:1 1 150px;justify-content:center}
.rvl{display:grid;gap:8px;margin:10px 0 24px}
.rvl .it{display:grid;grid-template-columns:2.2em minmax(0,1fr) auto;gap:2px 10px;align-items:center;text-align:left;border:1px solid var(--rule);border-radius:12px;background:var(--card);color:var(--ink);padding:11px 12px;cursor:pointer;font:inherit;width:100%}
.rvl .it i{font-style:normal;font:700 17px "Libre Caslon Text",serif;color:var(--teal);grid-row:1/3}
.rvl .it small{grid-column:2;color:var(--mut);font-size:12.5px;line-height:1.5}
.rvl .it .v{grid-row:1/3;grid-column:3;color:var(--teal);font-size:12px}

.rv .an{border:1px solid var(--rule);border-radius:14px;background:var(--card);padding:12px;margin:6px 0}
.rv .an .row{display:grid;grid-template-columns:minmax(0,1fr) 28px minmax(0,1fr);gap:6px;align-items:stretch}
.rv .an .l,.rv .an .r{border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.45;display:flex;align-items:center;justify-content:center;text-align:center}
.rv .an .l{background:var(--tint);border:1px dashed var(--amb)}.rv .an .r{background:var(--teal);color:#fff;font-weight:600}
.rv .an .m{display:flex;align-items:center;justify-content:center}.rv .an .m svg{width:22px;height:22px;fill:none;stroke:var(--amb);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.rv .an p{margin:8px 2px 0;font-size:14.5px;line-height:1.65}
.sy{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.sy .c{background:var(--card);border:1px solid var(--rule);border-radius:14px;padding:12px 14px;display:grid;grid-template-columns:78px minmax(0,1fr);gap:10px;align-items:center}
.sy .g{font:700 20px "Libre Caslon Text",serif;color:var(--teal);text-align:center;background:var(--tint);border-radius:10px;padding:10px 4px;word-break:break-all}
.sy b{display:block;font-size:15px}.sy small{display:block;color:var(--mut);font-size:13px;line-height:1.5;margin-top:2px}.sy em{display:block;font-style:normal;color:var(--amb);font-size:12.5px;margin-top:3px}

.rv .fl{display:grid;gap:0;margin:6px 0}
.rv .fl .s{display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;align-items:center;background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:8px 12px;font-size:15px;line-height:1.5}
.rv .fl .s i{font:700 15px "Libre Caslon Text",serif;font-style:normal;width:28px;height:28px;border-radius:50%;background:var(--teal);color:#fff;display:flex;align-items:center;justify-content:center}
.rv .fl .d{display:flex;justify-content:center;height:16px}.rv .fl .d svg{width:16px;height:16px;fill:none;stroke:var(--amb);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}

.gc{background:var(--card);border:1px solid var(--rule);border-radius:14px;padding:12px 14px;margin:10px 0}
.gc .gt{display:flex;gap:10px;align-items:baseline}.gc .gt b{font-size:17px}.gc .gt span{font:600 15px "Libre Caslon Text",serif;color:var(--teal)}
.gc p{margin:4px 0 6px;line-height:1.6}.gc .gd svg{width:100%;height:auto;display:block;background:var(--tint);border-radius:10px}.gc em{display:block;font-style:normal;color:var(--amb);font-size:13.5px;margin-top:6px}
u.gl{text-decoration:underline dotted var(--teal);text-underline-offset:3px;cursor:pointer}
.glp{margin-top:8px}

.rv .pdfb{display:flex;justify-content:flex-end;margin:4px 0 0}
@media print{
@page{size:A4;margin:9mm}
html.rvp{color-scheme:light!important}
html.rvp body>*{display:none!important}
html.rvp body>#rvv{display:block!important;position:static!important;background:#fff!important}
html.rvp #rvv .rbar,html.rvp .rv .go,html.rvp .rv .pdfb,html.rvp .rv #rvill,html.rvp .rv .sec.ig{display:none!important}
html.rvp #rvb{overflow:visible!important;height:auto!important}
html.rvp .rv{width:190mm;max-width:none;padding:0;margin:0;transform-origin:top left}
html.rvp .rv h2{font-size:20px;margin:0}
html.rvp .rv .sub{margin:0 0 4px;font-size:11px}
html.rvp .rv .sec{margin:8px 0 4px;font-size:13px}
html.rvp .rv .hero{padding:6px 10px;font-size:12.5px;line-height:1.5}
html.rvp .rv .flow{grid-template-columns:repeat(2,minmax(0,1fr) 16px minmax(0,1fr));gap:3px 4px}
html.rvp .rv .flow .a,html.rvp .rv .flow .b{padding:3px 6px;font-size:11px;line-height:1.35}
html.rvp .rv .flow .a em{font-size:11px}
html.rvp .rv .fgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
html.rvp .rv .fc{padding:4px 8px;break-inside:avoid}
html.rvp .rv .fc b{font-size:12px;line-height:1.4}
html.rvp .rv .fl{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}html.rvp .rv .fl .d{display:none}html.rvp .rv .fl .s{padding:3px 6px;font-size:11px;grid-template-columns:20px minmax(0,1fr);gap:5px}html.rvp .rv .fl .s i{width:18px;height:18px;font-size:11px}html.rvp .rv .an{padding:6px 8px}html.rvp .rv .an p{font-size:11px;margin-top:3px}html.rvp .rv .an .l,html.rvp .rv .an .r{font-size:11px;padding:3px 6px}
html.rvp .rv .nt{padding:3px 8px;margin:3px 0;font-size:11.5px;line-height:1.45;break-inside:avoid}
html.rvp .rv *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
`;
const sp=s=>window.STEPKIT?STEPKIT.sp(s):s;
function listHTML(seen){
 const ids=Object.keys(D);
 return `<style>${CSS}</style><div class="rv"><p class="sub" style="margin-top:12px">一課一頁：重點、考點、要背的公式、圖解，考前翻一遍就好。</p><button class="btn" id="rvall" data-rvall="1" style="width:100%;justify-content:center;min-height:50px;margin:2px 0 10px">匯出全部 30 課成一份 PDF</button><div class="rvl"><button class="it" data-rv="gls"><i>詞</i><b>名詞圖鑑</b><small>存活函數、動差、截尾… 用圖和會計來解釋</small><span class="v"></span></button><button class="it" data-rv="sym"><i>符</i><b>符號圖鑑</b><small>E、Var、Cov、Φ… 每個符號的讀法與白話意思</small><span class="v"></span></button>${ids.map((id,i)=>`<button class="it" data-rv="${id}"><i>${i+1}</i><b>${esc(D[id].t)}</b><small>${esc(D[id].one.slice(0,40))}…</small><span class="v">${seen&&seen[id]?'已看':''}</span></button>`).join('')}</div></div>`;
}
async function render(box,cid,ctx){
 const d=D[cid];if(d)d.k=cid.slice(1);if(!d){box.innerHTML='<p class="load">沒有這課的複習頁</p>';return}
 const F=(window.STEPKIT&&STEPKIT.F)||{};const n=+cid.slice(1);
 box.innerHTML=`<style>${CSS}</style><div class="rv"><h2>第 ${n} 課 ${esc(d.t)}</h2><p class="sub">總複習 ・ 重點、考點、必背公式</p><div class="pdfb"><button class="btn" data-rvp="1">匯出 PDF（約 1 張 A4）</button></div>
  <div class="sec">${ic('key')}這課的重點</div><div class="hero">${sp(esc(d.one))}</div>
  <div class="sec">${ic('map')}看到這個，就用那個</div><div class="flow">${d.map.map(r=>`<div class="a"><span>${sp(esc(r[0]))}${r[2]?`<em>${sp(esc(r[2]))}</em>`:''}</span></div><div class="m"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div><div class="b">${sp(esc(r[1]))}</div>`).join('')}</div>
  ${FL[cid]?`<div class="sec">${ic('go')}解題口訣（照順序做）</div><div class="fl">${FL[cid].map((x,i)=>(i?'<div class="d"><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></div>':'')+`<div class="s"><i>${i+1}</i><span>${sp(esc(x))}</span></div>`).join('')}</div>`:''}
  ${AN[cid]?`<div class="sec">${ic('map')}用會計來想</div><div class="an"><div class="row"><div class="l">${sp(esc(AN[cid][0]))}</div><div class="m"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div><div class="r">${sp(esc(AN[cid][1]))}</div></div><p>${sp(esc(AN[cid][2]))}</p></div>`:''}
  <div class="sec ig">${ic('img')}圖解（點開看、拖動試試）</div><div id="rvill"><p class="sub">載入圖解…</p></div>
  <div class="sec">${ic('fx')}要背的公式（點一下看說明）</div><div class="fgrid">${d.forms.filter(k=>F[k]).map(k=>`<button class="fc" data-fm="${k}">${(STEPKIT.fmT&&STEPKIT.fmT(F[k].f))?`<i class="fpen" data-fmgo="${k}" role="button" aria-label="自己打一遍這條公式"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></i>`:''}<small>${esc(F[k].t)}</small><b>${sp(esc(F[k].f))}</b>${F[k].ex?`<span class="ex">例：${sp(esc(F[k].ex))}</span>`:''}</button>`).join('')}</div>
  <div class="sec">${ic('ok')}考點</div>${d.pts.map(t=>`<div class="nt t">${ic('ok')}<div>${sp(esc(t))}</div></div>`).join('')}
  <div class="sec">${ic('warn')}常見陷阱</div>${d.traps.map(t=>`<div class="nt w">${ic('warn')}<div>${sp(esc(t))}</div></div>`).join('')}
  <div class="sec">${ic('fast')}速解提示</div>${d.fast.map(t=>`<div class="nt q">${ic('fast')}<div>${sp(esc(t))}</div></div>`).join('')}
  <div class="go"><button class="btn pri" data-rvq="${cid}">練習這課的題目</button><button class="btn" data-rvc="${cid}">計算機加強練習</button>${n<30?`<button class="btn" data-rvn="${'c'+String(n+1).padStart(2,'0')}">下一課</button>`:''}</div></div>`;
 box.onclick=e=>{const pn=e.target.closest('[data-fmgo]');if(pn){e.stopPropagation();ctx.fmGo&&ctx.fmGo(pn.dataset.fmgo);return}const gl=e.target.closest('[data-gl]');if(gl){ctx.gloss(+gl.dataset.gl);return}const f=e.target.closest('[data-fm]');if(f){ctx.openFormula(f.dataset.fm);return}
  const q=e.target.closest('[data-rvq]');if(q){ctx.quiz(q.dataset.rvq);return}
  const c=e.target.closest('[data-rvc]');if(c){ctx.calc(c.dataset.rvc);return}
  const pp=e.target.closest('[data-rvp]');if(pp){exportPDF(box,d);return}
  const nx=e.target.closest('[data-rvn]');if(nx){ctx.next(nx.dataset.rvn);return}};
 box.scrollTop=0;glLink(box.querySelector('.rv'));
 try{const I=await ctx.loadIllus(cid);const L=ctx.lessons&&ctx.lessons.find(c=>c.id===cid);
  let keys=d.ill;if(!keys){const seen=[];(L?L.units:[]).forEach(u=>(u.i||[]).forEach(k=>{if(!seen.includes(k)&&k!=='quiz')seen.push(k)}));const rest=seen.filter(k=>k!=='tips');keys=rest.slice(0,5).concat(seen.includes('tips')?['tips']:[])}
  keys=keys.filter(k=>I.sections[k]);const host=box.querySelector('#rvill');host.innerHTML='';
  keys.forEach((k,i)=>{const det=document.createElement('details');det.className='il';if(i<2)det.open=true;det.innerHTML=`<summary>${esc(I.sections[k])}</summary><div class="ib2"></div>`;host.appendChild(det);
   let done=false;const go=()=>{if(done)return;done=true;try{I.render(det.querySelector('.ib2'),[k])}catch(er){}};if(det.open)go();det.addEventListener('toggle',()=>{if(det.open)go()})});
  if(!keys.length)host.innerHTML='<p class="sub">這課沒有互動圖解，請看下面的公式與考點。</p>';
 }catch(er){const h=box.querySelector('#rvill');if(h)h.innerHTML='<p class="sub">圖解載入失敗，請稍後再試。</p>'}
}


/* ---- 直接在頁面內產生 A4 PDF（不用列印視窗）---- */
function makeCanvas(cid){
 const d=D[cid],F=(window.STEPKIT&&STEPKIT.F)||{},an=AN[cid],fl=FL[cid],n=+cid.slice(1);
 const W=1240,Hh=1754,M=56,CW=W-2*M,FONT='"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif',SERIF='"Libre Caslon Text","Noto Serif TC",serif';
 const col={bg:'#ffffff',ink:'#1f2a2e',mut:'#5b666a',rule:'#cfd6d6',tint:'#eef2f1',teal:'#2f6f6b',amb:'#8a6a2a',red:'#a23b3b'};
 const cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const x=cv.getContext('2d');
 function wrap(s,w,font){x.font=font;const out=[];let cur='';for(const ch of String(s)){if(ch==='\n'){out.push(cur);cur='';continue}const t=cur+ch;if(x.measureText(t).width>w&&cur){out.push(cur);cur=ch}else cur=t}if(cur)out.push(cur);return out}

 const toks=s=>{const out=[];const re=/\^(\([^)]*\)|\{[^}]*\}|[−-]?[A-Za-z0-9θλμσ]+(?:\/[A-Za-z0-9θλμσ]+)?)|([A-Za-zθλμσπρ0-9)\]])_(\{[^}]+\}|[A-Za-z0-9]+)/g;let i=0,m;s=String(s);
  while((m=re.exec(s))){for(const c of s.slice(i,m.index))out.push({c,m:0});if(m[1]!==undefined){for(const c of m[1].replace(/^[({]|[)}]$/g,''))out.push({c,m:1})}else{out.push({c:m[2],m:0});for(const c of m[3].replace(/^\{|\}$/g,''))out.push({c,m:2})}i=m.index+m[0].length}
  for(const c of s.slice(i))out.push({c,m:0});return out};
 const cw1=(t,sz,wt,fam)=>{x.font=`${wt} ${t.m?sz*.72:sz}px ${fam}`;return x.measureText(t.c).width};
 const rwrap=(s,w,sz,wt,fam)=>{const out=[];let cur=[],cwid=0;for(const t of toks(s)){const wd=cw1(t,sz,wt,fam);if(cwid+wd>w&&cur.length){out.push(cur);cur=[];cwid=0}cur.push(t);cwid+=wd}if(cur.length)out.push(cur);return out};
 const rdraw=(L,a,b,sz,wt,fam,c)=>{if(!x)return;let px=a;x.fillStyle=c;x.textAlign='left';x.textBaseline='top';for(const t of L){x.font=`${wt} ${t.m?sz*.72:sz}px ${fam}`;x.fillText(t.c,px,b+(t.m===2?sz*.3:t.m===1?-sz*.12:0));px+=x.measureText(t.c).width}};
 function run(u,draw){ // u = base font px
  let y=M;const fs=u,lh=1.42;
  const fnt=(sz,wt,fam)=>`${wt||400} ${sz}px ${fam||FONT}`;
  const rr=(a,b,w,h,r,fill,stroke,dash)=>{if(!draw)return;x.beginPath();x.roundRect(a,b,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.setLineDash(dash||[]);x.lineWidth=2;x.stroke();x.setLineDash([])}};
  const tx=(s,a,b,font,c,al)=>{if(!draw)return;x.font=font;x.fillStyle=c;x.textAlign=al||'left';x.textBaseline='top';x.fillText(s,a,b)};
  const para=(s,a,w,font,c,sz)=>{const L=wrap(s,w,font);L.forEach((l,k)=>tx(l,a,y+k*sz*lh,font,c));y+=L.length*sz*lh;return L.length};
  // title
  tx('第 '+n+' 課  '+d.t,M,y,fnt(fs*1.9,700,SERIF),col.ink);y+=fs*1.9*1.25;
  tx('Exam P 總複習 ・ 重點、考點、必背公式',M,y,fnt(fs*.7,400),col.mut);y+=fs*.7*1.7;
  const sec=(s,c)=>{y+=fs*.55;rr(M,y+2,8,fs*1.05,3,c||col.teal);tx(s,M+20,y,fnt(fs*1.05,700),col.ink);y+=fs*1.05*1.45};
  // hero
  {const L=wrap(d.one,CW-40,fnt(fs,500));const h=L.length*fs*lh+22;rr(M,y,CW,h,16,col.tint);L.forEach((l,k)=>tx(l,M+20,y+11+k*fs*lh,fnt(fs,500),col.ink));y+=h+4}
  // map
  sec('看到這個，就用那個');
  {const cw=(CW-30)/2,half=(cw-36)/2;let k=0;const rows=d.map;
   for(let i=0;i<rows.length;i+=2){let rh=0;const cells=[];
    for(let j=0;j<2&&i+j<rows.length;j++){const r=rows[i+j];const f1=fnt(fs*.86,500),f2=fnt(fs*.8,600),f3=fnt(fs*.8,500,SERIF);const L1=rwrap(r[0],half-18,fs*.86,500,FONT);const L2=rwrap(r[2]||'',half-18,fs*.8,500,SERIF);const L3=rwrap(r[1],half-18,fs*.8,600,FONT);const hh=Math.max((L1.length+L2.length)*fs*.86*lh,L3.length*fs*.8*lh)+16;cells.push({r,L1,L2,L3,hh});rh=Math.max(rh,hh)}
    cells.forEach((c,j)=>{const ox=M+j*(cw+30);rr(ox,y,half,rh,10,col.bg,col.rule);rr(ox+half+36,y,half,rh,10,col.teal);
     let yy=y+8;c.L1.forEach(l=>{if(draw)rdraw(l,ox+10,yy,fs*.86,500,FONT,col.ink);yy+=fs*.86*lh});c.L2.forEach(l=>{if(draw)rdraw(l,ox+10,yy,fs*.8,500,SERIF,col.amb);yy+=fs*.86*lh});
     if(draw){x.strokeStyle=col.amb;x.lineWidth=3;x.beginPath();x.moveTo(ox+half+8,y+rh/2);x.lineTo(ox+half+28,y+rh/2);x.moveTo(ox+half+21,y+rh/2-7);x.lineTo(ox+half+28,y+rh/2);x.lineTo(ox+half+21,y+rh/2+7);x.stroke()}
     yy=y+8;c.L3.forEach(l=>{if(draw)rdraw(l,ox+half+36+10,yy,fs*.8,600,FONT,'#fff');yy+=fs*.8*lh})});
    y+=rh+8}}
  // flow
  if(fl){sec('解題口訣（照順序做）');const cw=(CW-3*14)/4;let rh=0;const Ls=fl.map(s=>wrap(s,cw-54,fnt(fs*.82,500)));rh=Math.max(...Ls.map(l=>l.length))*fs*.82*lh+20;
   Ls.forEach((L,i)=>{const ox=M+i*(cw+14);rr(ox,y,cw,rh,12,col.bg,col.rule);if(draw){x.fillStyle=col.teal;x.beginPath();x.arc(ox+26,y+rh/2,15,0,7);x.fill()}tx(String(i+1),ox+26,y+rh/2-10,fnt(fs*.8,700,SERIF),'#fff','center');L.forEach((l,k)=>tx(l,ox+48,y+10+k*fs*.82*lh,fnt(fs*.82,500),col.ink))});y+=rh+6}
  // analogy
  if(an){sec('用會計來想',col.amb);const f=fnt(fs*.86,600);const a1=wrap(an[0],(CW-60)/2-20,f),a2=wrap(an[1],(CW-60)/2-20,f);const rh=Math.max(a1.length,a2.length)*fs*.86*lh+16;const bw=(CW-60)/2;
   rr(M,y,bw,rh,10,col.tint,col.amb,[8,6]);rr(M+bw+60,y,bw,rh,10,col.teal);a1.forEach((l,k)=>tx(l,M+bw/2,y+8+k*fs*.86*lh,f,col.ink,'center'));a2.forEach((l,k)=>tx(l,M+bw+60+bw/2,y+8+k*fs*.86*lh,f,'#fff','center'));
   if(draw){x.strokeStyle=col.amb;x.lineWidth=3;x.beginPath();x.moveTo(M+bw+14,y+rh/2);x.lineTo(M+bw+46,y+rh/2);x.moveTo(M+bw+36,y+rh/2-8);x.lineTo(M+bw+46,y+rh/2);x.lineTo(M+bw+36,y+rh/2+8);x.stroke()}
   y+=rh+6;const L=wrap(an[2],CW,fnt(fs*.82,400));L.forEach((l,k)=>tx(l,M,y+k*fs*.82*lh,fnt(fs*.82,400),col.mut));y+=L.length*fs*.82*lh+2}
  // formulas
  sec('要背的公式');
  {const keys=d.forms.filter(k=>F[k]);const cw=(CW-14)/2;
   for(let i=0;i<keys.length;i+=2){let rh=0;const cells=[];
    for(let j=0;j<2&&i+j<keys.length;j++){const f=F[keys[i+j]];const L1=rwrap(f.t,cw-24,fs*.7,400,FONT);const L2=rwrap(f.f,cw-24,fs*.86,600,SERIF);cells.push({L1,L2});rh=Math.max(rh,L1.length*fs*.7*lh+L2.length*fs*.86*lh+16)}
    cells.forEach((c,j)=>{const ox=M+j*(cw+14);rr(ox,y,cw,rh,10,col.bg,col.rule);let yy=y+7;c.L1.forEach(l=>{if(draw)rdraw(l,ox+12,yy,fs*.7,400,FONT,col.mut);yy+=fs*.7*lh});c.L2.forEach(l=>{if(draw)rdraw(l,ox+12,yy,fs*.86,600,SERIF,col.teal);yy+=fs*.86*lh})});
    y+=rh+7}}
  const lst=(title,arr,c)=>{sec(title,c);arr.forEach(s=>{const L=wrap(s,CW-40,fnt(fs*.88,400));if(draw){x.fillStyle=c;x.beginPath();x.arc(M+10,y+fs*.88*.7,6,0,7);x.fill()}L.forEach((l,k)=>tx(l,M+30,y+k*fs*.88*lh,fnt(fs*.88,400),col.ink));y+=L.length*fs*.88*lh+5})};
  lst('考點',d.pts,col.teal);lst('常見陷阱',d.traps,col.red);lst('速解提示',d.fast,col.amb);
  tx('Exam P 讀書架 ・ 總複習 ・ 第 '+n+' 課',W/2,Hh-M+10,fnt(18,400),col.mut,'center');
  return y}
 let u=27;for(;u>14;u-=1){if(run(u,false)<=Hh-M-10)break}
 x.fillStyle=col.bg;x.fillRect(0,0,W,Hh);run(u,true);return cv}
function jpegToPdf(jpegBytes,w,h){
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;const push=b=>{const u=typeof b==='string'?enc.encode(b):b;parts.push(u);len+=u.length};
 const obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n');push(body);push('\nendobj\n')};
 push('%PDF-1.4\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
 const cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';obj(4,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
 offs[5]=len;push('5 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpegBytes.length+' >>\nstream\n');push(jpegBytes);push('\nendstream\nendobj\n');
 const xr=len;let tb='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)tb+=String(offs[i]).padStart(10,'0')+' 00000 n \n';push(tb+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
 const out=new Uint8Array(len);let p=0;parts.forEach(b=>{out.set(b,p);p+=b.length});return out}

function jpegsToPdf(pages){
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;const push=b=>{const u=typeof b==='string'?enc.encode(b):b;parts.push(u);len+=u.length};
 const n=pages.length;push('%PDF-1.4\n');
 offs[1]=len;push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
 offs[2]=len;push('2 0 obj\n<< /Type /Pages /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] /Count '+n+' >>\nendobj\n');
 pages.forEach((p,i)=>{const a=3+i*3,c=a+1,im=a+2;
  offs[a]=len;push(a+' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+c+' 0 R >>\nendobj\n');
  const cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';offs[c]=len;push(c+' 0 obj\n<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream\nendobj\n');
  offs[im]=len;push(im+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+p.w+' /Height '+p.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.b.length+' >>\nstream\n');push(p.b);push('\nendstream\nendobj\n')});
 const total=3+n*3,xr=len;let tb='xref\n0 '+total+'\n0000000000 65535 f \n';for(let i=1;i<total;i++)tb+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 push(tb+'trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
 const out=new Uint8Array(len);let p=0;parts.forEach(b=>{out.set(b,p);p+=b.length});return out}
async function exportAll(btn){
 const ids=Object.keys(D),old=btn.textContent;btn.disabled=true;
 try{await (document.fonts&&document.fonts.ready);const pages=[];
  for(let i=0;i<ids.length;i++){btn.textContent='產生中 '+(i+1)+' / '+ids.length;await new Promise(r=>setTimeout(r,20));
   const cv=makeCanvas(ids[i]);const b64=cv.toDataURL('image/jpeg',0.85).split(',')[1],bin=atob(b64),bytes=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)bytes[k]=bin.charCodeAt(k);pages.push({b:bytes,w:cv.width,h:cv.height})}
  const pdf=jpegsToPdf(pages);const url=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));const name='ExamP-總複習-全30課.pdf';
  const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;gap:12px';
  ov.innerHTML=`<div style="background:var(--card,#fff);color:var(--ink,#111);border-radius:14px;padding:18px;max-width:340px;text-align:center"><p style="margin:0 0 12px;font-weight:600">已合併 ${ids.length} 課，每課 1 頁 A4</p><div style="display:flex;gap:8px;justify-content:center"><a class="btn pri" href="${url}" download="${esc(name)}" style="text-decoration:none">下載 PDF</a><a class="btn" href="${url}" target="_blank" style="text-decoration:none">開啟</a><button class="btn" id="rvax">關閉</button></div></div>`;
  document.body.appendChild(ov);ov.querySelector('#rvax').onclick=()=>{ov.remove();URL.revokeObjectURL(url)};
 }catch(er){alert('產生 PDF 失敗：'+er.message)}
 btn.disabled=false;btn.textContent=old}
async function exportPDF(box,d){
 const cid='c'+d.k;
 try{await (document.fonts&&document.fonts.ready);const cv=makeCanvas(cid);
  const jpg=cv.toDataURL('image/jpeg',0.92);const b64=jpg.split(',')[1],bin=atob(b64),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  const pdf=jpegToPdf(bytes,cv.width,cv.height);const url=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));const name='ExamP-第'+d.k+'課-'+d.t+'.pdf';
  const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;padding:14px;gap:10px;overflow:auto';
  ov.innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><a class="btn pri" id="rvdl" href="${url}" download="${esc(name)}" style="text-decoration:none">下載 PDF</a><a class="btn" href="${jpg}" download="${esc(name.replace('.pdf','.jpg'))}" style="text-decoration:none">存成圖片</a><button class="btn" id="rvx">關閉</button></div><p style="color:#fff;font-size:13px;margin:0;text-align:center">若沒有開始下載，請長按下方圖片儲存，或直接截圖。</p><img src="${jpg}" alt="${esc(d.t)} 總複習" style="width:min(100%,640px);background:#fff;border-radius:6px">`;
  document.body.appendChild(ov);ov.querySelector('#rvx').onclick=()=>{ov.remove();URL.revokeObjectURL(url)};
 }catch(er){alert('產生 PDF 失敗：'+er.message)}
}
/* 名詞圖鑑 */
const S0='stroke="var(--mut)" stroke-width="1.5" fill="none"';
const AX=`<path d="M10 90H310" ${S0}/>`;
const bell=(a,b,fill)=>{let d='';for(let i=0;i<=60;i++){const x=10+i*5,u=(i-30)/12;const y=90-70*Math.exp(-u*u/2);d+=(i?'L':'M')+x+' '+y.toFixed(1)}return d};
const area=(x0,x1,fill,op)=>{let d=`M${x0} 90`;for(let x=x0;x<=x1;x+=5){const u=((x-10)/5-30)/12;d+=`L${x} ${(90-70*Math.exp(-u*u/2)).toFixed(1)}`}return `<path d="${d}L${x1} 90Z" fill="${fill}" opacity="${op||.3}"/>`};
const curve=`<path d="${bell()}" fill="none" stroke="var(--teal)" stroke-width="2"/>`;
const T=(x,y,s,c,an)=>`<text x="${x}" y="${y}" font-size="11" text-anchor="${an||'middle'}" style="fill:${c||'var(--mut)'}">${s}</text>`;
const DG={
 surv:`<svg viewBox="0 0 320 110">${AX}${area(175,310,'var(--teal)',.35)}${curve}<path d="M175 20V90" stroke="var(--amb)" stroke-width="1.5" stroke-dasharray="3 3"/>${T(175,104,'x','var(--ink)')}${T(245,60,'S(x)：右邊剩下的面積','var(--ink)')}</svg>`,
 trunc:`<svg viewBox="0 0 320 110">${AX}${area(165,310,'var(--teal)',.4)}${curve}<path d="M165 12V90" stroke="var(--red)" stroke-width="2"/>${T(100,60,'被截掉不看','var(--mut)')}${T(240,60,'只留這一段','var(--ink)')}</svg>`,
 norm:`<svg viewBox="0 0 320 110"><rect x="20" y="50" width="50" height="40" fill="var(--teal)" opacity=".35"/><rect x="20" y="20" width="50" height="30" fill="none" stroke="var(--mut)" stroke-dasharray="3 3"/>${T(45,104,'原本占 0.4')}<path d="M100 60h50M142 54l8 6-8 6" ${S0}/>${T(125,50,'放大','var(--amb)')}<rect x="190" y="20" width="50" height="70" fill="var(--teal)" opacity=".55"/>${T(215,104,'變成 1')}</svg>`,
 mass:`<svg viewBox="0 0 320 110">${AX}<path d="M40 90V30" stroke="var(--red)" stroke-width="5"/>${T(40,22,'0 這一點有質量','var(--red)')}<path d="M80 80Q170 20 290 80" ${S0.replace('var(--mut)','var(--teal)')} stroke-width="2"/>${T(190,104,'其餘是連續分布')}</svg>`,
 supp:`<svg viewBox="0 0 320 110">${AX}<path d="M80 90V40H230V90" fill="var(--teal)" opacity=".3" stroke="var(--teal)" stroke-width="2"/>${T(80,104,'0')}${T(230,104,'1')}${T(155,66,'有機率的範圍','var(--ink)')}${T(30,40,'外面 = 0','var(--mut)')}</svg>`,
 jac:`<svg viewBox="0 0 320 110"><rect x="30" y="30" width="40" height="40" fill="var(--teal)" opacity=".35" stroke="var(--teal)"/>${T(50,88,'1 × 1')}<path d="M100 50h50M142 44l8 6-8 6" ${S0}/><rect x="190" y="22" width="80" height="56" fill="var(--teal)" opacity=".35" stroke="var(--teal)"/>${T(230,92,'面積變 4.5 倍')}${T(125,40,'換變數','var(--amb)')}</svg>`,
 cc:`<svg viewBox="0 0 320 110">${AX}${[0,1,2,3,4,5].map(i=>`<rect x="${40+i*40}" y="${90-[18,34,52,52,34,18][i]}" width="36" height="${[18,34,52,52,34,18][i]}" fill="var(--teal)" opacity=".35" stroke="var(--teal)"/>`).join('')}<path d="M148 12V90" stroke="var(--red)" stroke-width="2"/>${T(148,104,'P(S ≥ 3) → 從 2.5 起算','var(--ink)')}</svg>`,
 hyper:`<svg viewBox="0 0 320 110"><circle cx="70" cy="55" r="45" fill="none" stroke="var(--rule)" stroke-width="2"/>${[[50,40],[72,32],[90,50],[60,64],[82,70],[44,66]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${i<3?'var(--teal)':'var(--amb)'}"/>`).join('')}<path d="M130 55h50M172 49l8 6-8 6" ${S0}/>${T(155,45,'抽 3 顆不放回','var(--amb)')}${[0,1,2].map(i=>`<circle cx="${215+i*26}" cy="55" r="9" fill="${i<2?'var(--teal)':'var(--amb)'}"/>`).join('')}${T(240,86,'每類各幾顆？數組合')}</svg>`,
 derange:`<svg viewBox="0 0 320 110">${[0,1,2].map(i=>`<circle cx="${70+i*90}" cy="22" r="11" fill="var(--teal)" opacity=".4"/><circle cx="${70+i*90}" cy="88" r="11" fill="none" stroke="var(--teal)" stroke-width="2"/>`).join('')}<path d="M70 33L160 77M160 33L250 77M250 33L70 77" stroke="var(--red)" stroke-width="2"/>${T(160,106,'沒有人回到自己的位置')}</svg>`,
 mem:`<svg viewBox="0 0 320 110">${AX}<path d="M12 22Q60 70 140 86" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M150 22Q198 70 290 86" fill="none" stroke="var(--amb)" stroke-width="2"/><path d="M150 14V90" stroke="var(--mut)" stroke-dasharray="3 3"/>${T(150,104,'已等 s 天')}${T(70,50,'一開始','var(--teal)')}${T(222,50,'再等：形狀一樣','var(--amb)')}</svg>`,
 ded:`<svg viewBox="0 0 320 110"><path d="M20 90H300M20 90V12" ${S0}/><path d="M20 90H120L270 20" fill="none" stroke="var(--teal)" stroke-width="2.5"/><path d="M120 14V90" stroke="var(--amb)" stroke-dasharray="3 3"/>${T(120,104,'自負額 d')}${T(70,80,'付 0','var(--mut)')}${T(215,48,'超過 d 的部分才付','var(--ink)')}${T(160,106,'')}</svg>`,
 marg:`<svg viewBox="0 0 320 110">${[0,1,2].map(i=>[0,1,2].map(j=>`<rect x="${40+j*44}" y="${14+i*26}" width="42" height="24" fill="var(--card)" stroke="var(--rule)"/>`).join('')).join('')}${[0,1,2].map(i=>`<rect x="${176}" y="${14+i*26}" width="44" height="24" fill="var(--teal)" opacity=".5"/>`).join('')}${T(198,98,'列合計 = 邊際','var(--ink)')}${T(90,98,'交叉表','var(--mut)')}</svg>`,
 post:`<svg viewBox="0 0 320 110">${AX}<path d="M20 86Q70 80 110 60T200 86" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 3"/><path d="M110 86Q170 14 230 86" fill="none" stroke="var(--teal)" stroke-width="2.5"/>${T(60,50,'先前的看法','var(--mut)')}${T(220,30,'看到資料後（後驗）','var(--teal)')}</svg>`,
 mgf:`<svg viewBox="0 0 320 110"><rect x="20" y="30" width="80" height="50" rx="8" fill="var(--tint)" stroke="var(--rule)"/>${T(60,60,'整個分配','var(--ink)')}<path d="M110 55h50M152 49l8 6-8 6" ${S0}/><rect x="170" y="30" width="130" height="50" rx="8" fill="var(--teal)" opacity=".9"/>${T(235,60,'一個函數 M(t)','#fff')}${T(160,102,'兩個分配簽名相同，就是同一個分配')}</svg>`,
 pctl:`<svg viewBox="0 0 320 110">${AX}${area(10,200,'var(--teal)',.3)}${curve}<path d="M200 20V90" stroke="var(--amb)" stroke-width="2"/>${T(200,104,'第 p 百分位','var(--ink)')}${T(100,60,'左邊占 p','var(--ink)')}</svg>`,
 mode:`<svg viewBox="0 0 320 110">${AX}${curve}<path d="M160 20V90" stroke="var(--amb)" stroke-width="2" stroke-dasharray="3 3"/>${T(160,104,'眾數 = 最高點','var(--ink)')}</svg>`,
 indep:`<svg viewBox="0 0 320 110"><circle cx="90" cy="55" r="38" fill="var(--teal)" opacity=".3" stroke="var(--teal)"/><circle cx="140" cy="55" r="38" fill="var(--amb)" opacity=".3" stroke="var(--amb)"/>${T(70,58,'A')}${T(160,58,'B')}${T(115,100,'重疊 → 不互斥','var(--ink)')}<circle cx="250" cy="35" r="22" fill="var(--teal)" opacity=".3" stroke="var(--teal)"/><circle cx="290" cy="75" r="22" fill="var(--amb)" opacity=".3" stroke="var(--amb)"/>${T(270,105,'分開 → 互斥','var(--ink)')}</svg>`,
 fm:`<svg viewBox="0 0 320 110">${AX}${[0,1,2,3,4].map(i=>`<rect x="${50+i*45}" y="${90-[10,22,40,60,76][i]}" width="30" height="${[10,22,40,60,76][i]}" fill="var(--teal)" opacity=".4"/>`).join('')}<path d="M50 80L95 68L140 50L185 30L230 14" stroke="var(--amb)" stroke-width="2" fill="none"/>${T(160,106,'F(x)：一路往右累加')}</svg>`
};
const GL=[
 ['存活函數','S(x)','x 之後還剩多少機率：S(x) = 1 − F(x)','還沒清掉的應收帳款餘額','surv'],
 ['截尾','','把分布一段切掉，只留下剩下的部分','只看逾期 90 天以上的帳款','trunc'],
 ['正規化','','只看被留下的範圍，把機率重新拉到總和為 1','縮小母體後重新算百分比','norm'],
 ['點質量','','連續分布裡某一個數字有「一整塊」機率','大量交易剛好是 0 元（沒有理賠）','mass'],
 ['混合型','','一部分是連續、一部分是點質量','有些帳單是 0、有些是實際金額','mass'],
 ['支撐集','','密度不為 0 的範圍，外面的機率是 0','有可能發生的金額區間','supp'],
 ['Jacobian','|J|','換變數時，面積被放大或縮小的倍數','換匯率時，總額要乘上匯率','jac'],
 ['連續性校正','±0.5','用連續的鐘形去估離散整數，要把界線移半格','千元以下四捨五入，比較時要補半格','cc'],
 ['超幾何','','不放回抽樣，每類各抽幾個','從批次中抽查幾張傳票','hyper'],
 ['錯排','','沒有任何人回到自己原來的位置','每張傳票都被分到別人的科目','derange'],
 ['無記憶性','','已經等了一陣子，剩下要等的分布不變','已逾期 30 天，再逾期的機率沒有變','mem'],
 ['自負額','d','超過門檻才賠，賠的是超過的部分','超過免稅額的部分才課稅','ded'],
 ['免賠額','d','同自負額：先扣掉 d 再賠','超過免稅額的部分才課稅','ded'],
 ['邊際分配','','把另一個變數合計掉，只看其中一個','交叉表的合計欄','marg'],
 ['後驗','','看到資料之後，更新過的看法','查帳後修正對這家客戶的信用評等','post'],
 ['動差','E[Xᵏ]','描述分布形狀的平均數：1 次是平均、2 次關係到分散','報表的各種統計數字','mgf'],
 ['動差母函數','M(t)','把所有動差裝進一個函數，一個簽名決定一個分配','分配的簽名','mgf'],
 ['階乘動差','','計數用，E[N(N−1)] 這種形式，比一般動差好算','計件用的簡化統計','mgf'],
 ['百分位','','把全部排好，數到前 p% 的位置','帳齡排序的第 90 百分位','pctl'],
 ['眾數','','出現最頻繁的值，圖上最高的那一點','金額最常見的一筆','mode'],
 ['互斥','','兩件事不可能同時發生（不重疊）','同一筆帳不可能既是借方也是貸方','indep'],
 ['累積','F(x)','從最左邊一路加到 x 為止的機率','累計餘額','fm'],
];
function glCard(g){return `<div class="gc"><div class="gt"><b>${esc(g[0])}</b>${g[1]?`<span>${esc(g[1])}</span>`:''}</div><p>${esc(g[2])}</p><div class="gd">${DG[g[4]]||''}</div><em>會計對照：${esc(g[3])}</em></div>`}
function glPage(){return `<style>${CSS}</style><div class="rv"><h2>名詞圖鑑</h2><p class="sub">看不懂的詞，先回來看圖。課文與總複習裡有虛線底線的字，點一下也會跳出同樣的說明。</p><div class="glp">${GL.map(glCard).join('')}</div></div>`}
function glFind(term){return GL.findIndex(g=>g[0]===term)}
const GLRE=new RegExp('('+GL.map(g=>g[0]).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g');
function glLink(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{if(!n.nodeValue||n.parentNode.closest('button,.fc,.gl,.m,style,svg,summary,h2'))return;GLRE.lastIndex=0;if(!GLRE.test(n.nodeValue))return;GLRE.lastIndex=0;const sp=document.createElement('span');sp.innerHTML=esc(n.nodeValue).replace(GLRE,(m)=>`<u class="gl" data-gl="${glFind(m)}">${m}</u>`);n.parentNode.replaceChild(sp,n)})}

function symHTML(){return `<style>${CSS}</style><div class="rv"><h2>符號圖鑑</h2><p class="sub">看到不懂的符號，先回來查這一頁。</p><div class="sy" style="margin-top:12px">${SY.map(s=>`<div class="c"><div class="g">${esc(s[0])}</div><div><b>${esc(s[1])}</b><small>${esc(s[2])}</small><em>會計對照：${esc(s[3])}</em></div></div>`).join('')}</div></div>`}
const FL={"c01":["讀題：集合怎麼說","畫圓圈圖並標數字","從最內層往外填","補集或相加得答案"],"c02":["順序重要嗎？","有放回嗎？","寫成 C·C ÷ C","檢查介於 0 與 1"],"c03":["誰是「已知」","它的機率當分母","畫樹狀圖","路徑相乘、分支相加"],"c04":["分群列表","每群：比例 × 機率","全部相加 = 分母","某一群 ÷ 分母"],"c05":["離散或連續？","寫出 F 或畫圖","總和或面積 = 1","讀出要的區間"],"c06":["已知超過 d","S(x) ÷ S(d)","決定分母含不含 0","算每次損失或給付"],"c07":["畫 S(x)","要的是哪一段面積","積分 S(x)","加限額或免賠額"],"c08":["算 E[X]","算 E[X²]","相減得 Var","縮放平方、獨立相加"],"c09":["先寫 F(x)","令 F = p","反解 x","離散找第一個 ≥ p"],"c10":["畫圖找峰","連續：f′ = 0","離散：比相鄰項","檢查端點"],"c11":["畫區域","標積分上下限","先積內層","檢查總和為 1"],"c12":["畫圖","量長度或面積","機率 = 比例","免積分"],"c13":["畫區域","固定 x 畫垂直線","線長是積分範圍","對 y 積掉"],"c14":["決定 g(x,y)","逐格或雙重積分","獨立才拆開","用加法性簡化"],"c15":["算 E[XY]","算 E[X]、E[Y]","Cov = 差","代入 Var 公式"],"c16":["固定 x","切一片","除以這片的面積","得條件密度"],"c17":["先切片","均勻？用中點","不均勻？積分","條件在事件先重新正規化"],"c18":["分群","每群算 μ 與 σ²","組內平均 + 組間變異","相加"],"c19":["確認 n、獨立、同 p","恰好 k 次","至少用補集","近似常態要校正"],"c20":["數失敗還是總次數","幾何或負二項","用尾巴公式","無記憶性簡化"],"c21":["λ 配合時間單位","恰好 k 件","相加或稀釋","免賠額就是稀釋"],"c22":["平均 θ 還是速率","S(x) = e^(−x/θ)","無記憶、免賠額","最小值：速率相加"],"c23":["標準化 z","畫圖塗面積","查表（左尾）","反推用 μ + zσ"],"c24":["寫條件平均","寫條件變異數","標準化","查表"],"c25":["寫和或平均","μ 與 σ√n","標準化","離散加 ±0.5"],"c26":["最大或最小？","Fⁿ 或 Sⁿ","微分得密度","期望用積分"],"c27":["先辨認分配","讀出參數","要動差才微分","獨立和相乘"],"c28":["寫出 P(z)","讀係數得機率","P′(1) 得平均","P″(1) 算變異數"],"c29":["寫反函數與值域","CDF 或密度法","乘 |dx/dy|","寫新範圍"],"c30":["補輔助變數","求反函數","算 Jacobian","換範圍、積掉輔助"]};
const AN={"c01":["總額扣已知科目","補集 = 1 − 沒發生","「至少一個」不好算，就算「都沒有」再用 1 去減，像用總額扣掉已知科目。"],"c02":["傳票編號 vs 一疊傳票","排列 vs 組合","編號有先後就是排列；只問抽哪幾張，不看順序，就是組合。"],"c03":["只看「應收帳款」那一群","條件機率 = 縮小範圍","先圈出已知的那一群當分母，再問其中有多少符合條件。"],"c04":["由總帳反推明細來源","貝氏 = 分子 ÷ 全機率","分母是總帳金額，分子是某一明細占的部分，占比就是答案。"],"c05":["借貸總額必須相等","總機率 = 1","所有可能結果加起來一定等於 1，像借貸平衡；不等就是漏了科目。"],"c06":["只看已逾期的帳款","條件在 X > d 之後","已知超過門檻，就只在「超過」的世界裡重新算占比。"],"c07":["加權平均成本","期望值 = 加權平均","每個結果乘上它的機率再加總，和存貨加權平均單價同一個邏輯。"],"c08":["預算 vs 實績的差異","變異數 = 差異的平均平方","先算各項離平均多遠，平方後平均，數字越大代表越不穩。"],"c09":["帳齡分析的分位點","百分位 = 排到第幾%","把全部帳款排好，數到前 p% 的那個金額。"],"c10":["最大宗的科目","眾數 = 最常出現","哪一種金額出現最頻繁，看圖的最高點就是。"],"c11":["借方與貸方交叉表","聯合分配 = 交叉表","每一格是兩個條件同時成立的機率，全部格子加起來是 1。"],"c12":["平均分攤費用","均勻 = 每一段機率相同","機率只看長度比，像費用平均分攤，不需要複雜計算。"],"c13":["交叉表的合計欄","邊際 = 加總一列或一欄","把另一個變數「合計掉」，就是邊際分配，像報表的小計。"],"c14":["兩科目連乘的總額","E[XY]：每格相乘再加","像「單價 × 數量」逐筆乘完再合計。"],"c15":["兩科目同漲同跌","共變異數：同向或反向","正的代表一起變動，負的代表此消彼長，0 代表看不出關係。"],"c16":["單一科目下的明細","條件分配：固定一個再看","固定其中一個科目，另一個科目的占比重新排成 100%。"],"c17":["分部門的平均","條件平均 = 每一群的平均","先看每一群的平均，再看群與群之間怎麼加權。"],"c18":["合併報表：先子公司再集團","雙重期望：先分群再平均","先算每家子公司，再依權重彙總，和合併報表的流程一致。"],"c19":["成功／失敗 兩種結果","二項 = 重複 n 次","固定 n 筆交易，每筆成功機率相同，數成功筆數。"],"c20":["催收到第一次付款","幾何／負二項 = 等第 r 次成功","不固定筆數，而是一直做到成功 r 次為止。"],"c21":["每月稀有事件的件數","卜瓦松 = 平均 λ","件數少、隨機出現，平均與變異數都是 λ；時間拉長 λ 同比例增加。"],"c22":["等待付款的天數","指數 = 無記憶","已等了幾天不影響還要等多久；平均等待時間 θ。"],"c23":["標準化成同一把尺","常態：z = (x − μ)/σ","把不同單位換成「離平均幾個標準差」，才能查同一張表。"],"c24":["兩科目的迴歸關係","二元常態 = 沿迴歸線","已知一個，另一個的平均會順著斜線移動。"],"c25":["大量小額交易加總","中央極限：和近似常態","交易筆數夠多，總額的分布會變成鐘形，不管單筆長怎樣。"],"c26":["全年最高／最低單筆","最大 = Fⁿ，最小 = Sⁿ","最高額 ≤ x 代表每一筆都 ≤ x，所以連乘。"],"c27":["科目的簽名檔","MGF 唯一決定分配","兩個分配簽名一樣就是同一個；獨立相加就簽名相乘。"],"c28":["計數用的簽名檔","PGF = 係數是機率","只用在 0、1、2… 的件數，z 的 k 次方係數就是 P(N = k)。"],"c29":["換算幣別","變數變換 = 換單位","換單位後密度要乘上換算比例（|dx/dy|），面積才維持 1。"],"c30":["兩個幣別一起換","兩變數變換 = Jacobian","兩個單位同時換，要乘面積縮放比，再把不要的那個積掉。"]},SY=[["P(A)","A 發生的機率","在 0 到 1 之間的比例","佔總帳的比例"],["A ∪ B","A 聯集 B","A 或 B（至少一個）","兩個科目的合計"],["A ∩ B","A 交集 B","A 和 B 同時發生","兩個科目的重疊部分"],["A′","A 的補集","A 沒發生","總額扣掉 A"],["P(A | B)","在 B 之下 A 的機率","把範圍縮小到 B 再算占比","只看該科目下的明細"],["X","隨機變數","還不知道的數字","還沒結算的金額"],["f(x)","密度函數","面積才是機率，不是高度","分布的形狀"],["F(x)","累積分配","P(X ≤ x)，一路往左加","累計到某日的餘額"],["S(x)","存活函數","P(X > x) = 1 − F(x)","還沒清掉的餘額"],["E[X]","期望值","平均數、重心","加權平均"],["Var(X)","變異數","離平均的平方的平均","實績與預算差異的大小"],["σ","標準差","變異數開根號，單位與 X 相同","差異的實際金額尺度"],["Cov(X,Y)","共變異數","兩者同向或反向的程度","兩科目同漲同跌"],["ρ","相關係數","Cov 標準化，介於 −1 到 1","相關程度的百分比"],["Φ(z)","標準常態累積","z 左邊的面積，查表","查表得到的百分比"],["z","標準分數","離平均幾個標準差","標準化後的尺"],["θ, λ","參數","θ：平均大小；λ：發生速率","平均單價；單位時間次數"],["M(t)","動差母函數","把整個分配壓成一個函數","分配的簽名"],["P(z)","機率母函數","計數用，係數是機率","件數的簽名"],["|J|","Jacobian","換變數時的面積縮放比","換算比例"],["(x − d)⁺","正部分","x 超過 d 才算，否則是 0","自負額後實付的部分"],["~","服從","「X ~ N(…)」讀作 X 服從常態","屬於某一類型"]];
window.RV={exportAll,makeCanvas,CSS,D,AN,SY,GL,listHTML,render,symHTML,glPage,glCard,glLink,sp:(s)=>window.STEPKIT?STEPKIT.sp(s):s};
})();
