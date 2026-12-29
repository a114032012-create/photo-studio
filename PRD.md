# 專案需求文件 (PRD)：拾光影像工作室 (Light & Frame Studio) 多頁形象官網

## 1. 專案目標 (Project Goal)
為「拾光影像工作室」建立一個兼具美學質感與商業信賴感的多頁式個人攝影形象官網。傳遞「捕捉自然光影與真實情感瞬間」的拍攝理念，透過分類清晰的作品集展現攝影實力，公開透明的拍攝方案與流程，引導有拍攝需求的訪客安心線上預約檔期。

## 2. 目標受眾 (Target Audience)
- **主要受眾**：22～38 歲重視生活紀錄與影像質感的年輕上班族、情侶與準畢業生，需求包含個人形象照、情侶／閨蜜寫真與輕婚紗紀錄；習慣使用手機瀏覽作品，在意畫面自然度、收費透明與溝通順暢度。
- **次要受眾**：需要商品形象照、品牌空間攝影或小型活動紀實的獨立品牌主理人與咖啡廳／選物店經營者。

## 3. 視覺風格與調性 (Vibe & Style)
- **整體調性**：底片暖調自然光 (Warm Film & Natural Light)、極簡留白、雜誌編輯排版感、溫潤細膩。
- **色彩計畫 (Color Palette)**：
  - 背景底色 (Background)：暖米白 `#F7F5F0`
  - 核心主色 (Primary)：深炭黑 `#2C2A29`（用於標題、導覽列文字與主要按鈕，襯托照片色彩）
  - 點綴強調色 (Accent)：焦糖底片棕 `#B88A68`（用於標籤高亮、Hover 效果與裝飾細線）
  - 內文主要文字 (Text)：柔和深灰 `#4A4643`
  - 卡片與區塊底色 (Card BG)：純白 `#FFFFFF` 搭配極細暖灰邊框 `#E6E1D8`
- **字體搭配**：標題使用優雅襯線體 (`Noto Serif TC`)，內文與功能介面使用清晰無襯線體 (`Noto Sans TC`)。

## 4. 網站地圖與多頁規格 (Site Map & Page Architecture)

### 全站共用規範
- **統一頂部導覽列 (`<header>` / `<nav>`)**：左側為品牌文字 Logo「拾光影像 Light & Frame」，右側為 4 個分頁的相對連結（首頁、關於攝影師、作品與方案、聯絡預約），當前所在頁籤須具備 `.active` 高亮底線或焦糖棕強調色；手機版 (`< 768px`) 收合為漢堡選單按鈕。
- **統一底部頁尾 (`<footer>`)**：包含工作室名稱、台北市文山區資訊、版權宣告（`© 2026 拾光影像工作室 Light & Frame Studio｜攝影師 王宥心 Yuiko`）、Instagram / LINE 聯絡資訊、營業時間，以及回到個人履歷網站之超連結（`https://a114032012-create.github.io/`，另開新視窗 `target="_blank" rel="noopener noreferrer"`）。

### 各分頁具體規劃

1. **首頁 (`index.html`)**
   - **主視覺 Banner (Hero)**：全寬自然光攝影代表作，搭配標語「把光影留給時間，把最真實的你留給畫面」與兩顆行動按鈕（「瀏覽精選作品」前往 `portfolio.html`、「預約拍攝檔期」前往 `contact.html`）。
   - **品牌核心特色 (Core Values)**：3 欄特色卡片（自然光影美學、行前風格企劃、手工底片調色）。
   - **精選作品預覽 (Featured Works)**：3 欄精選攝影作品縮圖卡片（人像寫真、情侶紀錄、空間商業），附帶「查看完整作品集」按鈕。
   - **拍攝預約流程 (How It Works)**：4 步驟圖解（線上填表詢問 → 風格與服裝溝通 → 實地／棚內拍攝 → 精修調色與雲端交件）。

2. **關於攝影師 (`about.html`)**
   - **頂部副 Banner**：攝影師工作側拍橫幅與副標題「用鏡頭記錄不被刻意擺拍的溫柔瞬間」。
   - **攝影師介紹專欄 (Photographer Bio)**：左右兩欄排版，左側為攝影師個人肖像（`img/photographer-portrait.jpg`，搭配 `object-fit: cover; object-position: center top;` 完整呈現人物臉部），右側介紹大學生／新銳接案攝影師「王宥心 Yuiko」的創作理念、校園與獨立接案經歷、熱愛底片色調與自然光影並擅長以輕鬆聊天方式引導真實神情的親切風格，以及常用相機與定焦鏡頭配置說明。
   - **合作品牌與客戶好評 (Testimonials)**：3 張真實感客戶回饋卡片（包含拍攝項目與心得引述，文案中自然稱呼攝影師為「宥心」或「Yuiko」）。
   - **自然光攝影棚空間介紹 (Studio Space)**：簡述工作室自然光窗景、道具陳設與舒適更衣環境。

3. **作品集與拍攝方案 (`portfolio.html`)**
   - **作品分類展示區 (Portfolio Gallery)**：上方設置 4 顆分類篩選按鈕（「全部作品」、「個人寫真」、「情侶紀錄」、「商業空間」），點擊可即時篩選對應卡片；點擊任一作品照片可開啟燈箱 (Lightbox) 放大檢視原圖與拍攝說明。
   - **拍攝方案與收費標準 (Pricing Packages)**：3 欄方案卡片，透明列出服務細節：
     - 「輕量個人寫真」：1.5 小時拍攝、精修 15 張、調色毛片全給（NT$ 4,800）。
     - 「雙人／情侶紀錄」：2.5 小時拍攝、精修 30 張、含行前穿搭建議（NT$ 7,800）。
     - 「品牌商業空間」：半日拍攝、精修 40 張、含商業授權使用（NT$ 12,000 起）。
   - **常見問題 FAQ 摺疊區塊 (Accordion)**：收錄 4 題常見問題（交件時間要多久？拍攝當天下雨怎麼辦？需要自備服裝與妝髮嗎？如何支付訂金保留檔期？）。

4. **聯絡與檔期預約 (`contact.html`)**
   - **交通與營業資訊**：工作室地址（台北市文山區）、鄰近捷運站步行指引、採全預約制之開放時段（週二至週日 10:00–19:00）與工作室環境照。
   - **互動地圖 (Google Map)**：嵌入工作室所在區域的 Google 地圖 `iframe`。
   - **線上檔期預約表單 (Booking Form)**：包含姓名（必填）、聯絡電話或 LINE ID（必填）、Email（必填）、預計拍攝月份／日期、拍攝方案下拉選單（個人寫真／情侶紀錄／商業空間／其他客製）、風格需求與備註（選填）、送出按鈕與送出後確認提示區。

## 5. 技術規格與架構護欄 (Technical Requirements & Guardrails)
- **多頁式純靜態架構 (Multi-Page Website)**：共 4 個獨立 HTML 檔案（`index.html`、`about.html`、`portfolio.html`、`contact.html`），跨頁連結一律使用乾淨相對路徑（如 `href="portfolio.html"`，禁止開頭加上斜線 `/`），確保於本地瀏覽器與 GitHub Pages 皆無 404 錯誤。
- **語意化結構**：全面採用 HTML5 語意標籤（`<header>`、`<nav>`、`<main>`、`<section>`、`<article>`、`<footer>`），避免濫用無意義的 `<div>`。
- **外部共用樣式表 (`style.css`)**：落實結構與視覺分離，於 `:root` 集中定義全站 HEX 色彩變數與引入 Google Fonts（`Noto Serif TC`、`Noto Sans TC`）；運用 Flexbox、CSS Grid 與 `@media (max-width: 768px)` 實作響應式排版 (RWD)，手機端自動轉為單欄。
- **外部共用互動腳本 (`script.js`)**：採用純原生 JavaScript (Vanilla JS DOM API) 供 4 頁統一引入，實作：
  1. 手機版頂部導覽列漢堡選單開合。
  2. `portfolio.html` 作品分類即時篩選、圖片燈箱 (Lightbox) 放大預覽與 FAQ 手風琴摺疊。
  3. `contact.html` 預約表單必填欄位驗證與送出成功提示（攔截預設跳轉）。
  4. **跨頁防呆檢查**：選取特定頁面元素前一律加上 `if (元素存在)` 判斷，避免在其他分頁產生 Console 報錯。
- **全站原創實拍影像規範**：全站皆採用攝影師王宥心 Yuiko 實拍作品（統一小寫 `.jpg` 檔名存於 `img/`，並針對超過 2MB 之原圖最佳化至長邊 1920px 以內以兼顧畫質與載入速度）。橫幅與卡片縮圖以明確 `aspect-ratio` 搭配 `object-fit: cover` 與人像防裁切 `object-position`（`center top` / `center 20%`）呈現，燈箱預覽則採用 `object-fit: contain`（`max-width: 90vw; max-height: 85vh`）完整展示直式與橫式原圖。
- **技術紅線 (Negative Constraints)**：嚴格禁止引入 Vue、React、Next.js、Angular、Vite、Tailwind CSS 或任何前端框架，亦禁止產生 `package.json`、`node_modules` 或任何需要 Node.js / `npm` 編譯打包之工具鏈。
