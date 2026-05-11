# Google Apps Script 設置指南

## 步驟 1: 創建 Google Spreadsheet

1. 前往 [Google Sheets](https://sheets.google.com)
2. 創建一個新的空白試算表
3. 將試算表命名為 "英文單字卡資料庫"
4. 在第一行輸入標題：
   - A1: 英文單字
   - B1: 中文翻譯
   - C1: 字根分析

## 步驟 2: 創建 Google Apps Script

1. 在試算表中，點擊選單列的 **擴充功能** > **Apps Script**
2. 刪除預設的 `Code.gs` 內容
3. 複製貼上 `google-apps-script.js` 的完整內容
4. 儲存腳本（Ctrl+S 或 Cmd+S）

## 步驟 3: 部署 Web App

1. 點擊 **部署** > **新增部署**
2. 選擇類型為 **Web 應用程式**
3. 設定：
   - **說明**：英文單字卡 API
   - **執行身分**：我自己
   - **有權存取的人**：任何人
4. 點擊 **部署**
5. **複製產生的網址**（這是您的 API URL）

## 步驟 4: 配置前端應用程式

1. 開啟 `js/data.js` 文件
2. 將 `SPREADSHEET_API_URL` 的值替換為您剛剛複製的 API URL：

```javascript
const SPREADSHEET_API_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
```

## 步驟 5: 初始化試算表（可選）

在 Apps Script 編輯器中執行 `setupSheet()` 函數來初始化標題行。

## 測試 API

您可以通過以下 URL 測試 API：

- 獲取所有單字：`YOUR_API_URL?action=getVocabulary`
- 添加單字：`YOUR_API_URL?action=addVocabulary&english=test&chinese=測試&wordRoot=test-root`

## 故障排除

### CORS 錯誤
如果遇到 CORS 錯誤，請確保：
1. Web App 部署設定為 "任何人" 可以存取
2. API URL 正確

### 權限錯誤
如果遇到權限錯誤：
1. 確保 Apps Script 有權限存取試算表
2. 重新授權 Apps Script

### API 調用失敗
檢查：
1. API URL 是否正確
2. 試算表是否共享給 Apps Script
3. Apps Script 是否已部署