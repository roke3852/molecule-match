# molecule-match 專案規則

## us-market（美股大事圖解）：每日導覽改成「一集一集」（2026-11-24 起，Roke 的要求）

導覽員分頁已不再有「每日早報」（daily:1 無 upd）與「今日更新導覽」（upd:1）兩站，改成 T 陣列中 `ep:1` 的「每日導覽」各集。排程更新任務裡凡是要求更新「每日早報」或「今日更新導覽」的步驟，一律改成「新增一集每日導覽」，不要再建立那兩站。

- 每次更新新增一集，加在 T 陣列最後一個 `ep:1` 集之後（依時間先後排列），不改寫、不刪除已有的集（Roke 要求：舊集數一律保留，之後可以回看）。App 上方列最近兩天的集，更早的收在「更早的集數」可展開回看。
- 格式：`{"k":"ep-YYYY-MM-DD-序號","daily":1,"ep":1,"d":"YYYY-MM-DD","day":"M/D","t":"HH:MM","no":當天第幾集,"ic":"🌅"早/"🕛"中午/"🌆"傍晚/"🌙"晚間,"n":"早上：一句標題","sc":"studio","go":["ev","大事id"],"L0":[開場],"seg":[段落],"L1":[收尾],"sum":[3 句重點]}`
- 段落：`{"nk":消息代號,"v":"YYYY-MM-DD HH:MM","t":"一句標題","L":[對白或卡片]}`。段落可加 `"go":["ev","大事id"]`（或 `["cal"]`、`["dash"]`、`["signals"]`、`["ix"]`），播放到該段時畫面上方會顯示那張大事卡的重點數字與圖表（2026-11-25 起，Roke 的要求：上方要顯示正在講的資訊，不是固定的圖）；沒寫 go 時依 index.html 的 NKGO 對照表（jensen、ant、fed、usd、good、hbs、tariff、fcn、nsf、sea-rule、cal、dash、signals、plan），再沒有就用該集的 go。新的 nk 或要指到當天新卡片時，請在段落直接寫 go。導覽播放時點畫面任何空白處都會跳下一句。同一件事固定用同一個 nk（如 us-close、tw-close、jensen、ant、fed、dash、signals、usd、good、hbs、cal）；v 是該消息最後更新時間。App 會記住使用者看過的 nk＋v，看過且 v 沒變的段落下一集自動略過。有新進展才用新 v；沒更新但重要的（如 cal）可沿用舊 v 再放；絕不把沒更新的舊消息改成新 v。
- 每集只講上一集之後新的或有更新的消息，3–6 段，最後一段放 cal；早上那集要有 us-close，傍晚那集要有 tw-close；儀表板分數變了要有 dash。全集最多一張「！」重點卡片、一個 `{q:...,more:1}` 選項題。
- 英文版 us-market/en/index.html 同步新增同 k、同 nk/v 的英文集（card 標題不加「！」）。
- TODAY 裡導覽員那項寫「導覽員：新增每日導覽第 N 集」；🆕 今日更新清單的「看每日導覽下一集」按鈕會自動接到下一集。
- 測試：播放清單是 `TS.L`（tourStart(i) 後連續 tourTap()／點選項到出現 `.tw-end`）；清空 localStorage 後依序看完各集，確認後一集相同 nk＋v 的段落出現「略過 N 則」卡片。
- 名詞解釋（2026-11-25 起，Roke 的要求）：導覽員對白打完字後會自動把 GL 裡的名詞加底線、點了跳解釋。寫每日導覽時，對白裡出現的公司、人名、機構、代號與專有名詞（含台股籌碼用語），GL 沒有的一律補進 GL（含常見別名），不要只補大事卡片裡的。
- 傍晚那次寫完前再查一次最新美股期貨、台指期夜盤與重點個股盤前，避免用到過時的盤前數字。

## us-market：Claude App 版（AI 分析按鈕）（2026-11-26 起，Roke 的要求）

- 每張大事卡與名人觀點下方有「🤖 AI 分析」按鈕（用 Claude Artifact 的 `sample` 能力），只有在 Claude App 版 https://claude.ai/artifact/QgUARwN6uFdRWU2fTNcDER 才能用；GitHub Pages 版按了會顯示「只能在 Claude App 裡的版本使用」並附連結。
- 每次更新 us-market/index.html（含排程更新）推上 GitHub 之後，也要同步更新這個 Artifact：先用 Artifact 工具 `action:"read"`、`url` 為上面網址讀一次，再用 `url` 加 `file_path: us-market/index.html`、`files: {"en/index.html": "us-market/en/index.html"}` 發布（不要傳 capabilities，沿用 sample）。不要另外新建 Artifact。
- 2026-12-06 起改用新網址 https://claude.ai/artifact/QgUARwN6uFdRWU2fTNcDER（Roke 選的）。舊網址 RwoQxNPNwLLUQkoSwvLcWk 停在 12/3：發布前規定要先讀完整份線上版，約 855KB 讀不完，不要再同步到舊網址。新網址若之後也因同樣原因無法發布，就跳過同步並在回報裡告訴 Roke，不要另外新建。
- 新增的大事卡、觀點不用另外寫 AI 內容；AI 分析由使用者按按鈕時即時產生，結果存在使用者瀏覽器裡（卡片 upd 變了會提示重新分析）。

## extraction-sim（手沖咖啡實驗室）：Claude App 版（手法比較 AI 分析）（2026-11-26 起）

- 手法設計 ⑤ 手法比較的「🤖 AI 分析」用 Claude Artifact 的 `sample` 能力，只有 Claude App 版 https://claude.ai/artifact/R6hnnAbRcCx5UppvcLw9Jc 能用；GitHub Pages 版改成提供「複製給 Claude 的提示詞」與連結。
- 每次更新 extraction-sim/index.html 推上 GitHub 後，也要同步這個 Artifact（slug c3272f19-6d0e-4ec7-aea8-6d7685acbc5d）：用 publish_files 發布 extraction-sim/index.html 為 index.html（base_version 先用 get_artifact 取得），不要另外新建，也不要改掉已宣告的 sample。

## us-market：Roke 貼文章或連結時（2026-11-30 起，Roke 的要求）

- Roke 在對話中貼文章全文、截圖或連結時，照這樣處理：整理成新的大事卡（或補進相關的既有卡片），來源寫清楚（例如「華爾街見聞（Roke 提供全文）」「永豐投顧筆記（Roke 提供）」）；傳言、券商筆記、公司自己的說法要在標題或摘要註明「未證實」「公司說法」等，並盡量另外找可靠來源佐證。
- 同時在導覽員新增一集每日導覽（依當下時間選 ic），只講這則新消息，最後接 cal（沒變就沿用原本的 v）；TODAY 加一筆（前綴依時段，例如「晚間：」）；新名詞補進 GL；英文版同步；根目錄 index.html 的 us-market 那筆與 sw.js 也要更新。
- 連結打不開時（例如網站擋自動讀取），不要用其他方式硬抓，請 Roke 貼全文或截圖。

## us-market：「小知識」分頁（2026-12-08 起，Roke 的要求）

- 導覽列「小知識」分頁（英文版 Explainers，pane id `p-kn`）集中放圖解觀念，可搜尋；中文版下方另有「名詞速查」（搜尋 GL）。資料在 `const KN=[...]`：`{id, ic, t 標題, s 一句摘要, tags[], kw 搜尋關鍵字, ch: CH 圖表 key（展開時直接顯示圖）, go: [空頭史子分頁 now/tw/hist/plan, 卡片 id]（「打開完整卡片」）, ev: 相關大事卡 id, d}`。
- Roke 要求「圖解 XX」或新做觀念說明（運作原理、怎麼算、歷史比較）時，除了放進相關卡片，也要在 KN 加一筆（圖表放 CH、用 ch 指過去），中英文版同步；TODAY 用分頁 "kn"。

## us-market：國安基金擴大規模案追蹤（2026-12-02 起，Roke 的要求）

- 大事卡 id "nsf-expand"（英文版同 id）。每次更新（含排程）都查一次進度：立法院財委會審查（12/7 逐條審第 4 條）、選定版本（民進黨郭國文／李坤城版 1 兆、國民黨羅明才版 2 兆、財政部建議銀行借款上限 2,000 億 → 7,000 億）、院會二三讀日期、總統公布與生效，以及國安基金這輪已動用金額。
- 有新進展才改卡片（short、lead、stats、tl、src、upd 設今天），每日導覽用 nk "nsf-law"、go ["ev","nsf-expand"] 講一段，TODAY 加一筆；CAL 放審查／三讀日期。沒有新進展就不動、不在導覽講。
- 三讀通過或確定擱置時，在 BAN 最後一列評估要不要加事件，並在回報裡告訴 Roke。

## us-market：戰爭追蹤（2026-12-11 起，Roke 的要求）

- 大事卡 id "war-watch"（英文版同 id）追蹤四場戰爭會不會結束：加薩（以色列 vs 哈瑪斯）、黎巴嫩（以色列 vs 真主黨）、伊朗（美國、以色列 vs 伊朗，含荷莫茲海峽）、俄烏戰爭。資料在 `const WARS=[...]`（在 `const CH=` 前）：[名稱, 燈號, 一句狀態, 現況, 結束還差什麼, 最新動向]；燈號 "r"＝沒有停火、"y"＝有停火但不穩或談判卡住、"g"＝已簽和平協議或確定結束。卡片圖表 CH.warLights 直接讀 WARS。
- 每次更新（含早上、傍晚排程）都查一次四場戰爭的新進展（停火、破局、談判日期、和平協議、重大升級，以及對油價的影響），每項要有可靠來源。有新進展才改 WARS 對應那一列、卡片的 title／short／lead／stats／tl／src，upd 設今天；沒有就不動。
- 燈號改變或有重大進展時，每日導覽用 nk "war-me"（中東三場）或 "war-ua"（俄烏）講一段，go ["ev","war-watch"]，TODAY 加一筆；沒有新進展不在導覽講。
- 燈號不計入底部訊號儀表板的 8 個訊號（BOT_S、回測不動）；伊朗戰爭與荷莫茲海峽列在 BOT_PEND（"伊朗戰爭與荷莫茲海峽"），停火並重開海峽才改 "done"。油價影響照原規則反映在 BOT_NOW「通膨／油價」那項。
- 英文版同步 WARS 與卡片。

## us-market：分批進場檢查表（2026-12-11 起，Roke 的要求）

- 空頭史「佈局」子分頁的卡片 id "entryCard"（小知識 KN id "entry"），資料在 `const ENTRY=[...]`（在 `const CH=` 前）：[批次, 條件名稱, 一句說明, [[條件, 狀態 "g" 已到／"y" 部分／"r" 未到, 現況說明（含最新數字）]...]]，圖表 CH.entryPlan 直接讀 ENTRY。
- 每次排程依最新事實更新各條件的狀態與現況說明（VIX、台股跌停與量、融資、Fed／FedWatch、CPI／PCE、信用利差、前低、20／60 日線）；狀態有變時 TODAY 加一筆（分頁 "bear"），整批條件到齊時在每日導覽用 nk "entry" 講一段。英文版同步。只是判斷框架，不寫成買賣建議。

## us-market：導覽常帶出的大事卡要跟著更新（2026-12-04 起，Roke 的要求）

- 導覽段落沒寫 go 時會依 NKGO 帶出固定的大事卡（usd→usd-strong、ant→ant-d2、jensen→jensen-back、fed→fed-hike 等），這些卡的標題、short、stats、圖表必須是最新數字，不能只改 short 或時間軸。
- 每次排程（早上、傍晚）都要更新：
  - "usd-strong"（強勢美元）：標題、short、lead 開頭、stats 改成最新美元指數、新台幣收盤（含盤中是否破 33、央行有無進場）、外資當天買賣超與相關數字；時間軸加最新一天；upd 設今天。
  - "ant-d2"（ANT 走勢）：標題、short、lead、stats 改成最新收盤與漲跌、離 83 美元承銷價幅度；CH.antD2 的收盤走勢圖補上最新交易日（只保留最近約 10 個交易日加承銷價列，hl 指到最新一天）；時間軸依日期排序加最新一天；upd 設今天。
- 其他被導覽帶出的卡片，若這次段落講的數字比卡片新，也要同步改卡片本身。英文版同 id 一起改。

## stomach-care（護胃咖啡手帖）：兩個版本（2026-12-05 起）

- Claude App 版 https://claude.ai/artifact/5HrMyc4MM4yhwPaohqWCrk（slug 22bee00a-7ee9-4476-a36a-269d16a7c259）用 db 存 Roke 的胃況紀錄：Roke 回報時用 db_write 寫 `log/YYYY-MM-DD`（date、pain 0–10、cups、when[]、sym[]、food、med、note、advice）與 `meta/plan`（phase 0/1/2、title、coffee、summary、next[]、eat[]、updated）。Roke 給看診單據時寫 `visits/YYYY-MM-DD`（date、title、clinic、dept、doctor、dx[]（第一個是主診斷）、meds[{n,how,for,days}]、tests[{n,note,status:todo|done|pos,result,icon}]、next[]、note），不記身分證字號、生日等個資。
- 這是健康資料，repo 是公開的：紀錄與建議一律只寫進 Artifact 的 db，不要寫進 repo 任何檔案。GitHub 版沒有 db，會自動改用手機 localStorage。
- 每次改 stomach-care/index.html 推上 GitHub 後，也用 publish_files（mode patch）把 index.html、icon.svg 發布到上面的 Artifact，不要改掉已宣告的 db／user 能力。

## gtd（GTD 搞定清單）：兩個版本（2026-12-05 起）

- Claude App 版 https://claude.ai/artifact/7HURfH6yvjbB1YHnBhf6bw（slug 32e3a236-655e-4713-af0e-ec6268b2668e）用 db 同步待辦；GitHub 版沒有 db，只用手機 localStorage，Claude 寫不進去。
- Roke 在對話裡說要做的事、請 Claude「加到 GTD」時，用 db_write 對上面的 slug 寫 `items/<id>`（op set，id 用英數字）：`{title, note:"", list, ctx, projectId:"", due, time, who:"", created: 毫秒時間戳, doneAt:0}`。list 為 inbox／next／waiting／calendar／someday／reference／done；有明確日期的放 calendar 並填 due（YYYY-MM-DD），有時間就填 time（"HH:MM"，2026-12-07 起有行事曆分頁；時間不要寫進 title），沒有日期就放 inbox；ctx 為 @家裡／@電腦／@手機／@外出／@公司／@隨時 或空字串。專案是 `projects/<id>`：`{name, outcome:"", done:false, created}`。改已存在的文件要先 db_list 取得版本再帶 ifVersion。
- 待辦內容是 Roke 的私人資料，repo 是公開的：只寫進 Artifact 的 db，不要寫進 repo 任何檔案。
- 每次改 gtd/index.html 推上 GitHub 後，也用 publish_files（mode patch）把 index.html、icon.svg 發布到上面的 Artifact，不要改掉已宣告的 db／user 能力。
- 語音校正詞庫存在 db 的 `meta/vocab`（`{text}`，一行一個名詞，「=」後面是常被聽錯的寫法）。Roke 說某個名詞常被聽錯、或請 Claude 加進詞庫時，先 db_list `meta` 取得版本，再用 ifVersion 更新 text（保留原有各行）。Claude 幫 Roke 加待辦時也要參考詞庫的正確寫法。
- 已宣告能力：db、user、sample（收集時 AI 校正）、dictation（只有電腦版 Chrome／桌面版有，iPhone 與 Claude App 沒有）、assets（2026-12-14 起，待辦附照片）。重新發布時不要改掉。
- 照片（2026-12-14 起）：Roke 傳收據、單據照片要「留著」時，用 upload_asset 上傳到上面的 Artifact，把回傳的 opaque_id 放進該筆 item 的 `photos`（id 陣列）；App 編輯畫面會顯示縮圖。照片只存在 Artifact，不要放進 repo。
- 「同步 GTD」流程（2026-12-06 起，Roke 選的收集方式）：Roke 平常用 Siri 把待辦丟進 iPhone 提醒事項的「GTD 收件匣」清單（也可能在預設清單「提醒事項」）。Roke 說「同步 GTD」時：
  1. 用 reminder_search_v0 讀這兩個清單未完成的項目，並 db_get `meta/synced`（`{ids:{提醒事項id: GTD item id}}`，記錄搬過的提醒事項）與 db_list `items`。
  2. 一律用提醒事項的 id 比對，不用標題：id 已在 `meta/synced` 的不再搬（即使 GTD 裡已刪除或清空）。若對應的 GTD item 已是 done 或已不存在，用 reminder_update_v0 把那筆提醒事項設為完成（completion_date）。
  3. 新的項目依 `meta/vocab` 詞庫與上下文修正聽錯的名詞，寫成 `items/<id>` 並帶 `rid`（提醒事項 id）；有日期的放 calendar 填 due，沒有的放 inbox。寫入成功後把 id 加進 `meta/synced`（帶 ifVersion）。
  4. 「GTD 收件匣」清單裡搬過的項目用 reminder_delete_v0 刪掉；預設清單「提醒事項」裡的只搬不刪（但第 2 步的完成同步照做），除非 Roke 說可以刪。
  5. 回報時列出搬了哪些、改了哪些字、哪些提醒事項被設為完成。
- 設計：極簡風（黑白灰、細線 SVG 圖示），不用 emoji。

## med-log（用藥手帖）：兩個版本（2026-12-08 起）

- Claude App 版 https://claude.ai/artifact/MoP7mJ229kJb65kmDp3eRv（slug a8709dd0-db43-4038-add0-7ed212762619）用 db 存 Roke 的藥：`meds/<id>`（id、order、name、short、zh、purpose、ing、cls、form tab|chew|cap、color、dose、how、times["HH:MM"]、timeLbl[]、start、days（0＝長期）、active、end、from、mech、onset、body[{k:ok|side|stop,t}]、liver/kidney{lv 0–3,t,if}、route{gi{t},abs/liver/kidney{lv 0–2,t}}、inter[{lv:r|a,t}]、tip、src[{t,u}]）、`doses/YYYY-MM-DD`（date、taken{"medId@HH:MM":"實際時間"}）、`body/YYYY-MM-DD`（date、pain 0–10、bloat 0–3、nau 0–3、stool、side[]、note、ts）、`meta/gtd`（updated、items[{date,time,title,gtd}]）。
- 健康資料，repo 是公開的：藥名、紀錄一律只寫進 Artifact 的 db，不要寫進 repo 任何檔案。GitHub 版沒有 db，自動改用手機 localStorage。
- Roke 說「同步用藥到 GTD」時：依 db 的 meds 時間，在 GTD Artifact（見 gtd 段）寫 `items/medYYYYMMDDam|pm`（list calendar、due、time、ctx @隨時，一天早晚各一筆，note 寫該時段各藥與時間），再更新本 app 的 `meta/gtd`。已存在的文件先 db_list 取得版本再帶 ifVersion。
- 每次改 med-log/index.html 推上 GitHub 後，也用 publish_files（mode patch）發布到上面的 Artifact，不要改掉已宣告的 db／user 能力。

## brew-notes 風味輪說明 ← suspiros 風味收集冊（2026-12-11 起，Roke 的要求）

- 沖煮筆記的風味輪點任一個詞，下方會顯示「風味說明」：一般說明＋嘆息之谷風味收集冊裡對應卡片的說明與出處章節。資料是 brew-notes/index.html 裡 `/*FLAVX-BEGIN*/…/*FLAVX-END*/` 那段，由 `node build/gen-flavx.js` 產生，不要手改。
- 嘆息之谷新增或修改風味卡（ITEMS）、或風味輪（WHEEL）加了新詞時，要重跑 `node build/gen-flavx.js`（新詞要先在腳本的 D 補一般說明、需要時在 MAP 對應卡片），再更新根目錄 index.html 的 brew-notes 版本與 sw.js。

## exam-p（Exam P 讀書架）：一份原始碼、三個版本（2026-12-11 起）

- 唯一要改的是 `exam-p/`（就是 GitHub 版，可直接執行）。不要另外手改 Claude 版或單一 HTML 檔。
- 改完跑 `python3 build/exam-p.py --claude <輸出資料夾> --single <輸出檔.html>`：
  - `--claude`：Claude App 版（https://claude.ai/artifact/7AkSz9p5djuszbaESQKqgQ ，slug 31f34d3b-4a21-4890-9954-44b37a641f4d）。用 publish_files（mode patch）只發布有改的檔案；`pdf/` 講義只在 Artifact 上，repo 裡沒有也不要放（版權）。
  - `--single`：給 Roke 的單一 HTML 檔 `ExamP-reader.html`，用 SendUserFile 傳給他。需要 npm（自動下載 jszip、pdf.js；可用環境變數 EXAMP_LIBS 指定快取資料夾）。
- 標記：`<!--@pub-->…<!--@/pub-->` 只留在公開版與單一檔；`<!--@claude …@/claude-->`、`/*@claude …@/claude*/` 只在 Claude 版啟用（雲端自動載入講義）；程式裡用 `IS_CLAUDE` 判斷。
- 每次更新：exam-p/index.html 頁尾版本號與更新紀錄、根目錄 index.html 的 exam-p 那筆 ver/updated/note、重建 sw.js。
- 解題練習題目原始資料不在 repo（在 Claude 工作環境的 gen/data.py、data2.py），題目已寫進 exam-p/practice.js 的 `/*XJ*/ … /*XJ-END*/` 區塊；之後新增題目可直接改那個 JSON 區塊（Q、CM、CON），並用計算機驗算答案。

## 本日更新視窗（所有 App，2026-12-12 起，Roke 的要求）

- 每個 App 都有「本日更新」彈窗：開啟時若有沒看過的更新就跳出視窗，按「知道了」後記住，下次有新更新才再出現。共用檔是根目錄 `whatsnew.js`（資料 `__WN_DATA__` ＋ 程式），各 App 的 index.html 尾端有 `<script src="../whatsnew.js" data-app="資料夾名" defer>`。
- 每次更新任何 App（含排程更新）：在 `whatsnew.js` 該 App 的陣列「最前面」加一筆 `{"d":"YYYY-MM-DD HH:MM","v":"版本","t":["這次改了什麼（一句一條，白話）"]}`，v 與目錄頁的 ver 一致；沒加就不會跳視窗。新 App 要在 `__WN_DATA__` 加一個 key 並在 index.html 加那行 script。
- Claude App 版（Artifact）是獨立檔案，沒有共用 whatsnew.js：視窗程式與資料直接內嵌在 index.html 最後一個 `<script>`（`window.__WN_DATA__`、`data-app`），更新時改那段資料。
- us-market 有自己的「🆕 今日更新」分頁，不使用這個彈窗。
- 注意：Claude 版與 repo 同步的 App（gtd、stomach-care、med-log、extraction-sim、exam-p）若之後從 repo 重新發布到 Artifact，要把內嵌的 `/*wn*/` 彈窗程式（slug 前 8 碼當 key）重新加回 index.html 最後一個 `</body>` 前，否則 `../whatsnew.js` 會 404、視窗消失。
