// 英文單字卡資料
const vocabulary = [
  {
    id: 1,
    english: "Adapt",
    chinese: "適應",
    partOfSpeech: "動詞",
    example: "We need to adapt to the new environment."
  },
  {
    id: 2,
    english: "Benefit",
    chinese: "益處；利益",
    partOfSpeech: "名詞/動詞",
    example: "Exercise has many health benefits."
  },
  {
    id: 3,
    english: "Curious",
    chinese: "好奇的",
    partOfSpeech: "形容詞",
    example: "The child is curious about everything."
  },
  {
    id: 4,
    english: "Diverse",
    chinese: "多樣的",
    partOfSpeech: "形容詞",
    example: "Our school has a diverse student body."
  },
  {
    id: 5,
    english: "Enormous",
    chinese: "巨大的",
    partOfSpeech: "形容詞",
    example: "The elephant is an enormous animal."
  },
  {
    id: 6,
    english: "Fortunate",
    chinese: "幸運的",
    partOfSpeech: "形容詞",
    example: "I am fortunate to have good friends."
  },
  {
    id: 7,
    english: "Generate",
    chinese: "產生；製造",
    partOfSpeech: "動詞",
    example: "Solar panels generate electricity from sunlight."
  },
  {
    id: 8,
    english: "Habitat",
    chinese: "棲息地",
    partOfSpeech: "名詞",
    example: "The rainforest is the habitat of many animals."
  },
  {
    id: 9,
    english: "Identify",
    chinese: "識別；認出",
    partOfSpeech: "動詞",
    example: "Can you identify the bird in this picture?"
  },
  {
    id: 10,
    english: "Justify",
    chinese: "證明...合理；說明理由",
    partOfSpeech: "動詞",
    example: "Please justify your decision with examples."
  }
];

// 從 localStorage 獲取資料或使用預設值
function loadVocabulary() {
  const stored = localStorage.getItem('vocabulary');
  if (stored) {
    return JSON.parse(stored);
  }
  saveVocabulary(vocabulary);
  return vocabulary;
}

// 保存資料到 localStorage
function saveVocabulary(data) {
  localStorage.setItem('vocabulary', JSON.stringify(data));
}

// 添加新單字
function addVocabulary(word) {
  const data = loadVocabulary();
  const newId = Math.max(...data.map(v => v.id), 0) + 1;
  word.id = newId;
  // 確保字根欄位存在（即使沒有也沒關係）
  if (!word.root) {
    word.root = '';
  }
  data.push(word);
  saveVocabulary(data);
  return word;
}

// 刪除單字
function deleteVocabulary(id) {
  const data = loadVocabulary();
  const index = data.findIndex(v => v.id === id);
  if (index > -1) {
    data.splice(index, 1);
    saveVocabulary(data);
    return true;
  }
  return false;
}
