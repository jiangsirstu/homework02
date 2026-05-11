# Google OAuth 認證設置指南

## 步驟 1: 創建 Google Cloud 項目

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 創建新項目或選擇現有項目
3. 啟用 Google+ API 和 Google Identity API

## 步驟 2: 配置 OAuth 同意畫面

1. 在 Cloud Console 中，前往 **API 和服務** > **OAuth 同意畫面**
2. 選擇 **外部** 用戶類型
3. 填寫應用程式資訊：
   - **應用程式名稱**：英文單字卡管理系統
   - **使用者支援電子郵件**：您的 Gmail
   - **開發人員聯絡資訊**：您的 Gmail

## 步驟 3: 創建 OAuth 2.0 憑證

1. 前往 **API 和服務** > **憑證**
2. 點擊 **+ 建立憑證** > **OAuth 2.0 用戶端 ID**
3. 應用程式類型選擇 **網頁應用程式**
4. 添加授權的 JavaScript 來源：
   - `http://localhost:8000` (開發用)
   - 您的生產域名
5. 添加授權的重新導向 URI：
   - `http://localhost:8000` (開發用)
   - 您的生產域名 + `/admin.html`

## 步驟 4: 獲取憑證

複製以下資訊：
- **用戶端 ID**
- **用戶端密鑰**（如果需要）

## 步驟 5: 配置允許的用戶

編輯 `js/google-auth.js` 中的 `ALLOWED_USERS` 陣列：

```javascript
const ALLOWED_USERS = [
  'your-email@gmail.com',
  'admin@example.com'
];
```

## 步驟 6: 載入 Google API

在您的 HTML 中添加：

```html
<script src="https://apis.google.com/js/platform.js" async defer></script>
```

## 安全注意事項

- 僅將必要的權限授予應用程式
- 定期輪換用戶端密鑰
- 監控應用程式的使用情況
- 不要將憑證提交到版本控制系統