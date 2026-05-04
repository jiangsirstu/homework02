// 英文單字字根分析資料庫
const wordRoots = {
  // 前綴 (Prefixes)
  'un': { type: '前綴', meaning: '不、非', examples: ['unhappy', 'unusual'] },
  're': { type: '前綴', meaning: '再、重新', examples: ['restart', 'rebuild'] },
  'pre': { type: '前綴', meaning: '前、事先', examples: ['preview', 'prepare'] },
  'dis': { type: '前綴', meaning: '不、否定', examples: ['disappear', 'dislike'] },
  'in': { type: '前綴', meaning: '不、內', examples: ['impossible', 'inside'] },
  'im': { type: '前綴', meaning: '不', examples: ['impolite', 'important'] },
  'mis': { type: '前綴', meaning: '誤、惡', examples: ['mistake', 'misunderstand'] },
  'over': { type: '前綴', meaning: '過度', examples: ['overeat', 'overtime'] },
  'sub': { type: '前綴', meaning: '下、次', examples: ['subway', 'subject'] },
  'super': { type: '前綴', meaning: '超、上', examples: ['supermarket', 'superhero'] },
  'inter': { type: '前綴', meaning: '在...之間', examples: ['international', 'internet'] },
  'multi': { type: '前綴', meaning: '多', examples: ['multimedia', 'multicultural'] },
  'mono': { type: '前綴', meaning: '單、一', examples: ['monologue', 'monopoly'] },
  'bi': { type: '前綴', meaning: '雙、二', examples: ['bicycle', 'bilingual'] },
  'tri': { type: '前綴', meaning: '三', examples: ['triangle', 'tricycle'] },
  'anti': { type: '前綴', meaning: '反、抗', examples: ['antibody', 'antisocial'] },
  'auto': { type: '前綴', meaning: '自動、自我', examples: ['automobile', 'automatic'] },
  'co': { type: '前綴', meaning: '共同', examples: ['cooperate', 'coauthor'] },
  'de': { type: '前綴', meaning: '下降、否定', examples: ['decrease', 'delete'] },
  'ex': { type: '前綴', meaning: '出、前任', examples: ['exit', 'exercise'] },
  'trans': { type: '前綴', meaning: '轉移、穿過', examples: ['transport', 'transform'] },
  'ad': { type: '前綴', meaning: '向、近', examples: ['advertise', 'adventure'] },
  
  // 後綴 (Suffixes)
  'tion': { type: '後綴', meaning: '（名詞）...的行為或狀態', examples: ['action', 'information'] },
  'ness': { type: '後綴', meaning: '（名詞）...的性質、狀態', examples: ['happiness', 'darkness'] },
  'able': { type: '後綴', meaning: '（形容詞）能...的、適合...的', examples: ['comfortable', 'reasonable'] },
  'ible': { type: '後綴', meaning: '（形容詞）能...的', examples: ['possible', 'horrible'] },
  'ful': { type: '後綴', meaning: '（形容詞）充滿...的', examples: ['beautiful', 'wonderful'] },
  'less': { type: '後綴', meaning: '（形容詞）沒有...的', examples: ['helpless', 'hopeless'] },
  'ly': { type: '後綴', meaning: '（副詞）以...方式', examples: ['quickly', 'happily'] },
  'er': { type: '後綴', meaning: '（名詞）做...的人', examples: ['teacher', 'singer'] },
  'or': { type: '後綴', meaning: '（名詞）做...的人', examples: ['actor', 'director'] },
  'ent': { type: '後綴', meaning: '（形容詞）...的', examples: ['different', 'intelligent'] },
  'ant': { type: '後綴', meaning: '（形容詞、名詞）...的', examples: ['important', 'assistant'] },
  'ity': { type: '後綴', meaning: '（名詞）...的性質', examples: ['personality', 'responsibility'] },
  'ment': { type: '後綴', meaning: '（名詞）...的結果或狀態', examples: ['government', 'development'] },
  'ing': { type: '後綴', meaning: '（動名詞、名詞）...的行為', examples: ['reading', 'running'] },
  'ed': { type: '後綴', meaning: '（形容詞、過去式）已...的', examples: ['tired', 'excited'] },
  'ize': { type: '後綴', meaning: '（動詞）使...成為', examples: ['realize', 'organize'] },
  'ise': { type: '後綴', meaning: '（動詞）使...成為', examples: ['realise', 'organise'] },
  'ous': { type: '後綴', meaning: '（形容詞）...的、充滿...的', examples: ['dangerous', 'famous'] },
  'ious': { type: '後綴', meaning: '（形容詞）...的', examples: ['serious', 'curious'] },
  'ic': { type: '後綴', meaning: '（形容詞）與...有關的', examples: ['dramatic', 'scientific'] },
  'ical': { type: '後綴', meaning: '（形容詞）與...有關的', examples: ['historical', 'logical'] },
  
  // 語根 (Roots)
  'dict': { type: '語根', meaning: '說', examples: ['dictate', 'dictionary'] },
  'ject': { type: '語根', meaning: '投、扔', examples: ['project', 'reject'] },
  'vac': { type: '語根', meaning: '空', examples: ['vacuum', 'vacant'] },
  'vers': { type: '語根', meaning: '轉', examples: ['universe', 'convert'] },
  'vers': { type: '語根', meaning: '轉', examples: ['reverse', 'version'] },
  'vert': { type: '語根', meaning: '轉', examples: ['divert', 'invert'] },
  'struct': { type: '語根', meaning: '建造、構造', examples: ['construct', 'structure'] },
  'scribe': { type: '語根', meaning: '寫', examples: ['subscribe', 'describe'] },
  'cred': { type: '語根', meaning: '相信', examples: ['credit', 'incredible'] },
  'vis': { type: '語根', meaning: '看', examples: ['visit', 'visual'] },
  'port': { type: '語根', meaning: '帶、運', examples: ['import', 'transport'] },
  'form': { type: '語根', meaning: '形狀、形式', examples: ['inform', 'transform'] },
  'duct': { type: '語根', meaning: '帶領', examples: ['conduct', 'aqueduct'] },
  'tract': { type: '語根', meaning: '拉、吸引', examples: ['attract', 'contract'] },
  'graph': { type: '語根', meaning: '寫、畫', examples: ['photograph', 'signature'] },
  'meter': { type: '語根', meaning: '測量', examples: ['kilometer', 'thermometer'] },
  'ped': { type: '語根', meaning: '腳', examples: ['pedestrian', 'pedal'] },
  'phone': { type: '語根', meaning: '聲音', examples: ['telephone', 'microphone'] },
  'photo': { type: '語根', meaning: '光', examples: ['photograph', 'photosynthesis'] },
  'morph': { type: '語根', meaning: '形態', examples: ['butterfly', 'metamorphosis'] },
  'path': { type: '語根', meaning: '感受、病', examples: ['sympathy', 'patient'] },
  'bio': { type: '語根', meaning: '生命', examples: ['biology', 'biography'] },
  'geo': { type: '語根', meaning: '地球', examples: ['geography', 'geology'] },
  'aqua': { type: '語根', meaning: '水', examples: ['aquarium', 'aquatic'] },
  'aud': { type: '語根', meaning: '聽', examples: ['audience', 'audit'] },
  'mort': { type: '語根', meaning: '死', examples: ['mortal', 'mortgage'] },
  'viv': { type: '語根', meaning: '活', examples: ['survive', 'vivid'] },
  'terr': { type: '語根', meaning: '地', examples: ['territory', 'terrestrial'] },
  'astr': { type: '語根', meaning: '星', examples: ['astronaut', 'astronomy'] },
  'chron': { type: '語根', meaning: '時間', examples: ['chronicle', 'synchronize'] },
  'hydro': { type: '語根', meaning: '水', examples: ['hydrogen', 'hydration'] },
  'grad': { type: '語根', meaning: '級、等級', examples: ['gradient', 'graduation'] },
  'gen': { type: '語根', meaning: '產生、出生', examples: ['generate', 'generous'] },
};

// 分析單字的字根
function analyzeWordRoot(word) {
  const lowerWord = word.toLowerCase();
  const analysis = {
    word: word,
    roots: [],
    breakdown: ''
  };
  
  // 分析前綴
  for (let prefix in wordRoots) {
    if (lowerWord.startsWith(prefix) && wordRoots[prefix].type === '前綴') {
      analysis.roots.push({
        part: prefix,
        type: '前綴',
        meaning: wordRoots[prefix].meaning
      });
      break; // 只取第一個前綴
    }
  }
  
  // 分析後綴
  for (let suffix in wordRoots) {
    if (lowerWord.endsWith(suffix) && wordRoots[suffix].type === '後綴') {
      analysis.roots.push({
        part: suffix,
        type: '後綴',
        meaning: wordRoots[suffix].meaning
      });
      break; // 只取第一個後綴
    }
  }
  
  // 分析語根
  for (let root in wordRoots) {
    if (lowerWord.includes(root) && wordRoots[root].type === '語根') {
      analysis.roots.push({
        part: root,
        type: '語根',
        meaning: wordRoots[root].meaning
      });
    }
  }
  
  // 生成分解文本
  if (analysis.roots.length > 0) {
    analysis.breakdown = analysis.roots
      .map(r => `${r.part}(${r.type}：${r.meaning})`)
      .join(' + ');
  }
  
  return analysis;
}
