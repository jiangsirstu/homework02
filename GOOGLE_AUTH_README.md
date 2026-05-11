# Google OAuth 管理認證設置完成指南

## ✅ 已完成的功能

### 1. Google OAuth 認證系統 (`js/google-auth.js`)
- 整合 Google Sign-In API
- 支援權限控制（僅允許特定用戶）
- 自動 session 管理（60分鐘超時）
- localStorage 持久化登入狀態

### 2. Google 登入頁面 (`google-login.html`)
- Google 登入按鈕
- 權限檢查和錯誤處理
- 開發者設定面板（可臨時修改設定）
- 美觀的 UI 設計

### 3. 管理頁面權限控制 (`admin.html`)
- 載入時檢查登入狀態
- 未登入自動跳轉到登入頁面
- 顯示登入用戶資訊
- 登出功能

### 4. 學習頁面更新 (`index.html`)
- 管理連結指向 `google-login.html`

## 🔧 設置步驟

### 步驟 1: 獲取 Google OAuth 憑證

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 創建或選擇項目
3. 啟用 **Google+ API**
4. 前往 **API 和服務** > **憑證**
5. 建立 **OAuth 2.0 用戶端 ID**
   - 應用程式類型：**網頁應用程式**
   - 授權的 JavaScript 來源：`http://localhost:8000`
   - 授權的重新導向 URI：`http://localhost:8000/google-login.html`

### 步驟 2: 配置應用程式

編輯 `js/google-auth.js`：

```javascript
const GOOGLE_AUTH_CONFIG = {
  clientId: 'YOUR_ACTUAL_CLIENT_ID', // 替換為您的用戶端 ID

  allowedUsers: [
    'admin@yourdomain.com', // 添加允許的 Google 帳戶
    'manager@yourdomain.com'
  ],

  sessionTimeout: 60, // 登入超時時間（分鐘）
  enabled: true // 設為 false 可停用認證
};
```

### 步驟 3: 更新 HTML 中的 Client ID

在 `google-login.html` 和 `admin.html` 中更新：

```html
<meta name="google-signin-client_id" content="YOUR_ACTUAL_CLIENT_ID">
```

## 🧪 測試認證系統

1. **啟動本地伺服器**：
   ```bash
   python3 -m http.server 8000
   ```

2. **訪問登入頁面**：
   - 開啟 `http://localhost:8000/google-login.html`
   - 使用允許的 Google 帳戶登入

3. **測試權限控制**：
   - 使用未授權帳戶嘗試登入（應該被拒絕）
   - 使用授權帳戶登入（應該成功進入管理頁面）

## 🔒 安全功能

- **權限檢查**：只允許指定 Google 帳戶訪問
- **Session 管理**：自動登出超時用戶
- **CSRF 保護**：使用 Google 的安全 token
- **開發者模式**：可臨時停用認證以便開發

## 🛠️ 開發者功能

在登入頁面點擊 **⚙️ 設定** 可以：
- 臨時更新 Client ID
- 停用/啟用認證檢查
- 方便開發和測試

## 🚀 生產部署

1. 將 Client ID 更新為生產環境的
2. 添加生產域名的授權來源
3. 測試所有功能正常
4. 部署到您的網頁伺服器

## 📋 檔案總結

- `GOOGLE_OAUTH_SETUP.md` - 詳細設置指南
- `js/google-auth.js` - Google 認證邏輯
- `google-login.html` - 登入介面
- `admin.html` - 受保護的管理頁面
- `index.html` - 已更新管理連結

現在您的管理頁面已經有完整的 Google 用戶認證保護了！