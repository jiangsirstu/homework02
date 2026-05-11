// 簡單密碼認證系統
// 適合小型應用或開發測試使用

const SIMPLE_AUTH_CONFIG = {
  // 設定管理員密碼 (建議使用強密碼)
  adminPassword: 'admin123', // 請修改為你的密碼

  // 設定管理員名稱
  adminName: '管理員',

  // 登入狀態保留時間 (分鐘)
  sessionTimeout: 60,

  // 是否啟用登入功能 (設為 false 則停用登入檢查)
  enabled: true
};

// 認證狀態管理
class SimpleAuth {
  constructor() {
    this.isLoggedIn = false;
    this.loginTime = null;
    this.userName = null;
  }

  // 檢查登入狀態
  checkLoginStatus() {
    if (!SIMPLE_AUTH_CONFIG.enabled) {
      this.isLoggedIn = true;
      this.userName = SIMPLE_AUTH_CONFIG.adminName;
      return true;
    }

    const loginStatus = localStorage.getItem('simple_auth_logged_in');
    const loginTime = localStorage.getItem('simple_auth_login_time');

    if (loginStatus === 'true' && loginTime) {
      const now = Date.now();
      const sessionAge = (now - parseInt(loginTime)) / (1000 * 60); // 分鐘

      if (sessionAge < SIMPLE_AUTH_CONFIG.sessionTimeout) {
        this.isLoggedIn = true;
        this.loginTime = parseInt(loginTime);
        this.userName = localStorage.getItem('simple_auth_username') || SIMPLE_AUTH_CONFIG.adminName;
        return true;
      } else {
        // 登入過期
        this.logout();
      }
    }

    return false;
  }

  // 登入
  login(password) {
    if (!SIMPLE_AUTH_CONFIG.enabled) {
      this.isLoggedIn = true;
      this.userName = SIMPLE_AUTH_CONFIG.adminName;
      this.saveLoginStatus();
      return { success: true };
    }

    if (password === SIMPLE_AUTH_CONFIG.adminPassword) {
      this.isLoggedIn = true;
      this.loginTime = Date.now();
      this.userName = SIMPLE_AUTH_CONFIG.adminName;
      this.saveLoginStatus();
      return { success: true };
    } else {
      return { success: false, error: '密碼錯誤' };
    }
  }

  // 儲存登入狀態
  saveLoginStatus() {
    localStorage.setItem('simple_auth_logged_in', 'true');
    localStorage.setItem('simple_auth_login_time', this.loginTime.toString());
    localStorage.setItem('simple_auth_username', this.userName);
  }

  // 登出
  logout() {
    this.isLoggedIn = false;
    this.loginTime = null;
    this.userName = null;
    localStorage.removeItem('simple_auth_logged_in');
    localStorage.removeItem('simple_auth_login_time');
    localStorage.removeItem('simple_auth_username');
  }

  // 檢查權限 (簡單版本總是返回 true)
  hasPermission() {
    return this.isLoggedIn;
  }
}

// 全域認證實例
const simpleAuth = new SimpleAuth();