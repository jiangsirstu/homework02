// 目前卡片索引
let currentIndex = 0;
let vocabularyData = [];

// 頁面加載時初始化
document.addEventListener('DOMContentLoaded', function() {
  // 從 data.js 載入詞彙資料
  vocabularyData = loadVocabulary();
  
  if (vocabularyData.length === 0) {
    document.querySelector('.card-front').textContent = '無資料';
    return;
  }
  
  // 顯示第一張卡片
  displayCard(0);
  
  // 添加事件監聽器
  document.querySelector('.card').addEventListener('click', flipCard);
  document.getElementById('prevBtn').addEventListener('click', previousCard);
  document.getElementById('nextBtn').addEventListener('click', nextCard);
});

// 顯示卡片
function displayCard(index) {
  // 確保索引在範圍內
  if (index < 0) index = vocabularyData.length - 1;
  if (index >= vocabularyData.length) index = 0;
  
  currentIndex = index;
  
  const word = vocabularyData[index];
  const card = document.querySelector('.card');
  const cardFront = document.querySelector('.card-front');
  const cardBack = document.querySelector('.card-back');
  const counter = document.querySelector('.counter');
  
  // 重置卡片狀態
  card.classList.remove('flipped');
  
  // 更新正面（英文單字）
  cardFront.textContent = word.english;
  
  // 更新背面
  cardBack.innerHTML = `
    <div class="chinese">${word.chinese}</div>
    <div class="part-of-speech">[ ${word.partOfSpeech} ]</div>
    <div class="example">${word.example}</div>
    ${word.root ? `<div class="word-root">📚 字根：${word.root}</div>` : ''}
  `;
  
  // 更新計數器
  counter.textContent = `${index + 1} / ${vocabularyData.length}`;
  
  // 更新按鈕狀態
  updateButtons();
}

// 翻轉卡片
function flipCard() {
  const card = document.querySelector('.card');
  card.classList.toggle('flipped');
}

// 上一張卡片
function previousCard() {
  displayCard(currentIndex - 1);
}

// 下一張卡片
function nextCard() {
  displayCard(currentIndex + 1);
}

// 更新按鈕狀態
function updateButtons() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  // 如果只有一張卡片或沒有卡片，禁用按鈕
  if (vocabularyData.length <= 1) {
    prevBtn.disabled = true;
    nextBtn.disabled = true;
  } else {
    prevBtn.disabled = false;
    nextBtn.disabled = false;
  }
}
