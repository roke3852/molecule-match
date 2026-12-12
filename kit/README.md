# note-ball 筆記浮球

一行裝上任何 app：

    <script src="../kit/note-ball.js" data-app="gtd" data-title="GTD"></script>

- 浮球可拖、會吸邊；按下去出現筆記面板：寫筆記、問 AI、AI 修飾、存檔、這一頁／全部、複製、刪除。
- 全部畫在 Shadow DOM，不改宿主 app 的 CSS／DOM。深色／淺色自動跟隨。
- 儲存：手機 localStorage；在 Claude App 版（有 db/user 能力）會再同步到雲端 doc `nb_<app>`，跨裝置合併。
- AI：只有 Claude App 版（需宣告 `sample`）；網頁版按「問 AI」會複製提示詞。
- 進階：`data-manual` 後自己呼叫 `NoteBall.init({title, context(){回傳目前畫面文字}, key(){回傳目前頁面代號}, heading(){}, onGoto(note){}})`。
  `key` 決定「這一頁」的筆記歸屬（預設用 location.hash）；`context` 是 AI 會看到的內容（預設抓整頁文字）。
- 私人資料的 app（健康、待辦、工作）：不要讓筆記進公開 repo；筆記只存在使用者本機／Artifact db。
