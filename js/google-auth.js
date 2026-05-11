// Google OAuth 認證系統
// 用於管理頁面的權限控制

// 配置
const GOOGLE_AUTH_CONFIG = {
  // 您的 Google OAuth 用戶端 ID
  clientId: 'YOUR_CLIENT_ID_HERE', // 請替換為您的實際用戶端 ID

  // 允許訪問管理頁面的 Google 帳戶
  allowedUsers: [
    'your-admin@gmail.com', // 請替換為實際的允許用戶郵箱
    // 添加更多允許的用戶
  ],

  // 登入狀態保留時間 (分鐘)
  sessionTimeout: 60,

  // 是否啟用認證 (設為 false 則停用權限檢查)
  enabled: true
};

// Google Auth 實例
let googleAuth = null;

// 認證狀態管理
class GoogleAuthManager {
  constructor() {
    this.isLoggedIn = false;
    this.userInfo = null;
    this.loginTime = null;
  }

  // 初始化 Google Auth
  async init() {
    return new Promise((resolve, reject) => {
      if (!GOOGLE_AUTH_CONFIG.enabled) {
        this.isLoggedIn = true;
        resolve();
        return;
      }

      // 檢查 Client ID 是否已配置
      if (GOOGLE_AUTH_CONFIG.clientId === 'YOUR_CLIENT_ID_HERE' || !GOOGLE_AUTH_CONFIG.clientId) {
        reject(new Error('Google Client ID 未配置。請先設置有效的 Client ID，或使用開發者設定停用認證。'));
        return;
      }

      // 載入 Google API
      if (typeof gapi === 'undefined') {
        reject(new Error('Google API 未載入。請檢查網路連線和 Google API 腳本載入。'));
        return;
      }

      gapi.load('auth2', async () => {
        try {
          googleAuth = await gapi.auth2.init({
            client_id: GOOGLE_AUTH_CONFIG.clientId,
            scope: 'profile email'
          });

          // 檢查是否已登入
          if (googleAuth.isSignedIn.get()) {
            const user = googleAuth.currentUser.get();
            await this.handleSignIn(user);
          }

          resolve();
        } catch (error) {
          reject(error);
        }
      });
    });
  }

  // 處理登入
  async handleSignIn(googleUser) {
    const profile = googleUser.getBasicProfile();
    const email = profile.getEmail();

    if (!GOOGLE_AUTH_CONFIG.allowedUsers.includes(email)) {
      await this.signOut();
      throw new Error(`用戶 ${email} 沒有訪問權限`);
    }

    this.isLoggedIn = true;
    this.userInfo = {
      id: profile.getId(),
      name: profile.getName(),
      email: email,
      imageUrl: profile.getImageUrl()
    };
    this.loginTime = Date.now();

    // 儲存到 localStorage
    this.saveLoginStatus();

    return this.userInfo;
  }

  // 登入
  async signIn() {
    if (!GOOGLE_AUTH_CONFIG.enabled) {
      this.isLoggedIn = true;
      return { name: '開發者模式', email: 'dev@localhost' };
    }

    try {
      const googleUser = await googleAuth.signIn({
        prompt: 'select_account'
      });
      return await this.handleSignIn(googleUser);
    } catch (error) {
      throw error;
    }
  }

  // 登出
  async signOut() {
    if (!GOOGLE_AUTH_CONFIG.enabled) {
      this.isLoggedIn = false;
      this.userInfo = null;
      return;
    }

    try {
      await googleAuth.signOut();
      this.clearLoginStatus();
      this.isLoggedIn = false;
      this.userInfo = null;
      this.loginTime = null;
    } catch (error) {
      console.error('登出失敗:', error);
    }
  }

  // 檢查登入狀態
  checkLoginStatus() {
    if (!GOOGLE_AUTH_CONFIG.enabled) {
      this.isLoggedIn = true;
      this.userInfo = { name: '開發者模式', email: 'dev@localhost' };
      return true;
    }

    // 檢查 localStorage
    const loginStatus = localStorage.getItem('google_auth_logged_in');
    const loginTime = localStorage.getItem('google_auth_login_time');
    const userInfo = localStorage.getItem('google_auth_user_info');

    if (loginStatus === 'true' && loginTime && userInfo) {
      const now = Date.now();
      const sessionAge = (now - parseInt(loginTime)) / (1000 * 60);

      if (sessionAge < GOOGLE_AUTH_CONFIG.sessionTimeout) {
        this.isLoggedIn = true;
        this.loginTime = parseInt(loginTime);
        this.userInfo = JSON.parse(userInfo);
        return true;
      } else {
        // 登入過期
        this.clearLoginStatus();
      }
    }

    // 檢查 Google Auth 狀態
    if (googleAuth && googleAuth.isSignedIn.get()) {
      const googleUser = googleAuth.currentUser.get();
      const profile = googleUser.getBasicProfile();
      const email = profile.getEmail();

      if (GOOGLE_AUTH_CONFIG.allowedUsers.includes(email)) {
        this.handleSignIn(googleUser);
        return true;
      }
    }

    return false;
  }

  // 儲存登入狀態
  saveLoginStatus() {
    localStorage.setItem('google_auth_logged_in', 'true');
    localStorage.setItem('google_auth_login_time', this.loginTime.toString());
    localStorage.setItem('google_auth_user_info', JSON.stringify(this.userInfo));
  }

  // 清除登入狀態
  clearLoginStatus() {
    localStorage.removeItem('google_auth_logged_in');
    localStorage.removeItem('google_auth_login_time');
    localStorage.removeItem('google_auth_user_info');
  }

  // 獲取剩餘登入時間 (分鐘)
  getRemainingTime() {
    if (!this.isLoggedIn || !this.loginTime) return 0;

    const now = Date.now();
    const elapsed = (now - this.loginTime) / (1000 * 60);
    const remaining = GOOGLE_AUTH_CONFIG.sessionTimeout - elapsed;

    return Math.max(0, remaining);
  }
}

// 全域實例
const googleAuthManager = new GoogleAuthManager();

// 導出給全域使用
window.GoogleAuthManager = GoogleAuthManager;
window.googleAuthManager = googleAuthManager;