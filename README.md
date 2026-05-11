# 📚 英文單字卡

一個互動式的英文單字學習應用，具有翻頁效果和管理功能。現在支援 Google Spreadsheet 作為後端資料庫！

## ✨ 主要功能

### 📖 主學習頁面 (index.html)
- **翻頁卡片效果**：點擊卡片在英文單字和中文解釋之間翻轉
- **直觀的 3D 翻頁動畫**：使用 CSS 3D Transform 實現流暢的翻頁效果
- **導航控制**：上一個/下一個按鈕輕鬆瀏覽單字
- **進度顯示**：目前位置計數器
- **字根分析**：顯示單字的字根結構分析

### ⚙️ 管理頁面 (admin.html)
- **智能輸入**：只需輸入英文單字，系統自動填入中文翻譯和字根分析
- **Google Spreadsheet 整合**：資料儲存在雲端，可多人共享
- **即時翻譯**：使用免費 API 自動翻譯為繁體中文
- **字根分析**：自動分析英文單字的字根結構
- **即時同步**：添加新單字立即同步到所有用戶

## 🗄️ 資料架構

Google Spreadsheet 欄位：
- **英文單字**：單字本身
- **中文翻譯**：繁體中文翻譯
- **字根分析**：單字的字根結構說明

## 🚀 快速開始

### 1. 設置 Google Spreadsheet 後端

請參考 [`GOOGLE_SETUP.md`](GOOGLE_SETUP.md) 進行完整設置。

### 2. 配置 API URL

編輯 `js/data.js` 中的 `SPREADSHEET_API_URL`：

```javascript
const SPREADSHEET_API_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
```

### 3. 開始使用

1. 開啟 `index.html` 開始學習
2. 點擊右上角「⚙️ 管理」進入管理頁面
3. 添加新單字，系統會自動填入翻譯和字根分析

## 📋 使用方式

### 學習單字
1. 在瀏覽器中開啟 `index.html`
2. 查看卡片上的英文單字
3. **點擊卡片**翻轉到背面，查看中文解釋和字根分析
4. 使用「上一個」和「下一個」按鈕導航
5. 右上角「⚙️ 管理」連結可進入管理頁面

### 管理單字
1. 點擊主頁面右上角的「⚙️ 管理」按鈕
2. 在「英文單字」欄位輸入單字
3. 點擊「🔍 自動填入」按鈕，系統會自動：
   - 翻譯為繁體中文
   - 分析字根結構
4. 檢查自動填入的內容是否正確，可手動修改
5. 點擊「✓ 添加單字」保存到 Google Spreadsheet

## 🔧 技術特點

- **雲端儲存**：使用 Google Spreadsheet 作為資料庫
- **多人共享**：所有用戶共享同一份資料
- **自動翻譯**：整合免費翻譯 API
- **字根分析**：智能分析英文單字結構
- **響應式設計**：支援桌面和行動設備
- **3D CSS 動畫**：使用 `transform-style: preserve-3d` 實現翻頁效果
- **無需伺服器**：純前端應用，資料儲存在 Google 雲端

## 📁 檔案結構

```
homework02/
├── index.html              # 主學習頁面
├── admin.html             # 管理頁面
├── css/
│   ├── style.css          # 主頁面樣式和翻頁動畫
│   └── admin.css          # 管理頁面樣式
├── js/
│   ├── data.js            # Google Spreadsheet API 整合
│   ├── script.js          # 主頁面邏輯
│   ├── admin.js           # 管理頁面邏輯
│   └── wordroot.js        # 字根分析引擎
├── google-apps-script.js  # Google Apps Script 程式碼
├── GOOGLE_SETUP.md        # Google Spreadsheet 設置指南
└── README.md              # 本檔案
```

## 🔍 字根分析功能

系統會自動分析英文單字的字根結構，例如：
- **Adapt** → `ad- (to) + apt (fit) → 適應`
- **Benefit** → `bene (good) + fit (do) → 益處`
- **Generate** → `gen (birth) + erate (cause) → 產生`

## 🌐 API 整合

### 翻譯 API
- **MyMemory API**：免費翻譯服務
- **LibreTranslate**：開源翻譯 API

### 字根分析
- 自建字根資料庫
- 支持常見的拉丁文和希臘文字根
- 自動組合分析

## 🛠️ 自訂和擴展

### 添加更多字根規則
編輯 `js/wordroot.js` 中的 `rootDatabase` 物件：

```javascript
const rootDatabase = {
  prefixes: {
    'ad': 'to, toward',
    // 添加更多...
  },
  roots: {
    'apt': 'fit, suitable',
    // 添加更多...
  },
  suffixes: {
    'able': 'capable of',
    // 添加更多...
  }
};
```

### 修改翻譯 API
在 `js/admin.js` 中修改 `translateToChineseTraditional` 函數以使用不同的翻譯服務。

### 自訂樣式
- `css/style.css` - 修改主頁面的顏色、字體或動畫
- `css/admin.css` - 修改管理頁面的樣式

## ❓ 常見問題

**Q: 如何設置 Google Spreadsheet？**
A: 請參考 `GOOGLE_SETUP.md` 文件進行完整設置。

**Q: 為什麼無法連接到 API？**
A: 請檢查：
1. API URL 是否正確配置
2. Google Apps Script 是否已正確部署
3. 試算表權限設定

**Q: 自動翻譯不準確怎麼辦？**
A: 您可以在管理頁面手動修改自動填入的中文翻譯。

**Q: 如何重置資料？**
A: 在 Google Spreadsheet 中直接刪除或修改資料。

**Q: 可以在多個設備間同步資料嗎？**
A: 是的！所有資料都儲存在 Google Spreadsheet 中，自動同步。

## 📄 授權

此項目為教育用途創建。

---

祝你學習愉快！ 📚✨
