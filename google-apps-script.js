// Google Apps Script 代碼 - 部署到 Google Spreadsheet
// 請將此代碼複製到 Google Apps Script 編輯器中

function doGet(e) {
  const action = e.parameter.action;

  switch(action) {
    case 'getVocabulary':
      return getVocabulary();
    case 'addVocabulary':
      return addVocabulary(e.parameter);
    case 'deleteVocabulary':
      return deleteVocabulary(e.parameter.id);
    default:
      return ContentService
        .createTextOutput(JSON.stringify({error: 'Invalid action'}))
        .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;

  switch(action) {
    case 'addVocabulary':
      return addVocabulary(data);
    case 'deleteVocabulary':
      return deleteVocabulary(data.id);
    default:
      return ContentService
        .createTextOutput(JSON.stringify({error: 'Invalid action'}))
        .setMimeType(ContentService.MimeType.JSON);
  }
}

function getVocabulary() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();

  // 跳過標題行
  const vocabulary = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][0]) { // 確保英文單字存在
      vocabulary.push({
        id: i, // 使用行號作為 ID
        english: data[i][0] || '',
        chinese: data[i][1] || '',
        wordRoot: data[i][2] || ''
      });
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({success: true, data: vocabulary}))
    .setMimeType(ContentService.MimeType.JSON);
}

function addVocabulary(params) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // 檢查是否已存在
  const existingData = sheet.getDataRange().getValues();
  for (let i = 1; i < existingData.length; i++) {
    if (existingData[i][0] && existingData[i][0].toLowerCase() === params.english.toLowerCase()) {
      return ContentService
        .createTextOutput(JSON.stringify({success: false, error: '單字已存在'}))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

  // 添加新行
  sheet.appendRow([
    params.english,
    params.chinese,
    params.wordRoot
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({success: true, message: '單字添加成功'}))
    .setMimeType(ContentService.MimeType.JSON);
}

function deleteVocabulary(id) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const rowIndex = parseInt(id) + 1; // +1 因為行號從 1 開始，且有標題行

  if (rowIndex <= 1) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: '無效的 ID'}))
      .setMimeType(ContentService.MimeType.JSON);
  }

  try {
    sheet.deleteRow(rowIndex);
    return ContentService
      .createTextOutput(JSON.stringify({success: true, message: '單字刪除成功'}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: '刪除失敗: ' + error.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// 初始化試算表標題（如果還沒有）
function setupSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // 檢查是否已有標題
  const firstRow = sheet.getRange(1, 1, 1, 3).getValues()[0];
  if (!firstRow[0]) {
    sheet.getRange(1, 1, 1, 3).setValues([['英文單字', '中文翻譯', '字根分析']]);
    sheet.setColumnWidths(1, 3, 200); // 設置列寬

    const sampleWords = [
      ['adapt', '適應', 'ad- (to) + apt (fit)'],
      ['benefit', '益處；利益', 'bene- (good) + fit (do)'],
      ['curious', '好奇的', 'curi- (care) + -ous (full of)'],
      ['diverse', '多樣的', 'di- (two) + verse (turn)'],
      ['enormous', '巨大的', 'e- (out) + norm (rule) + -ous (full of)'],
      ['fortunate', '幸運的', 'fort- (strong) + -ate (state)'],
      ['generate', '產生；製造', 'gene- (birth/origin) + -rate (make)'],
      ['habitat', '棲息地', 'habi- (have) + -tat (state)'],
      ['identify', '識別；認出', 'id- (same) + -fine (limit)'],
      ['justify', '證明合理；說明理由', 'just- (right) + -ify (make)']
    ];

    sheet.getRange(2, 1, sampleWords.length, 3).setValues(sampleWords);
  }
}
