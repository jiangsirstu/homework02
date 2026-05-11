// Google Spreadsheet API 配置
// 請將此 URL 替換為您的 Google Apps Script 部署 URL
const SPREADSHEET_API_URL = 'https://script.google.com/macros/s/AKfycbyzxHJJJbWY9NiEWOe1_yql8x6n7S7w7UzvClhlZQV2MfmH-TIBNajNdx4l-RHvKFhw7w/exec';

// 英文單字卡資料 - 現在從 Google Spreadsheet 獲取
let vocabulary = [];

// 從 Google Spreadsheet 獲取資料
async function loadVocabulary() {
  try {
    const response = await fetch(`${SPREADSHEET_API_URL}?action=getVocabulary`);
    const result = await response.json();

    if (result.success) {
      vocabulary = result.data;
      return vocabulary;
    } else {
      console.error('獲取單字失敗:', result.error);
      return [];
    }
  } catch (error) {
    console.error('網路錯誤:', error);
    // 如果網路錯誤，返回空的陣列
    return [];
  }
}

// 保存資料到 Google Spreadsheet
async function saveVocabulary(data) {
  // 這個函數現在不需要，因為資料直接儲存在 Google Spreadsheet
  // 但為了保持 API 一致性，我們保留這個函數
  vocabulary = data;
}

// 添加新單字到 Google Spreadsheet
async function addVocabulary(word) {
  try {
    const url = `${SPREADSHEET_API_URL}?action=addVocabulary&english=${encodeURIComponent(word.english)}&chinese=${encodeURIComponent(word.chinese)}&wordRoot=${encodeURIComponent(word.wordRoot || '')}`;
    const response = await fetch(url);
    const result = await response.json();

    if (result.success) {
      // 重新載入資料
      await loadVocabulary();
      return word;
    } else {
      throw new Error(result.error || '添加失敗');
    }
  } catch (error) {
    console.error('添加單字失敗:', error);
    throw error;
  }
}

// 刪除單字從 Google Spreadsheet
async function deleteVocabulary(id) {
  try {
    const url = `${SPREADSHEET_API_URL}?action=deleteVocabulary&id=${encodeURIComponent(id)}`;
    const response = await fetch(url);
    const result = await response.json();

    if (result.success) {
      // 重新載入資料
      await loadVocabulary();
      return true;
    } else {
      throw new Error(result.error || '刪除失敗');
    }
  } catch (error) {
    console.error('刪除單字失敗:', error);
    throw error;
  }
}

// 獲取單字數量
function getVocabularyCount() {
  return vocabulary.length;
}

// 檢查 API 連接
async function checkAPIConnection() {
  try {
    const response = await fetch(`${SPREADSHEET_API_URL}?action=getVocabulary`);
    const result = await response.json();
    return result.success === true;
  } catch (error) {
    return false;
  }
}
