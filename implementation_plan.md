# 實作計畫書 (Implementation Plan)：拾光影像工作室 (Light & Frame Studio)

> 本文件依據 `PRD.md` 規劃純靜態多頁式官網之架構、設計系統、頁面區塊、原生 JavaScript 互動與圖片素材規格。  
> **技術紅線**：純 HTML5 + CSS3 + Vanilla JS；**嚴禁**使用任何前端框架（Vue / React / Next.js / Angular / Vite / Tailwind CSS）或產生 `package.json`、`node_modules`。

---

## 1. 檔案目錄樹 (File Directory Tree)

```text
photo-studio/
├── PRD.md                        # 專案需求文件
├── implementation_plan.md        # 本實作計畫書
├── index.html                    # 首頁（主視覺、核心特色、精選作品、預約流程）
├── about.html                    # 關於攝影師（副 Banner、攝影師簡介、客戶好評、攝影棚空間）
├── portfolio.html                # 作品集與拍攝方案（分類篩選、燈箱預覽、方案價格、FAQ）
├── contact.html                  # 聯絡與檔期預約（交通資訊、Google 地圖、線上預約表單）
├── style.css                     # 全站共用樣式表（:root 變數、排版、元件、RWD）
├── script.js                     # 全站共用原生互動腳本（含跨頁 if 防呆檢查）
└── img/                          # 攝影與形象圖片素材資料夾
    ├── hero-banner.jpg           # 首頁全寬主視覺代表作
    ├── about-banner.jpg          # 關於頁頂部工作側拍橫幅
    ├── photographer-portrait.jpg # 攝影師個人肖像
    ├── studio-space.jpg          # 自然光攝影棚窗景與道具環境（關於頁）
    ├── studio-contact.jpg        # 工作室空間環境照（聯絡頁）
    ├── portfolio-portrait-1.jpg  # 個人寫真作品 01（兼首頁精選）
    ├── portfolio-portrait-2.jpg  # 個人寫真作品 02
    ├── portfolio-portrait-3.jpg  # 個人寫真作品 03
    ├── portfolio-couple-1.jpg    # 情侶紀錄作品 01（兼首頁精選）
    ├── portfolio-couple-2.jpg    # 情侶紀錄作品 02
    ├── portfolio-couple-3.jpg    # 情侶紀錄作品 03
    ├── portfolio-commercial-1.jpg # 商業空間作品 01（兼首頁精選）
    ├── portfolio-commercial-2.jpg # 商業空間作品 02
    └── portfolio-commercial-3.jpg # 商業空間作品 03
```

**路徑規範**：所有跨頁連結與資源引用一律採用乾淨相對路徑（如 `href="portfolio.html"`、`href="style.css"`、`src="img/hero-banner.jpg"`），禁止使用 `/` 開頭之根相對路徑，確保本地直接開啟與 GitHub Pages 部署皆不會發生 404。

---

## 2. CSS `:root` 色票變數與 RWD 斷點規劃

### 2.1 Google Fonts 與字體系統
- **引入字體**：`Noto Serif TC`（權重 `400, 500, 600, 700`，用於品牌 Logo、主標、區塊標題）與 `Noto Sans TC`（權重 `300, 400, 500, 700`，用於內文、導覽列、按鈕、表單）。
- **排版風格**：底片暖調自然光、雜誌編輯感留白、適度字距（標題 `letter-spacing: 0.08em`、內文 `line-height: 1.8`）。

### 2.2 `:root` 設計變數規格表

| 變數名稱 | 色值 / 數值 | 用途說明 |
| :--- | :--- | :--- |
| `--color-bg` | `#F7F5F0` | 全站暖米白背景底色 |
| `--color-primary` | `#2C2A29` | 深炭黑核心主色（標題、導覽列文字、主要按鈕） |
| `--color-accent` | `#B88A68` | 焦糖底片棕強調色（`.active` 高亮、Hover、裝飾細線、分類標籤） |
| `--color-accent-dark` | `#9A6F4F` | 焦糖棕 Hover 加深色（按鈕與連結互動回饋） |
| `--color-text` | `#4A4643` | 柔和深灰內文主要文字 |
| `--color-text-muted` | `#7A746E` | 次要輔助文字（日期、圖說、頁尾次資訊） |
| `--color-card-bg` | `#FFFFFF` | 卡片與表單區塊純白底色 |
| `--color-border` | `#E6E1D8` | 極細暖灰邊框線（卡片、分隔線、輸入框） |
| `--color-overlay` | `rgba(44, 42, 41, 0.85)` | 燈箱 (Lightbox) 與 Hero 遮罩深色半透明底 |
| `--color-success-bg` | `#F1F6F1` | 預約表單送出成功提示底色 |
| `--color-success-text` | `#2E5A36` | 預約表單送出成功提示文字色 |
| `--color-error` | `#B54B3C` | 表單必填欄位驗證錯誤提示色 |
| `--font-serif` | `'Noto Serif TC', Georgia, serif` | 標題襯線字體 |
| `--font-sans` | `'Noto Sans TC', -apple-system, sans-serif` | 內文無襯線字體 |
| `--container-max` | `1160px` | 內容主容器最大寬度 |
| `--header-height` | `76px` | 固定頂部導覽列高度 |
| `--radius-sm` | `4px` | 按鈕與輸入框微圓角 |
| `--radius-md` | `8px` | 卡片與圖片容器圓角 |
| `--shadow-soft` | `0 8px 24px rgba(44, 42, 41, 0.06)` | 卡片懸浮微陰影 |
| `--transition-base` | `0.3s ease` | 全站統一過渡動畫速度 |

### 2.3 RWD 響應式斷點規格

| 斷點名稱 | Media Query 條件 | 排版與元件調整策略 |
| :--- | :--- | :--- |
| **桌機版 (Desktop)** | 預設 (`> 1024px`) | 容器最大寬度 `1160px`；水平展開導覽列；特色卡片 / 作品集 / 方案採 3 欄 CSS Grid；預約流程採 4 欄 Grid；攝影師簡介與聯絡區採左右 2 欄。 |
| **平板版 (Tablet)** | `@media (max-width: 1024px)` | 容器左右留白縮減至 `24px`；作品集與預約流程改為 2 欄 Grid；縮小 Hero 標題字級與上下區塊間距。 |
| **手機版 (Mobile)** | `@media (max-width: 768px)` | **導覽列**：隱藏水平選單，顯示漢堡按鈕 (`#nav-toggle`)，點擊展開全寬下拉選單。<br>**格線系統**：所有多欄區塊（特色、作品集、流程、攝影師介紹、好評、方案、聯絡資訊與表單）一律轉為**單欄 (`1fr`)**。<br>**互動優化**：Hero 兩顆 CTA 按鈕垂直堆疊或滿寬；作品分類篩選按鈕允許自動換行 (`flex-wrap: wrap`)；燈箱內距縮小以利直立螢幕檢視。 |

---

## 3. 四個 HTML 頁面區塊結構規劃

### 3.0 全站共用架構（4 頁一致）
- **頂部導覽列 (`<header class="site-header">`)**：
  - 內含 `<nav class="site-nav container" aria-label="主導覽列">`
  - 左側：品牌連結 `<a href="index.html" class="brand-logo">拾光影像 <span>Light &amp; Frame</span></a>`
  - 右側：漢堡按鈕 `<button id="nav-toggle" aria-expanded="false" aria-controls="nav-menu">` + 導覽清單 `<ul id="nav-menu">` 包含 4 個連結：
    - `index.html`（首頁）
    - `about.html`（關於攝影師）
    - `portfolio.html`（作品與方案）
    - `contact.html`（聯絡預約）
  - 各頁在對應的 `<a>` 加上 `.active`（顯示焦糖棕底線與文字高亮）。
- **底部頁尾 (`<footer class="site-footer">`)**：
  - 左欄：品牌名稱「拾光影像工作室 Light & Frame Studio」與一句品牌標語。
  - 中欄：營業時間（週二至週日 10:00–19:00，採全預約制）與聯絡資訊（Instagram `@lightandframe.studio`、LINE `@lightframe`）。
  - 右欄：快速導覽連結與「回到個人履歷網站」連結（`href="../index.html"` 或外部履歷網址預留位，搭配清楚標示）。
  - 底部版權列：`© 2026 Light & Frame Studio. All Rights Reserved.`

---

### 3.1 首頁 (`index.html`)
`<main>` 依序包含 4 個 `<section>`：

1. **主視覺 Banner (`<section class="hero">`)**
   - 背景／全寬代表作：`img/hero-banner.jpg` 搭配暖深色漸層遮罩確保文字可讀性。
   - 內容：品牌副標籤（Warm Film & Natural Light）、主標題 `<h1>`「把光影留給時間，把最真實的你留給畫面」、簡短引言、兩顆行動按鈕：
     - 主按鈕：「瀏覽精選作品」→ `href="portfolio.html"`
     - 次按鈕：「預約拍攝檔期」→ `href="contact.html"`
2. **品牌核心特色 (`<section class="core-values">`)**
   - 區塊標題：「拾光的拍攝哲學」
   - 3 欄 `<article class="value-card">`：
     1. **自然光影美學**：善用窗光與黃金時段，保留肌膚自然質感與環境氛圍。
     2. **行前風格企劃**：拍攝前依個人氣質共同討論色調、場景與穿搭建議。
     3. **手工底片調色**：逐張細調光影與暖調底片色彩，耐看且具時間溫度。
3. **精選作品預覽 (`<section class="featured-works">`)**
   - 區塊標題：「精選作品預覽」
   - 3 欄 `<article class="work-preview-card">`（使用 `<figure>` 與 `<figcaption>`）：
     - 人像寫真（`img/portfolio-portrait-1.jpg`）
     - 情侶紀錄（`img/portfolio-couple-1.jpg`）
     - 空間商業（`img/portfolio-commercial-1.jpg`）
   - 下方置中行動按鈕：「查看完整作品集」→ `href="portfolio.html"`
4. **拍攝預約流程 (`<section class="how-it-works">`)**
   - 區塊標題：「拍攝預約流程」
   - 4 步驟 `<ol class="process-steps">`：
     - `01` 線上填表詢問 → `02` 風格與服裝溝通 → `03` 實地／棚內拍攝 → `04` 精修調色與雲端交件
   - 底部引導連結前往 `contact.html`。

---

### 3.2 關於攝影師 (`about.html`)
`<main>` 依序包含 4 個 `<section>`：

1. **頂部副 Banner (`<section class="page-banner">`)**
   - 背景圖：`img/about-banner.jpg`（攝影師工作側拍橫幅）
   - `<h1>`「關於攝影師」與副標題「用鏡頭記錄不被刻意擺拍的溫柔瞬間」。
2. **攝影師介紹專欄 (`<section class="photographer-bio">`)**
   - 左右兩欄 Grid：
     - 左欄：`<figure>` 放置攝影師個人肖像 `img/photographer-portrait.jpg`。
     - 右欄：攝影師名字與職稱、創作理念敘述、6 年人像與商業攝影經歷重點、常用器材配置清單（全片幅無反相機 + 35mm / 50mm / 85mm 大光圈定焦鏡頭）。
3. **合作品牌與客戶好評 (`<section class="testimonials">`)**
   - 區塊標題：「客戶的真實回饋」
   - 3 張 `<article class="testimonial-card">`（含 `<blockquote>` 心得引述、客戶稱呼與拍攝項目標籤，涵蓋個人寫真、情侶紀錄、咖啡廳品牌商業拍攝）。
4. **自然光攝影棚空間介紹 (`<section class="studio-space">`)**
   - 左右兩欄排版：一側展示 `img/studio-space.jpg`，另一側條列介紹工作室大面自然採光窗景、法式／日系木質道具陳設、以及獨立舒適的更衣與整裝環境。

---

### 3.3 作品集與拍攝方案 (`portfolio.html`)
`<main>` 依序包含 4 個區塊（含燈箱元件）：

1. **頁首標題區 (`<section class="page-header">`)**
   - `<h1>`「作品集與拍攝方案」與簡短導讀文字。
2. **作品分類展示區 (`<section class="portfolio-section">`)**
   - 分類篩選按鈕列（`<div class="filter-bar" role="group" aria-label="作品分類篩選">`）：
     - `data-filter="all"`（全部作品，預設 `.active`）
     - `data-filter="portrait"`（個人寫真）
     - `data-filter="couple"`（情侶紀錄）
     - `data-filter="commercial"`（商業空間）
   - 3 欄作品格線（`<div class="portfolio-grid" id="portfolio-grid">`）：共 9 張 `<article class="portfolio-item">`（每分類 3 張），每張卡片包含 `data-category`、`data-title`、`data-desc`、`data-img`，點擊可開啟燈箱。
3. **拍攝方案與收費標準 (`<section class="pricing-section">`)**
   - 區塊標題：「透明公開的拍攝方案」
   - 3 欄 `<article class="pricing-card">`：
     - **輕量個人寫真**：`NT$ 4,800`｜1.5 小時拍攝、精修 15 張、調色毛片全給。
     - **雙人／情侶紀錄**（標示「最受歡迎」焦糖棕標籤）：`NT$ 7,800`｜2.5 小時拍攝、精修 30 張、含行前穿搭建議。
     - **品牌商業空間**：`NT$ 12,000 起`｜半日拍攝、精修 40 張、含商業授權使用。
   - 每張卡片底部附「預約此方案」連結前往 `contact.html`。
4. **常見問題 FAQ 摺疊區塊 (`<section class="faq-section">`)**
   - 區塊標題：「常見問題 FAQ」
   - 4 題 `<article class="faq-item">` 手風琴結構（`<button class="faq-question" aria-expanded="false">` + `<div class="faq-answer">`）：
     1. 交件時間要多久？
     2. 拍攝當天下雨怎麼辦？
     3. 需要自備服裝與妝髮嗎？
     4. 如何支付訂金保留檔期？
5. **燈箱元件 (`<div id="lightbox" class="lightbox" aria-hidden="true" role="dialog">`)**
   - 置於 `<main>` 結尾，包含關閉按鈕 (`#lightbox-close`)、放大圖片 (`#lightbox-img`)、作品標題 (`#lightbox-title`) 與拍攝說明 (`#lightbox-desc`)。

---

### 3.4 聯絡與檔期預約 (`contact.html`)
`<main>` 依序包含 3 個主要區塊：

1. **頁首標題區 (`<section class="page-header">`)**
   - `<h1>`「聯絡與檔期預約」與預約說明文字。
2. **交通、營業資訊與預約表單雙欄區 (`<section class="contact-main">`)**
   - **左欄：交通與營業資訊 (`<article class="contact-info">`)**
     - 工作室環境照：`img/studio-contact.jpg`
     - 工作室地址：台北市文山區（含鄰近捷運站步行約 6 分鐘指引）
     - 開放時段：週二至週日 10:00–19:00（週一公休，全預約制）
     - 聯絡管道：Instagram、LINE 官方帳號、Email
   - **右欄：線上檔期預約表單 (`<article class="booking-form-wrap">`)**
     - `<form id="booking-form" novalidate>` 包含欄位：
       - 姓名（`#booking-name`，必填 `*`）
       - 聯絡電話或 LINE ID（`#booking-contact`，必填 `*`）
       - Email（`#booking-email`，必填 `*`）
       - 預計拍攝月份／日期（`#booking-date`，`type="date"` 或文字選擇）
       - 拍攝方案（`#booking-package`，`<select>`：個人寫真 / 情侶紀錄 / 商業空間 / 其他客製）
       - 風格需求與備註（`#booking-notes`，`<textarea>`，選填）
       - 送出按鈕（`<button type="submit">`「送出預約詢問」）
       - 錯誤／成功提示區（`<div id="form-feedback" aria-live="polite">`）
3. **互動地圖區 (`<section class="map-section">`)**
   - 區塊標題：「工作室位置」
   - 響應式容器內嵌台北市文山區 Google Maps `iframe`（設定 `loading="lazy"`、`referrerpolicy="no-referrer-when-downgrade"`、`title` 無障礙屬性）。

---

## 4. `script.js` 微互動清單（含跨頁 `if` 防呆檢查）

所有程式碼包覆於 `document.addEventListener('DOMContentLoaded', () => { ... })`，採模組化函式切分，確保任一頁面不存在特定 DOM 時**完全不報錯**。

| 模組編號 | 適用頁面 | 互動功能說明 | 跨頁防呆檢查條件 |
| :--- | :--- | :--- | :--- |
| **1. 漢堡選單開合** | 全站 4 頁 | 點擊 `#nav-toggle` 切換 `#nav-menu` 的 `.is-open` 類別與 `aria-expanded` 屬性；點擊選單內連結或按 `Escape` 時自動收合。 | `if (navToggle && navMenu)` |
| **2. 作品分類即時篩選** | `portfolio.html` | 點擊 `.filter-btn` 切換 `.active` 狀態，比對卡片 `data-category`（若為 `all` 則全部顯示），透過 `.is-hidden` 類別即時篩選作品。 | `if (filterButtons.length > 0 && portfolioItems.length > 0)` |
| **3. 作品燈箱 (Lightbox)** | `portfolio.html` | 點擊任一 `.portfolio-item` 讀取 `data-img`、`data-title`、`data-desc` 填入燈箱並開啟 `.is-open`、鎖定 `body` 捲動；支援點擊關閉鈕、點擊半透明背景、或按 `Escape` 關閉。 | `if (lightbox && lightboxImg && lightboxClose && portfolioItems.length > 0)` |
| **4. FAQ 手風琴摺疊** | `portfolio.html` | 點擊 `.faq-question` 展開／收合對應 `.faq-item` 的 `.is-open` 狀態並同步更新 `aria-expanded`（每次展開時自動收合其他項目，保持畫面整潔）。 | `if (faqItems.length > 0)` |
| **5. 預約表單驗證與提示** | `contact.html` | 監聽 `submit` 事件並 `e.preventDefault()` 攔截跳轉；檢查姓名、電話／LINE、Email 是否為空及 Email 格式是否合法；若有缺漏顯示對應錯誤訊息並聚焦欄位；通過驗證後於 `#form-feedback` 顯示預約確認摘要並重設表單。 | `if (bookingForm && formFeedback)` |

---

## 5. `img/` 圖片素材生成清單與尺寸比例

全站圖片風格統一為 **Warm Film & Natural Light（底片暖調自然光、低飽和暖米白與木質色調、自然柔和光影、輕微底片顆粒感）**，確保視覺高度一致。

| 檔案名稱 | 使用頁面與區塊 | 建議比例 | 建議尺寸 (px) | 畫面主題與視覺方向 |
| :--- | :--- | :---: | :---: | :--- |
| `img/hero-banner.jpg` | 首頁 Hero 主視覺 | `16:9` | `1920 × 1080` | 午後金色自然光透過亞麻窗簾灑落，柔和溫暖的人像光影意境照，右側／中央留有視覺呼吸感以利疊放標題。 |
| `img/about-banner.jpg` | 關於頁頂部副 Banner | `16:9` | `1600 × 900` | 攝影師手持相機於自然光窗邊專注取景的唯美側拍，暖調景深氛圍。 |
| `img/photographer-portrait.jpg` | 關於頁攝影師肖像 | `4:5` | `800 × 1000` | 親切溫潤的攝影師自然光個人肖像，手持底片／無反相機，極簡暖米白背景。 |
| `img/studio-space.jpg` | 關於頁自然光攝影棚 | `4:3` | `1200 × 900` | 寬敞明亮的自然光攝影棚一隅：大面落地窗、白紗簾、溫潤木椅與乾燥花陳設。 |
| `img/studio-contact.jpg` | 聯絡頁工作室環境照 | `4:3` | `1200 × 900` | 工作室接待與整裝角落：木質邊桌、暖色光影、相框擺設與咖啡杯，傳遞安心舒適感。 |
| `img/portfolio-portrait-1.jpg` | 作品集（個人寫真）＆ 首頁精選 | `4:5` | `800 × 1000` | 窗邊自然光個人寫真：穿著米白針織衣的年輕女性，微笑自然不刻意擺拍，底片暖色調。 |
| `img/portfolio-portrait-2.jpg` | 作品集（個人寫真） | `4:5` | `800 × 1000` | 戶外林蔭與午後斜陽下的個人形象照，溫暖通透的逆光髮絲感。 |
| `img/portfolio-portrait-3.jpg` | 作品集（個人寫真） | `4:5` | `800 × 1000` | 極簡棚拍個人半身形象照，焦糖色背景與柔和側光，展現專業與親切氣質。 |
| `img/portfolio-couple-1.jpg` | 作品集（情侶紀錄）＆ 首頁精選 | `4:5` | `800 × 1000` | 黃昏河畔散步的情侶自然互動側拍，逆光暖金底片氛圍，兩人相視而笑。 |
| `img/portfolio-couple-2.jpg` | 作品集（情侶紀錄） | `4:5` | `800 × 1000` | 居家／咖啡館窗邊的情侶日常紀錄，手持咖啡與自然擁抱，溫暖柔和。 |
| `img/portfolio-couple-3.jpg` | 作品集（情侶紀錄） | `4:5` | `800 × 1000` | 簡約輕婚紗戶外紀錄，白色輕禮服在草地自然光下的唯美抓拍。 |
| `img/portfolio-commercial-1.jpg` | 作品集（商業空間）＆ 首頁精選 | `4:5` | `800 × 1000` | 獨立咖啡廳空間攝影：木質吧台、手沖咖啡與斜射陽光，雜誌編輯感構圖。 |
| `img/portfolio-commercial-2.jpg` | 作品集（商業空間） | `4:5` | `800 × 1000` | 選物店商品靜物攝影：手工陶瓷器皿與香氛蠟燭於亞麻布面上的光影層次。 |
| `img/portfolio-commercial-3.jpg` | 作品集（商業空間） | `4:5` | `800 × 1000` | 烘焙甜點工作室空間與麵包出爐特寫，溫暖焦糖色調與自然窗光。 |

> **備註**：作品集卡片統一採用 `4:5` 直式比例搭配 `object-fit: cover`，可讓 3 欄格線對齊整齊如攝影雜誌；燈箱開啟時則以 `max-width` / `max-height` 等比完整呈現原圖。

---

## 6. 後續開發順序與驗收基準（待計畫確認後執行）

1. **階段一：素材準備** — 生成上述 14 張風格一致之圖片並存入 `img/`。
2. **階段二：共用設計系統** — 撰寫 `style.css`（`:root` 變數、字體引入、共用 Header/Footer、元件樣式與 RWD 斷點）。
3. **階段三：四頁 HTML 建置** — 依序建立 `index.html`、`about.html`、`portfolio.html`、`contact.html`，落實語意化標籤與相對路徑。
4. **階段四：原生互動腳本** — 撰寫 `script.js` 實作 5 項互動與跨頁 `if` 防呆。
5. **階段五：跨頁與 RWD 驗收** — 驗證所有連結無 404、Console 零報錯、桌機與手機 (`< 768px`) 排版正常、燈箱／篩選／FAQ／表單驗證皆正常運作。
