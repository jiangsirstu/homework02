// 頁面加載時初始化
document.addEventListener('DOMContentLoaded', async function() {
  // 檢查 API 連接
  const isConnected = await checkAPIConnection();
  if (!isConnected) {
    showMessage('⚠️ 無法連接到 Google Spreadsheet API，請檢查網路連接或 API URL 配置', 'error');
  }

  // 顯示已有的單字列表
  await displayVocabularyList();

  // 添加表單提交事件
  document.getElementById('vocabularyForm').addEventListener('submit', handleFormSubmit);

  // 添加重置按鈕事件
  document.getElementById('resetBtn').addEventListener('click', function() {
    document.getElementById('vocabularyForm').reset();
    document.getElementById('wordRoot').value = '';
  });

  // 添加自動填入按鈕事件
  document.getElementById('autoFillBtn').addEventListener('click', handleAutoFill);
});

// 調用 Free Dictionary API 獲取詞性和例句
async function fetchDictionaryData(word) {
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`);
    if (!response.ok) {
      throw new Error('Word not found');
    }
    const data = await response.json();
    return data[0];
  } catch (error) {
    console.error('Dictionary API error:', error);
    return null;
  }
}

// 調用翻譯 API 獲取中文翻譯
async function translateToChineseTraditional(text) {
  try {
    // 方案 1: 嘗試 LibreTranslate API（完全免費，不需認證）
    try {
      const response = await fetch('https://libretranslate.de/translate', {
        method: 'POST',
        body: JSON.stringify({
          q: text,
          source: 'en',
          target: 'zh'  // 中文（通常會返回簡體，需要轉換）
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.translatedText) {
          return simplifiedToTraditional(data.translatedText);
        }
      }
    } catch (e) {
      console.log('LibreTranslate 嘗試失敗，使用備用方案');
    }
    
    // 方案 2: 備用方案 - MyMemory API
    const response2 = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|zh-CN`
    );
    const data2 = await response2.json();
    
    if (data2.responseStatus === 200) {
      return simplifiedToTraditional(data2.responseData.translatedText);
    }
    
    return null;
  } catch (error) {
    console.error('Translation API error:', error);
    return null;
  }
}

// 簡體轉繁體（簡單映射）
function simplifiedToTraditional(text) {
  const map = {
    '的': '的', '这': '這', '样': '樣', '从': '從', '发': '發', '对': '對',
    '国': '國', '学': '學', '生': '生', '说': '說', '知': '知', '好': '好',
    '时': '時', '让': '讓', '被': '被', '为': '為', '把': '把', '来': '來',
    '了': '了', '可': '可', '无': '無', '有': '有', '面': '面', '种': '種',
    '两': '兩', '行': '行', '下': '下', '他': '他', '起': '起', '会': '會',
    '代': '代', '分': '分', '中': '中', '高': '高', '新': '新', '老': '老',
    '出': '出', '动': '動', '手': '手', '地': '地', '要': '要', '觉': '覺',
    '给': '給', '着': '著', '体': '體', '系': '系', '别': '別', '查': '查',
    '转': '轉', '应': '應', '器': '器', '己': '己', '进': '進', '压': '壓',
    '华': '華', '台': '台', '阶': '階', '级': '級', '经': '經', '过': '過',
    '历': '歷', '全': '全', '通': '通', '宪': '憲', '法': '法', '制': '制',
    '度': '度', '问': '問', '题': '題', '使': '使', '用': '用', '当': '當',
    '然': '然', '后': '後', '者': '者', '与': '與', '及': '及', '等': '等',
    '同': '同', '类': '類', '性': '性', '人': '人', '们': '們', '方': '方',
    '民': '民', '年': '年', '月': '月', '日': '日', '小': '小', '大': '大',
    '多': '多', '少': '少', '长': '長', '短': '短', '早': '早', '晚': '晚',
    '南': '南', '北': '北', '东': '東', '西': '西', '中': '中', '上': '上',
    '下': '下', '内': '內', '外': '外', '左': '左', '右': '右', '前': '前',
    '后': '後', '里': '裡', '山': '山', '水': '水', '火': '火', '土': '土',
    '金': '金', '木': '木', '色': '色', '音': '音', '语': '語', '文': '文',
    '字': '字', '词': '詞', '句': '句', '章': '章', '节': '節', '段': '段',
    '落': '落', '书': '書', '画': '畫', '写': '寫', '读': '讀', '听': '聽',
    '看': '看', '想': '想', '思': '思', '考': '考', '学': '學', '教': '教',
    '做': '做', '作': '作', '业': '業', '工': '工', '程': '程', '技': '技',
    '术': '術', '科': '科', '学': '學', '研': '研', '究': '究', '开': '開',
    '放': '放', '关': '關', '闭': '閉', '打': '打', '击': '擊', '破': '破',
    '坏': '壞', '修': '修', '建': '建', '造': '造', '房': '房', '屋': '屋',
    '门': '門', '窗': '窗', '桌': '桌', '椅': '椅', '床': '床', '车': '車',
    '船': '船', '飞': '飛', '机': '機', '电': '電', '话': '話', '光': '光',
    '影': '影', '音': '音', '乐': '樂', '舞': '舞', '蹈': '蹈', '唱': '唱',
    '歌': '歌', '戏': '戲', '剧': '劇', '演': '演', '员': '員', '角': '角',
    '色': '色', '爱': '愛', '恨': '恨', '喜': '喜', '怒': '怒', '哀': '哀',
    '乐': '樂', '怕': '怕', '惊': '驚', '奇': '奇', '怪': '怪', '美': '美',
    '丑': '醜', '善': '善', '恶': '惡', '真': '真', '假': '假', '实': '實',
    '虚': '虛', '有': '有', '无': '無', '是': '是', '非': '非', '对': '對',
    '错': '錯', '好': '好', '坏': '壞', '强': '強', '弱': '弱', '快': '快',
    '慢': '慢', '高': '高', '低': '低', '深': '深', '浅': '淺', '宽': '寬',
    '窄': '窄', '厚': '厚', '薄': '薄', '重': '重', '轻': '輕', '软': '軟',
    '硬': '硬', '冷': '冷', '热': '熱', '干': '乾', '湿': '濕', '油': '油',
    '腻': '膩', '甜': '甜', '苦': '苦', '酸': '酸', '咸': '鹹', '淡': '淡',
    '香': '香', '臭': '臭', '新': '新', '旧': '舊', '破': '破', '烂': '爛',
    '脏': '髒', '净': '淨', '白': '白', '黑': '黑', '红': '紅', '绿': '綠'
  };
  
  return text.split('').map(char => map[char] || char).join('');
}

// 從 Dictionary API 數據中提取詞性
function extractPartOfSpeech(data) {
  if (!data || !data.meanings || data.meanings.length === 0) {
    return '';
  }
  
  // 提取所有詞性並用 / 分隔
  const parts = data.meanings.map(m => m.partOfSpeech).filter(p => p);
  return parts.join(' / ') || '';
}

// 從 Dictionary API 數據中提取簡單的例句
function extractSimpleExample(data) {
  if (!data || !data.meanings) {
    return '';
  }
  
  let examples = [];
  
  // 方法 1: 從 definition.example 中提取
  for (let meaning of data.meanings) {
    if (meaning.definitions && meaning.definitions.length > 0) {
      for (let definition of meaning.definitions) {
        if (definition.example) {
          const example = definition.example.replace(/"/g, '').trim();
          if (example && example.length > 10) {  // 只取有意義的句子
            examples.push(example);
          }
        }
      }
    }
  }
  
  // 方法 2: 從 examples 陣列中提取
  if (examples.length === 0) {
    for (let meaning of data.meanings) {
      if (meaning.examples && Array.isArray(meaning.examples)) {
        for (let example of meaning.examples) {
          const cleanExample = example.replace(/"/g, '').trim();
          if (cleanExample && cleanExample.length > 10) {
            examples.push(cleanExample);
          }
        }
      }
    }
  }
  
  // 方法 3: 從 phonetics 中尋找例句（某些 API 版本可能包含）
  if (examples.length === 0 && data.phonetics) {
    for (let phonetic of data.phonetics) {
      if (phonetic.example) {
        const example = phonetic.example.replace(/"/g, '').trim();
        if (example && example.length > 10) {
          examples.push(example);
        }
      }
    }
  }
  
  // 返回最合適的例句（優先使用最短但完整的句子）
  if (examples.length > 0) {
    // 按長度排序，優先選擇 20-80 字符的句子
    examples.sort((a, b) => {
      const lenA = a.length;
      const lenB = b.length;
      const targetLen = 50;
      return Math.abs(lenA - targetLen) - Math.abs(lenB - targetLen);
    });
    return examples[0];
  }
  
  return '';
}

// 處理自動填入
async function handleAutoFill(e) {
  e.preventDefault();

  const english = document.getElementById('english').value.trim();

  if (!english) {
    showMessage('請先輸入英文單字', 'error');
    return;
  }

  // 顯示加載指示器
  const loadingIndicator = document.getElementById('loadingIndicator');
  loadingIndicator.style.display = 'inline';

  try {
    // 調用翻譯 API 獲取中文翻譯
    const translation = await translateToChineseTraditional(english);

    // 填入中文解釋
    if (translation) {
      document.getElementById('chinese').value = translation;
    } else {
      showMessage('⚠️ 無法自動翻譯，請手動輸入中文解釋', 'error');
    }

    // 自動分析字根
    const rootAnalysis = analyzeWordRoot(english);
    if (rootAnalysis.breakdown) {
      document.getElementById('wordRoot').value = rootAnalysis.breakdown;
    }

    showMessage('✓ 已自動填入！請檢查是否需要修改', 'success');

  } catch (error) {
    console.error('Auto fill error:', error);
    showMessage('⚠️ 自動填入過程中出現錯誤，請手動輸入', 'error');
  } finally {
    // 隱藏加載指示器
    loadingIndicator.style.display = 'none';
  }
}

// 處理表單提交
async function handleFormSubmit(e) {
  e.preventDefault();

  const english = document.getElementById('english').value.trim();
  const chinese = document.getElementById('chinese').value.trim();
  const wordRoot = document.getElementById('wordRoot').value.trim();

  // 驗證輸入
  if (!english || !chinese) {
    showMessage('請填寫英文單字和中文翻譯', 'error');
    return;
  }

  // 檢查 API 連接
  const isConnected = await checkAPIConnection();
  if (!isConnected) {
    showMessage('⚠️ 無法連接到 Google Spreadsheet API，無法添加單字', 'error');
    return;
  }

  // 顯示加載狀態
  const submitBtn = document.querySelector('#vocabularyForm button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = '添加中...';
  submitBtn.disabled = true;

  try {
    // 添加新單字到 Google Spreadsheet
    const newWord = {
      english: english,
      chinese: chinese,
      wordRoot: wordRoot
    };

    await addVocabulary(newWord);

    // 清空表單
    document.getElementById('vocabularyForm').reset();
    document.getElementById('wordRoot').value = '';

    // 顯示成功訊息
    showMessage('✓ 單字添加成功！', 'success');

    // 刷新列表
    await displayVocabularyList();

  } catch (error) {
    console.error('添加單字失敗:', error);
    showMessage('⚠️ 添加單字失敗：' + error.message, 'error');
  } finally {
    // 恢復按鈕狀態
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
}

// 顯示訊息
function showMessage(message, type) {
  const messageEl = document.getElementById('message');
  messageEl.textContent = message;
  messageEl.className = `message ${type}`;
  
  // 3秒後自動隱藏
  setTimeout(() => {
    messageEl.className = 'message';
  }, 3000);
}

// 顯示單字列表
async function displayVocabularyList() {
  try {
    const vocabularyData = await loadVocabulary();
    const listContainer = document.getElementById('vocabularyListContainer');

    if (vocabularyData.length === 0) {
      listContainer.innerHTML = '<div class="empty-message">尚未添加任何單字</div>';
      return;
    }

    let html = '';
    vocabularyData.forEach(word => {
      const rootDisplay = word.wordRoot ? `<div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd;"><strong>字根分析：</strong> ${word.wordRoot}</div>` : '';

      html += `
        <div class="vocabulary-item">
          <div class="english">${word.english}</div>
          <div class="chinese">${word.chinese}</div>
          ${rootDisplay}
          <div class="vocab-actions">
            <button class="delete-btn" onclick="deleteWord(${word.id})">🗑️ 刪除</button>
          </div>
        </div>
      `;
    });

    listContainer.innerHTML = html;

    // 更新單字計數
    document.getElementById('wordCount').textContent = vocabularyData.length;

  } catch (error) {
    console.error('載入單字列表失敗:', error);
    document.getElementById('vocabularyListContainer').innerHTML =
      '<div class="empty-message">載入失敗，請檢查網路連接</div>';
  }
}

// 刪除單字
async function deleteWord(id) {
  if (confirm('確定要刪除此單字嗎？')) {
    try {
      await deleteVocabulary(id);
      showMessage('✓ 單字已刪除', 'success');
      await displayVocabularyList();
    } catch (error) {
      console.error('刪除單字失敗:', error);
      showMessage('⚠️ 刪除失敗：' + error.message, 'error');
    }
  }
}
