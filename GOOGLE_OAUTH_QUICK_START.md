# 🚀 Google OAuth 快速設置指南

## 問題診斷

如果您看到 "Google API 載入失敗" 錯誤，這通常是因為：

1. **Client ID 未配置** - 使用預設的占位符
2. **網路問題** - Google API 無法載入
3. **CORS 限制** - 本地開發環境的限制

## 🧪 立即測試（推薦）

### 步驟 1: 使用測試模式
1. 開啟 `http://localhost:8000/google-login.html`
2. 點擊右上角的 **⚙️ 設定**
3. 點擊 **🧪 測試模式登入**
4. 系統會模擬登入並跳轉到管理頁面

### 步驟 2: 停用認證（開發用）
1. 在設定面板中點擊 **停用認證**
2. 重新載入頁面
3. 直接訪問 `admin.html`

## 🔧 完整 Google OAuth 設置

### 選項 1: 快速設置（推薦新手）

1. **建立 Google Cloud 項目**：
   - 前往 https://console.cloud.google.com/
   - 建立新項目

2. **啟用 Google+ API**：
   - 在 API 程式庫中搜尋 "Google+ API"
   - 啟用該 API

3. **建立 OAuth 憑證**：
   - 前往「API 和服務」>「憑證」
   - 點擊「建立憑證」>「OAuth 2.0 用戶端 ID」
   - 應用程式類型：**網頁應用程式**
   - 授權的 JavaScript 來源：`http://localhost:8000`
   - 授權的重新導向 URI：`http://localhost:8000/google-login.html`

4. **獲取 Client ID**：
   - 複製產生的「用戶端 ID」

### 選項 2: 使用現有項目

如果您已經有 Google Cloud 項目：
1. 確認已啟用 Google+ API
2. 檢查 OAuth 同意畫面已配置
3. 確認授權的來源包含 `http://localhost:8000`

## ⚙️ 配置應用程式

編輯 `js/google-auth.js`：

```javascript
const GOOGLE_AUTH_CONFIG = {
  clientId: '您的實際_Client_ID_這裡',

  allowedUsers: [
    '您的Gmail@gmail.com',
    // 添加其他允許的帳戶
  ],

  enabled: true
};
```

## 🧪 測試完整功能

1. **設定 Client ID**：
   ```javascript
   clientId: '123456789-abcdef.apps.googleusercontent.com'
   ```

2. **設定允許用戶**：
   ```javascript
   allowedUsers: ['your.email@gmail.com']
   ```

3. **測試登入**：
   - 使用允許的 Google 帳戶登入
   - 確認可以訪問管理頁面

## 🔍 故障排除

### 錯誤："Client ID 未配置"
- 在設定面板輸入有效的 Client ID
- 或使用測試模式

### 錯誤："Google API 未載入"
- 檢查網路連線
- 確認 `https://apis.google.com/js/platform.js` 可訪問
- 嘗試重新載入頁面

### 錯誤："沒有訪問權限"
- 檢查 `allowedUsers` 陣列是否包含您的 Gmail
- 確認使用正確的 Google 帳戶登入

### 登入後無法訪問管理頁面
- 檢查瀏覽器控制台是否有錯誤
- 確認 `admin.html` 正確載入 Google Auth 腳本

## 📱 生產環境部署

部署到生產環境時：
1. 更新授權的來源為您的域名
2. 確保 HTTPS 啟用
3. 測試所有功能正常

## 💡 提示

- **開發階段**：使用測試模式或停用認證
- **生產環境**：務必啟用認證並正確配置
- **安全性**：定期檢查允許用戶列表
- **備份**：保存您的 Client ID 和配置

現在您可以開始測試系統了！如果還有問題，請查看瀏覽器控制台的詳細錯誤信息。