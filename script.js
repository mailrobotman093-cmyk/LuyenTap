(() => {
  const TENSE_DATA_URL = "https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/TA@b7fde26e54d7b6993dd95c0bdccf290737d4ff59/questions_data.json";
  const PREP_DATA_URL = "https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/TA@352ff0b6371f50c5aca274882e48d160fd869f9c/prepositions_50.json";

  const MODE_CONFIG = {
    tense: {
      id: "tense",
      title: "📘 Luyện tập 12 Thì Tiếng Anh",
      subtitle: "Kho 1200 câu (đủ 12 thì)",
      dataUrl: TENSE_DATA_URL,
      inputPlaceholder: "Nhập dạng đúng của động từ...",
      breakdownLabel: "📈 Thành thạo từng thì",
      questionCountOptions: [10, 20, 30, 40, 50, 100, 200, 300, 400, 500],
      defaultCount: 50
    },
    prepositions: {
      id: "prepositions",
      title: "📍 Luyện tập Giới từ đơn (Prepositions)",
      subtitle: "Bộ đề 50 câu luyện giới từ đơn tiếng Anh",
      dataUrl: PREP_DATA_URL,
      inputPlaceholder: "",
      breakdownLabel: "📈 Thành thạo theo nhóm giới từ",
      questionCountOptions: [10, 20, 30, 40, 50],
      defaultCount: 50
    }
  };

  const MCQ_MODE_CONFIG = {
    digital: {
      id: "digital",
      title: "💻 Công nghệ số và ứng dụng",
      subtitle: "Ngẫu nhiên 50 câu từ file ngân hàng câu hỏi (.txt)"
    },
    elearning: {
      id: "elearning",
      title: "🌐 Tổng quan Internet và E-learning",
      subtitle: "Ngẫu nhiên 50 câu từ file ngân hàng câu hỏi (.txt)"
    }
  };

  let currentMode = null;
  let isMcqMode = false;
  let isChineseMode = false;
  let QUESTIONS = [];
  let SESSION_SIZE = 50;
  let ACTIVE_QUESTIONS = [];
  let started = false, submitted = false, isPaused = false;
  let startTimestamp = null, endTimestamp = null;
  let timerInterval = null, elapsedSeconds = 0;
  let useCountdown = false, countdownTotalSec = 0, remainingSec = 0;
  let dictionaryCache = {};
  let firstMissingId = null;

  const ALL_TENSES = [
    "Present Simple","Present Continuous","Present Perfect","Present Perfect Continuous",
    "Past Simple","Past Continuous","Past Perfect","Past Perfect Continuous",
    "Future Simple","Future Continuous","Future Perfect","Future Perfect Continuous"
  ];

  const headerTitle = document.getElementById('headerTitle');
  const headerSubtitle = document.getElementById('headerSubtitle');
  const btnBackMode = document.getElementById('btnBackMode');
  const modeSelectorScreen = document.getElementById('modeSelectorScreen');
  const btnChooseTense = document.getElementById('btnChooseTense');
  const btnChoosePrep = document.getElementById('btnChoosePrep');
  const btnChooseDigital = document.getElementById('btnChooseDigital');
  const btnChooseElearning = document.getElementById('btnChooseElearning');

  const mcqUploadScreen = document.getElementById('mcqUploadScreen');
  const mcqUploadTitle = document.getElementById('mcqUploadTitle');
  const mcqFileInput = document.getElementById('mcqFileInput');
  const mcqUploadStatus = document.getElementById('mcqUploadStatus');
  const englishOnlyStats = document.getElementById('englishOnlyStats');

  const container = document.getElementById('questionsContainer');
  const setupPanel = document.getElementById('setupPanel');
  const controlsBar = document.getElementById('controlsBar');
  const btnStart = document.getElementById('btnStart');
  const btnSubmit = document.getElementById('btnSubmit');
  const btnApplySetup = document.getElementById('btnApplySetup');
  const footer = document.getElementById('footer');
  const incompleteModal = document.getElementById('incompleteModal');
  const summarySection = document.getElementById('summarySection');
  const sessionInfo = document.getElementById('sessionInfo');
  const numQuestionsSel = document.getElementById('numQuestions');
  const useCountdownChk = document.getElementById('useCountdown');
  const countdownMinutesInp = document.getElementById('countdownMinutes');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const scrollBottomBtn = document.getElementById('scrollBottomBtn');
  const vocabPopup = document.getElementById('vocabPopup');
  const breakdownTitle = document.getElementById('breakdownTitle');

  const hourglassBubble = document.getElementById('hourglassBubble');
  const timerText = document.getElementById('timerText');
  const progressBubble = document.getElementById('progressBubble');
  const calendarPopup = document.getElementById('calendarPopup');
  const calendarGrid = document.getElementById('calendarGrid');
  const calSummaryText = document.getElementById('calSummaryText');

  function populateCountOptions(cfg) {
    const maxAvailable = QUESTIONS.length || cfg.defaultCount;
    const validOpts = cfg.questionCountOptions.filter(n => n <= maxAvailable);
    const finalOpts = validOpts.length ? validOpts : [maxAvailable];
    numQuestionsSel.innerHTML = finalOpts.map(n => {
      const sel = n === Math.min(cfg.defaultCount, maxAvailable) ? ' selected' : '';
      return `<option value="${n}"${sel}>${n} câu</option>`;
    }).join('');
  }

  function getItemTopic(q) {
    return q.category || q.tense || "General";
  }

  function parseQuestionsPayload(rawText) {
    let cleaned = rawText.trim();
    cleaned = cleaned.replace(/^(?:const|let|var)\s+QUESTIONS\s*=\s*/i, '');
    cleaned = cleaned.replace(/;\s*$/, '').trim();
    cleaned = cleaned.replace(/,\s*([\]}])/g, '$1');

    try {
      return JSON.parse(cleaned);
    } catch (jsonErr) {
      const parsed = (new Function('return (' + cleaned + ');'))();
      if (!Array.isArray(parsed)) throw new Error('Dữ liệu không phải là một mảng hợp lệ.');
      return parsed;
    }
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function parseMcqTxt(rawText) {
    const normalized = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    const blocks = normalized.split(/(?=^Câu\s+\d+\s*[:.])/gm);
    const parsed = [];

    blocks.forEach(block => {
      const trimmed = block.trim();
      if (!trimmed) return;
      const lines = trimmed.split('\n').map(l => l.trim()).filter(Boolean);
      if (lines.length < 3) return;

      const headerMatch = lines[0].match(/^Câu\s+(\d+)\s*[:.]\s*(.+)$/i);
      if (!headerMatch) return;

      const origId = parseInt(headerMatch[1], 10);
      let questionText = headerMatch[2].trim();
      const options = {};
      let answerLetter = '';
      let readingQuestion = true;

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        const ansMatch = line.match(/^Đáp\s*án\s*[:.]\s*([a-d])/i);
        if (ansMatch) {
          answerLetter = ansMatch[1].toLowerCase();
          readingQuestion = false;
          continue;
        }
        const optMatch = line.match(/^([a-d])[.)]\s*(.+)$/i);
        if (optMatch) {
          options[optMatch[1].toLowerCase()] = optMatch[2].trim();
          readingQuestion = false;
          continue;
        }
        if (readingQuestion) {
          questionText += ' ' + line;
        }
      }

      const optKeys = ['a', 'b', 'c', 'd'].filter(k => options[k] !== undefined);
      if (optKeys.length >= 2 && answerLetter && options[answerLetter] !== undefined) {
        parsed.push({
          id: origId,
          question: questionText,
          options: optKeys.map(k => ({ origKey: k, text: options[k] })),
          correctOrigKey: answerLetter
        });
      }
    });

    return parsed;
  }

  function selectMcqMode(modeKey) {
    const cfg = MCQ_MODE_CONFIG[modeKey];
    if (!cfg) return;

    currentMode = modeKey;
    isMcqMode = true;
    QUESTIONS = [];
    ACTIVE_QUESTIONS = [];
    started = false;
    submitted = false;
    isPaused = false;
    clearInterval(timerInterval);

    headerTitle.textContent = cfg.title;
    headerSubtitle.textContent = cfg.subtitle;
    btnBackMode.style.display = 'inline-flex';
    modeSelectorScreen.style.display = 'none';
    setupPanel.style.display = 'none';
    sessionInfo.style.display = 'none';
    controlsBar.style.display = 'none';
    container.style.display = 'none';
    footer.style.display = 'none';
    summarySection.classList.remove('show');
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');
    englishOnlyStats.style.display = 'none';
    updateScrollButtons();

    mcqUploadTitle.textContent = `Tải lên ngân hàng câu hỏi (.txt) – ${cfg.title}`;
    mcqFileInput.value = '';
    mcqUploadStatus.className = 'upload-status';
    mcqUploadStatus.textContent = 'Chưa có file nào được chọn.';
    mcqUploadScreen.style.display = 'block';
  }

  mcqFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const parsed = parseMcqTxt(text);
      if (!parsed.length) {
        mcqUploadStatus.className = 'upload-status err';
        mcqUploadStatus.textContent = 'Không tìm thấy câu hỏi hợp lệ. Vui lòng kiểm tra lại định dạng file .txt.';
        controlsBar.style.display = 'none';
        btnStart.disabled = true;
        return;
      }

      QUESTIONS = parsed;
      SESSION_SIZE = Math.min(50, QUESTIONS.length);
      const picked = shuffleArray(QUESTIONS).slice(0, SESSION_SIZE);
      const displayLabels = ['a', 'b', 'c', 'd'];

      ACTIVE_QUESTIONS = picked.map((q, idx) => {
        const shuffledOpts = shuffleArray(q.options).map((opt, oIdx) => ({
          label: displayLabels[oIdx] || String(oIdx + 1),
          text: opt.text,
          isCorrect: opt.origKey === q.correctOrigKey
        }));
        return {
          id: idx + 1,
          origId: q.id,
          displayNum: idx + 1,
          question: q.question,
          options: shuffledOpts
        };
      });

      mcqUploadStatus.className = 'upload-status ok';
      mcqUploadStatus.textContent = `Đã đọc ${QUESTIONS.length} câu hỏi. Sẵn sàng làm ngẫu nhiên ${SESSION_SIZE} câu (đã xáo trộn đáp án).`;

      useCountdown = false;
      countdownTotalSec = 0;
      remainingSec = 0;

      renderMcqQuestions();
      buildCalendarGrid();
      updateProgress();

      container.style.display = 'block';
      controlsBar.style.display = 'flex';
      btnStart.disabled = false;
      btnStart.style.display = 'inline-flex';
    };
    reader.readAsText(file, 'utf-8');
  });

  function renderMcqQuestions() {
    container.innerHTML = '';
    ACTIVE_QUESTIONS.forEach(q => {
      const card = document.createElement('div');
      card.className = 'question-card';
      card.id = `q-${q.id}`;
      const optsHtml = q.options.map((opt, i) => `
        <label class="mcq-option" id="opt-lbl-${q.id}-${i}">
          <input type="radio" name="mcq-${q.id}" value="${opt.label}" data-qid="${q.id}">
          <span><strong>${opt.label}.</strong> ${opt.text}</span>
        </label>
      `).join('');
      card.innerHTML = `
        <div class="q-num">Câu ${q.displayNum} <span style="color:var(--muted);font-weight:400">(gốc #${q.origId})</span></div>
        <div class="q-sentence">${q.question}</div>
        <div class="mcq-options">${optsHtml}</div>
        <div class="feedback" id="fb-${q.id}"></div>
      `;
      container.appendChild(card);
    });
    container.querySelectorAll('input[type="radio"]').forEach(r => {
      r.addEventListener('change', updateProgress);
    });
  }

  async function selectMode(modeKey) {
    const cfg = MODE_CONFIG[modeKey];
    if (!cfg) return;

    currentMode = modeKey;
    isMcqMode = false;
    mcqUploadScreen.style.display = 'none';
    englishOnlyStats.style.display = 'block';
    QUESTIONS = [];
    ACTIVE_QUESTIONS = [];
    started = false;
    submitted = false;
    isPaused = false;
    clearInterval(timerInterval);

    headerTitle.textContent = cfg.title;
    headerSubtitle.textContent = cfg.subtitle;
    breakdownTitle.textContent = cfg.breakdownLabel;
    btnBackMode.style.display = 'inline-flex';
    modeSelectorScreen.style.display = 'none';

    setupPanel.style.display = 'flex';
    sessionInfo.style.display = 'block';
    sessionInfo.textContent = 'Đang tải kho câu hỏi, vui lòng chờ...';
    controlsBar.style.display = 'flex';
    btnApplySetup.disabled = true;
    btnApplySetup.textContent = 'Đang tải dữ liệu...';
    btnStart.disabled = true;
    btnStart.style.display = 'inline-flex';
    container.style.display = 'block';
    container.innerHTML = '<p style="text-align:center;color:var(--muted);padding:2rem 1rem;">Hãy chọn số câu và nhấn <strong>Tạo đề</strong> để bắt đầu.</p>';
    footer.style.display = 'none';
    summarySection.classList.remove('show');
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');
    updateScrollButtons();

    try {
      const response = await fetch(cfg.dataUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rawText = await response.text();
      const data = parseQuestionsPayload(rawText);
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('Danh sách câu hỏi trống.');
      }
      QUESTIONS = data;
      populateCountOptions(cfg);
      btnApplySetup.disabled = false;
      btnApplySetup.textContent = 'Tạo đề';
      sessionInfo.textContent = `Chọn số câu và nhấn “Tạo đề”`;
    } catch (err) {
      console.error('Lỗi tải dữ liệu câu hỏi:', err);
      btnApplySetup.textContent = 'Lỗi tải dữ liệu';
      sessionInfo.textContent = 'Không thể tải hoặc parse file câu hỏi.';
    }
  }

  btnChooseTense.addEventListener('click', () => selectMode('tense'));
  btnChoosePrep.addEventListener('click', () => selectMode('prepositions'));
  btnChooseDigital.addEventListener('click', () => selectMcqMode('digital'));
  btnChooseElearning.addEventListener('click', () => selectMcqMode('elearning'));
  btnBackMode.addEventListener('click', () => {
    clearInterval(timerInterval);
    currentMode = null;
    isMcqMode = false;
    isChineseMode = false;
    started = false;
    submitted = false;
    isPaused = false;
    headerTitle.textContent = '📘 Hệ thống học tập tự rèn luyện';
    headerSubtitle.textContent = '';
    btnBackMode.style.display = 'none';
    setupPanel.style.display = 'none';
    mcqUploadScreen.style.display = 'none';
    hskLevelScreen.style.display = 'none';
    chineseVocabScreen.style.display = 'none';
    sessionInfo.style.display = 'none';
    controlsBar.style.display = 'none';
    container.style.display = 'none';
    footer.style.display = 'none';
    summarySection.classList.remove('show');
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');
    updateScrollButtons();
    modeSelectorScreen.style.display = 'block';
  });

  useCountdownChk.addEventListener('change', () => {
    countdownMinutesInp.disabled = !useCountdownChk.checked;
  });

  btnApplySetup.addEventListener('click', () => {
    if (!QUESTIONS.length) {
      alert('Dữ liệu câu hỏi chưa sẵn sàng!');
      return;
    }
    SESSION_SIZE = Math.min(parseInt(numQuestionsSel.value, 10) || 50, QUESTIONS.length);
    useCountdown = useCountdownChk.checked;
    countdownTotalSec = useCountdown ? Math.max(1, parseInt(countdownMinutesInp.value, 10) || 15) * 60 : 0;
    remainingSec = countdownTotalSec;

    selectRandomQuestions();
    renderQuestions();
    buildCalendarGrid();

    setupPanel.style.display = 'none';
    sessionInfo.style.display = 'none';
    sessionInfo.textContent = '';

    btnStart.disabled = false;
    btnStart.style.display = 'inline-flex';
    updateProgress();
  });

  function selectRandomQuestions() {
    if (currentMode === 'tense') {
      const byTense = {};
      ALL_TENSES.forEach(t => byTense[t] = []);
      QUESTIONS.forEach(q => { if (byTense[q.tense]) byTense[q.tense].push(q); });
      const selected = [];
      const usedIds = new Set();
      const perTense = Math.max(1, Math.floor(SESSION_SIZE / 12));
      ALL_TENSES.forEach(t => {
        const pool = byTense[t].filter(q => !usedIds.has(q.id));
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const take = Math.min(perTense, pool.length);
        for (let k = 0; k < take; k++) {
          selected.push(pool[k]);
          usedIds.add(pool[k].id);
        }
      });
      const remaining = QUESTIONS.filter(q => !usedIds.has(q.id));
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }
      while (selected.length < SESSION_SIZE && remaining.length) selected.push(remaining.pop());
      for (let i = selected.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [selected[i], selected[j]] = [selected[j], selected[i]];
      }
      ACTIVE_QUESTIONS = selected.slice(0, SESSION_SIZE);
    } else {
      const pool = [...QUESTIONS];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      ACTIVE_QUESTIONS = pool.slice(0, SESSION_SIZE);
    }
    ACTIVE_QUESTIONS.forEach((q, idx) => q.displayNum = idx + 1);
  }

  function renderQuestions() {
    const cfg = MODE_CONFIG[currentMode] || MODE_CONFIG.tense;
    container.innerHTML = '';
    ACTIVE_QUESTIONS.forEach(q => {
      const card = document.createElement('div');
      card.className = 'question-card';
      card.id = `q-${q.id}`;
      const wordsHtml = q.sentence.split(/(\s+)/).map(token => {
        if (/_{2,}/.test(token)) return '<span class="blank">______</span>';
        if (/^\s+$/.test(token)) return token;
        const clean = token.replace(/[.,!?;:'"()]/g, '');
        if (!clean) return token;
        return `<span class="word" data-word="${clean}">${token}</span>`;
      }).join('');
      const multiHint = q.blanks > 1 
        ? `<div class="hint">💡 Nhiều chỗ trống → nhập cách nhau bởi dấu phẩy (vd: had, finished)</div>` : '';
      card.innerHTML = `
        <div class="q-num">Câu ${q.displayNum} <span style="color:var(--muted);font-weight:400">(gốc #${q.id})</span></div>
        <div class="q-sentence">${wordsHtml}</div>
        <div class="vi-meaning" id="vi-${q.id}"></div>
        <div class="input-wrap">
          <input type="text" class="answer-input" id="input-${q.id}" 
                 placeholder="${cfg.inputPlaceholder}" autocomplete="off" spellcheck="false">
          ${multiHint}
        </div>
        <div class="feedback" id="fb-${q.id}"></div>
      `;
      container.appendChild(card);
    });
    document.querySelectorAll('.answer-input').forEach(inp => {
      inp.addEventListener('input', updateProgress);
    });
    container.querySelectorAll('.word').forEach(el => {
      el.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        showVocabPopup(el.dataset.word, e.pageX, e.pageY);
      });
    });
  }

  function buildCalendarGrid() {
    calendarGrid.innerHTML = '';
    ACTIVE_QUESTIONS.forEach(q => {
      const cell = document.createElement('div');
      cell.className = 'cal-cell';
      cell.id = `cal-cell-${q.id}`;
      cell.textContent = q.displayNum;
      cell.addEventListener('click', (e) => {
        e.stopPropagation();
        calendarPopup.classList.remove('show');
        const targetCard = document.getElementById(`q-${q.id}`);
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => {
            const inp = document.getElementById(`input-${q.id}`);
            if (inp && !submitted) inp.focus();
          }, 350);
        }
      });
      calendarGrid.appendChild(cell);
    });
  }

  progressBubble.addEventListener('click', (e) => {
    e.stopPropagation();
    calendarPopup.classList.toggle('show');
  });

  document.addEventListener('click', (e) => {
    if (!vocabPopup.contains(e.target)) vocabPopup.classList.remove('show');
    if (!calendarPopup.contains(e.target) && !progressBubble.contains(e.target)) {
      calendarPopup.classList.remove('show');
    }
  });

  const translationCache = {};

  async function translateToVi(text) {
    const cleanText = (text || '').trim();
    if (!cleanText) return '';
    if (translationCache[cleanText]) return translationCache[cleanText];

    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanText)}&langpair=en|vi`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('translate failed');
      const json = await res.json();
      const translated = json?.responseData?.translatedText || '';

      if (!translated || /MYMEMORY WARNING/i.test(translated)) {
        return '';
      }
      translationCache[cleanText] = translated;
      return translated;
    } catch (_) {
      return '';
    }
  }

  async function showVocabPopup(word, x, y) {
    const w = word.toLowerCase().replace(/[^a-z'-]/g, '');
    if (!w || w.length < 2) return;

    vocabPopup.innerHTML = '<div style="padding:0.5rem">Đang tra từ và dịch tiếng Việt...</div>';
    vocabPopup.classList.add('show');

    let left = x - 150;
    if (left < 10) left = 10;
    if (left + 300 > window.innerWidth - 10) left = window.innerWidth - 310;
    vocabPopup.style.left = left + 'px';
    vocabPopup.style.top = (y + 12) + 'px';

    try {
      let data = dictionaryCache[w];
      if (!data) {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(w)}`);
        if (!res.ok) throw new Error('not found');
        data = await res.json();
        dictionaryCache[w] = data;
      }

      const entry = Array.isArray(data) ? data[0] : data;
      const phonetic = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text) || '';
      const meanings = entry.meanings || [];

      let pos = '';
      let definition = '';
      let ex = '';
      let note = '';

      if (meanings.length) {
        pos = meanings[0].partOfSpeech || '';
        definition = (meanings[0].definitions && meanings[0].definitions[0]?.definition) || '';
        ex = (meanings[0].definitions && meanings[0].definitions[0]?.example) || '';
        if (!ex && meanings[0].synonyms && meanings[0].synonyms.length) {
          note = 'Đồng nghĩa: ' + meanings[0].synonyms.slice(0, 4).join(', ');
        }
      }

      const specialNotes = {
        prefer: "Thường đi với 'to' + V-inf hoặc V-ing (prefer doing / prefer to do).",
        look: "look for = tìm kiếm; look after = chăm sóc; look forward to + V-ing.",
        used: "be used to + N/V-ing (quen với); used to + V (đã từng).",
        stop: "stop + V-ing (dừng việc gì); stop + to V (dừng lại để làm gì).",
        remember: "remember + V-ing (nhớ đã làm); remember + to V (nhớ phải làm).",
        suggest: "suggest + V-ing / that + S + V.",
        enjoy: "enjoy + V-ing.",
        finish: "finish + V-ing.",
        mind: "mind + V-ing.",
        keep: "keep + V-ing.",
        avoid: "avoid + V-ing.",
        decide: "decide + to V.",
        hope: "hope + to V.",
        plan: "plan + to V.",
        want: "want + to V.",
        need: "need + to V / need + V-ing."
      };

      if (specialNotes[w]) {
        note = specialNotes[w] + (note ? ' | ' + note : '');
      }

      const [viDefinition, viExample] = await Promise.all([
        definition ? translateToVi(definition) : Promise.resolve(''),
        ex ? translateToVi(ex) : Promise.resolve('')
      ]);

      const exampleHtml = ex
        ? `<div class="vp-note">Ví dụ: ${ex}${viExample ? `<br><strong>Dịch:</strong> ${viExample}` : ''}</div>`
        : '';

      vocabPopup.innerHTML = `
        <div class="vp-word">${entry.word || w}</div>
        <div class="vp-phonetic">${phonetic}</div>
        ${pos ? `<span class="vp-pos">${pos}</span>` : ''}
        ${viDefinition ? `<div class="vp-vi">🇻🇳 ${viDefinition}</div>` : ''}
        <div class="vp-meaning" style="color:#475569;font-size:0.84rem;">🇬🇧 ${definition || 'Không tìm thấy định nghĩa.'}</div>
        ${exampleHtml}
        ${note ? `<div class="vp-note">${note}</div>` : ''}
        <div style="margin-top:0.4rem;font-size:0.75rem;color:#94a3b8">Dictionary API + MyMemory • Click ngoài để đóng</div>
      `;
    } catch (err) {
      const directVi = await translateToVi(w);
      vocabPopup.innerHTML = `
        <div class="vp-word">${w}</div>
        ${directVi ? `<div class="vp-vi">🇻🇳 ${directVi}</div>` : '<div class="vp-meaning">Không tìm thấy hoặc lỗi mạng.</div>'}
        <div style="margin-top:0.4rem;font-size:0.75rem;color:#94a3b8">Click ngoài để đóng</div>
      `;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(Math.abs(sec)));
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    return `${m}:${ss}`;
  }

  function formatFullDuration(sec) {
    const s = Math.max(0, Math.floor(Math.abs(sec)));
    const mins = (s / 60).toFixed(2);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    const clock = h > 0 ? `${h.toString().padStart(2, '0')}:${m}:${ss}` : `${m}:${ss}`;
    return `${mins} phút (${clock})`;
  }

  hourglassBubble.addEventListener('click', () => {
    if (!started || submitted) return;
    isPaused = !isPaused;
    hourglassBubble.classList.toggle('paused', isPaused);
  });

  function startTimer() {
    startTimestamp = new Date();
    elapsedSeconds = 0;
    isPaused = false;
    remainingSec = countdownTotalSec;

    btnStart.style.display = 'none';
    controlsBar.style.display = 'none';
    if (isMcqMode) {
      mcqUploadScreen.style.display = 'none';
    }

    hourglassBubble.classList.add('show');
    hourglassBubble.classList.remove('paused', 'warning');
    progressBubble.classList.add('show');
    footer.style.display = 'flex';

    timerText.textContent = useCountdown ? formatMMSS(remainingSec) : '00:00';

    timerInterval = setInterval(() => {
      if (isPaused) return;

      elapsedSeconds++;
      if (useCountdown) {
        remainingSec = Math.max(0, countdownTotalSec - elapsedSeconds);
        timerText.textContent = formatMMSS(remainingSec);
        if (remainingSec <= 60 || remainingSec / countdownTotalSec <= 0.1) {
          hourglassBubble.classList.add('warning');
        } else {
          hourglassBubble.classList.remove('warning');
        }
        if (remainingSec <= 0) {
          clearInterval(timerInterval);
          alert('⏰ Hết thời gian! Bài sẽ được nộp tự động.');
          doSubmit(true);
        }
      } else {
        timerText.textContent = formatMMSS(elapsedSeconds);
        hourglassBubble.classList.remove('warning');
      }
    }, 1000);
  }

  function updateProgress() {
    let filled = 0;
    ACTIVE_QUESTIONS.forEach(q => {
      let hasVal = false;
      if (isMcqMode) {
        hasVal = !!document.querySelector(`input[name="mcq-${q.id}"]:checked`);
      } else {
        const inp = document.getElementById(`input-${q.id}`);
        hasVal = !!(inp && inp.value.trim());
      }
      const calCell = document.getElementById(`cal-cell-${q.id}`);
      if (hasVal) filled++;
      if (calCell) {
        calCell.classList.toggle('done', hasVal);
      }
    });
    const label = `${filled}/${SESSION_SIZE}`;
    progressBubble.textContent = label;
    calSummaryText.textContent = label;
  }

  function normalize(str) {
    return str.toLowerCase().replace(/['’]/g, "'").replace(/\s+/g, ' ').trim();
  }
  function expandContractions(s) {
    const map = {
      "don't":"do not","doesn't":"does not","won't":"will not","can't":"cannot",
      "isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not",
      "hasn't":"has not","haven't":"have not","hadn't":"had not","didn't":"did not",
      "couldn't":"could not","wouldn't":"would not","shouldn't":"should not"
    };
    let out = s;
    Object.keys(map).forEach(k => { out = out.replace(new RegExp('\b'+k+'\b','gi'), map[k]); });
    return out;
  }
  function getAcceptableAnswers(raw) {
    const alts = raw.split('/').map(a => a.trim());
    const results = new Set();
    alts.forEach(alt => {
      if (alt.includes('...')) {
        const parts = alt.split('...').map(p => p.trim()).filter(Boolean);
        if (parts.length === 2) {
          results.add(normalize(parts[0]+' '+parts[1]));
          results.add(normalize(parts[0]+', '+parts[1]));
        }
      } else results.add(normalize(alt));
    });
    const expanded = new Set();
    results.forEach(r => {
      expanded.add(r);
      expanded.add(expandContractions(r));
      expanded.add(r.replace(/do not/g,"don't").replace(/does not/g,"doesn't")
        .replace(/will not/g,"won't").replace(/is not/g,"isn't")
        .replace(/are not/g,"aren't").replace(/was not/g,"wasn't")
        .replace(/were not/g,"weren't").replace(/has not/g,"hasn't")
        .replace(/have not/g,"haven't").replace(/had not/g,"hadn't")
        .replace(/did not/g,"didn't").replace(/cannot/g,"can't").replace(/can not/g,"can't"));
    });
    return [...expanded];
  }
  function levenshtein(a, b) {
    const m=a.length, n=b.length;
    const dp = Array.from({length:m+1},()=>new Array(n+1).fill(0));
    for(let i=0;i<=m;i++) dp[i][0]=i;
    for(let j=0;j<=n;j++) dp[0][j]=j;
    for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)
      dp[i][j] = a[i-1]===b[j-1] ? dp[i-1][j-1] : 1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
    return dp[m][n];
  }
  function checkAnswer(userVal, correctRaw) {
    const user = normalize(userVal);
    if (!user) return {correct:false, isTypo:false, closest:null};
    const userExp = normalize(expandContractions(user));
    const userNoComma = normalize(userExp.replace(/,/g,' '));
    const acceptables = getAcceptableAnswers(correctRaw);
    for (const a of acceptables) {
      if (a===user || a===userExp || a===userNoComma || normalize(a.replace(/,/g,' '))===userNoComma)
        return {correct:true, isTypo:false, closest:a};
    }
    let bestDist=Infinity, bestAns=null;
    for (const a of acceptables) {
      const d = levenshtein(userNoComma, normalize(a.replace(/,/g,' ')));
      if (d < bestDist) { bestDist=d; bestAns=a; }
    }
    if (bestDist <= 2 && bestAns && Math.abs(userNoComma.length - bestAns.length) <= 3)
      return {correct:false, isTypo:true, closest:bestAns, distance:bestDist};
    return {correct:false, isTypo:false, closest:bestAns};
  }
  function detectUserTense(userInput) {
    const a = normalize(expandContractions(userInput));
    if (/will have been/.test(a)) return "Future Perfect Continuous";
    if (/will have \w+/.test(a) && !/been/.test(a)) return "Future Perfect";
    if (/will be \w+ing/.test(a)) return "Future Continuous";
    if (/^will |^will not /.test(a)) return "Future Simple";
    if (/had been/.test(a)) return "Past Perfect Continuous";
    if (/ had \w+/.test(a) && !/been/.test(a)) return "Past Perfect";
    if (/(have|has) been/.test(a)) return "Present Perfect Continuous";
    if (/(have|has) \w+/.test(a) && !/been/.test(a)) return "Present Perfect";
    if (/(was|were) \w+ing/.test(a)) return "Past Continuous";
    if (/(am|is|are) \w+ing/.test(a)) return "Present Continuous";
    if (/did not|didn't|ed$|went|saw|took|made|came|left|bought|sold|built|flew|spoke|wrote|read|felt|sent|chose|lost|drove|caught|broke|won|met|drew|drank|ran|found|put|told|kept|began|became|heard|forgot|hurt|sang|swam|stood|spent|wore|grew|knew|gave|brought/.test(a))
      return "Past Simple";
    return "Present Simple";
  }
  const TENSE_TIME = {
    "Present Simple":"present","Present Continuous":"present","Present Perfect":"present","Present Perfect Continuous":"present",
    "Past Simple":"past","Past Continuous":"past","Past Perfect":"past","Past Perfect Continuous":"past",
    "Future Simple":"future","Future Continuous":"future","Future Perfect":"future","Future Perfect Continuous":"future"
  };
  function evaluateSeverity(userInput, correctTopic, correctAnswer, isTypo) {
    if (!userInput || !userInput.trim())
      return {level:"very", label:"Rất nghiêm trọng", reason:"Bỏ trống đáp án."};
    if (isTypo)
      return {level:"mild", label:"Nhẹ (lỗi chính tả)", reason:`Gần đúng. Có lẽ bạn muốn viết “${correctAnswer}”.`};

    if (currentMode === 'prepositions') {
      return {
        level:"moderate",
        label:"Trung bình",
        reason:`Chưa đúng giới từ trong ngữ cảnh này. Nhóm: ${correctTopic} — Đáp án chuẩn: “${correctAnswer}”.`
      };
    }

    const userTense = detectUserTense(userInput);
    if (userTense === correctTopic)
      return {level:"mild", label:"Nhẹ", reason:`Cùng thì ${correctTopic} nhưng hình thức chưa chính xác.`};
    if ((correctTopic==="Future Continuous" && userTense==="Present Continuous") ||
        (correctTopic==="Present Continuous" && userTense==="Future Continuous") ||
        (correctTopic==="Future Simple" && userTense==="Present Continuous"))
      return {level:"moderate", label:"Trung bình",
        reason:`Present Continuous và Future Continuous/Simple đều có thể diễn đạt tương lai. Trong ngữ cảnh này đáp án chuẩn là ${correctTopic}.`};
    const ct = TENSE_TIME[correctTopic], ut = TENSE_TIME[userTense];
    if (ct === ut)
      return {level:"moderate", label:"Trung bình", reason:`Cùng khung thời gian (${ct}) nhưng sai loại thì: cần ${correctTopic}, bạn dùng ${userTense}.`};
    if ((ct==="present"&&ut==="past")||(ct==="past"&&ut==="present"))
      return {level:"serious", label:"Nghiêm trọng", reason:`Sai khung thời gian Present ↔ Past. Cần ${correctTopic}.`};
    return {level:"serious", label:"Nghiêm trọng", reason:`Cần ${correctTopic}, bạn dùng ${userTense}.`};
  }

  function getMissing() {
    return ACTIVE_QUESTIONS.filter(q => {
      if (isMcqMode) {
        return !document.querySelector(`input[name="mcq-${q.id}"]:checked`);
      }
      const inp = document.getElementById(`input-${q.id}`);
      return !inp || !inp.value.trim();
    });
  }

  function doSubmit(skipCheck=false) {
    if (!started) { alert('Vui lòng nhấn Bắt đầu làm bài trước!'); return; }
    if (submitted) return;
    const missing = getMissing();
    if (missing.length && !skipCheck) {
      document.getElementById('missingCount').textContent = missing.length;
      document.getElementById('missingList').innerHTML = missing.slice(0,15)
        .map(q => `<li>Câu ${q.displayNum} (gốc #${isMcqMode ? q.origId : q.id})</li>`).join('') +
        (missing.length>15 ? `<li>... và ${missing.length-15} câu khác</li>` : '');
      incompleteModal.classList.add('show');
      firstMissingId = missing[0]?.id;
      return;
    }
    submitted = true;
    isPaused = false;
    endTimestamp = new Date();
    clearInterval(timerInterval);

    hourglassBubble.classList.remove('show', 'paused');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');

    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Đã nộp bài';

    let correctCount = 0, doneCount = 0;

    if (isMcqMode) {
      ACTIVE_QUESTIONS.forEach(q => {
        const card = document.getElementById(`q-${q.id}`);
        const fb = document.getElementById(`fb-${q.id}`);
        const selectedInput = document.querySelector(`input[name="mcq-${q.id}"]:checked`);
        const chosenLabel = selectedInput ? selectedInput.value : '';
        const correctOpt = q.options.find(o => o.isCorrect);

        card.querySelectorAll('input[type="radio"]').forEach(r => r.disabled = true);
        q.options.forEach((opt, i) => {
          const lbl = document.getElementById(`opt-lbl-${q.id}-${i}`);
          if (!lbl) return;
          if (opt.isCorrect) lbl.classList.add('correct-choice');
          else if (opt.label === chosenLabel) lbl.classList.add('wrong-choice');
        });

        if (chosenLabel) doneCount++;
        if (chosenLabel && correctOpt && chosenLabel === correctOpt.label) {
          correctCount++;
          card.classList.add('correct');
          fb.className = 'feedback show correct-fb';
          fb.innerHTML = `✓ Chính xác! Đáp án: <strong>${correctOpt.label}. ${correctOpt.text}</strong>`;
        } else {
          card.classList.add('incorrect');
          fb.className = 'feedback show incorrect-fb';
          fb.innerHTML = `${chosenLabel ? '✗ Sai.' : 'Chưa làm.'} Đáp án đúng: <span class="correct-ans">${correctOpt ? correctOpt.label + '. ' + correctOpt.text : ''}</span>`;
        }
      });
    } else {
      const topicLabel = currentMode === 'prepositions' ? 'Nhóm' : 'Thì';
      const topicStats={}, severityCount={mild:0,moderate:0,serious:0,very:0};
      ACTIVE_QUESTIONS.forEach(q => {
        const topic = getItemTopic(q);
        const inp = document.getElementById(`input-${q.id}`);
        const fb = document.getElementById(`fb-${q.id}`);
        const card = document.getElementById(`q-${q.id}`);
        const viEl = document.getElementById(`vi-${q.id}`);
        const userVal = inp?.value.trim() || '';
        const isDone = !!userVal;
        if (isDone) doneCount++;
        if (!topicStats[topic]) topicStats[topic]={correct:0,total:0};
        if (isDone) topicStats[topic].total++;
        if (viEl) {
          viEl.textContent = '🇻🇳 ' + (q.vi || 'Chưa có bản dịch.');
          viEl.classList.add('show');
        }
        if (!isDone) {
          card.classList.add('incorrect');
          if (inp) inp.classList.add('incorrect');
          const sev = evaluateSeverity('', topic, q.answer, false);
          severityCount.very++;
          fb.className = 'feedback show incorrect-fb';
          fb.innerHTML = `<span class="severity-badge sev-very">${sev.label}</span>
            Chưa làm. Đáp án: <span class="correct-ans">${q.answer}</span><br>
            <strong>${topicLabel}:</strong> ${topic}<br><em>${q.explanation||''}</em>
            ${q.signals?.length?`<br>Dấu hiệu: <strong>${q.signals.join(', ')}</strong>`:''}<br>
            <small>${sev.reason}</small>`;
          return;
        }
        const result = checkAnswer(userVal, q.answer);
        if (result.correct) {
          correctCount++;
          topicStats[topic].correct++;
          card.classList.add('correct');
          inp.classList.add('correct');
          fb.className = 'feedback show correct-fb';
          fb.innerHTML = `✓ Đúng! <strong>${topicLabel}:</strong> ${topic}
            ${q.signals?.length?`<br>Dấu hiệu: ${q.signals.join(', ')}`:''}`;
        } else {
          card.classList.add('incorrect');
          inp.classList.add('incorrect');
          const sev = evaluateSeverity(userVal, topic, q.answer, result.isTypo);
          severityCount[sev.level]++;
          const badge = `sev-${sev.level==='very'?'very':sev.level}`;
          const typoNote = result.isTypo ? `<br><em style="color:#92400e">Gợi ý: “${result.closest}”</em>` : '';
          const extraCompare = currentMode === 'prepositions' ? '' : ` | <strong>Gần với:</strong> ${detectUserTense(userVal)}`;
          fb.className = 'feedback show incorrect-fb';
          fb.innerHTML = `<span class="severity-badge ${badge}">${sev.label}</span>
            ✗ Sai. Đáp án đúng: <span class="correct-ans">${q.answer}</span>${typoNote}<br>
            <strong>${topicLabel} chuẩn:</strong> ${topic}${extraCompare}<br>
            <em>${q.explanation||''}</em>
            ${q.signals?.length?`<br>Dấu hiệu: <strong>${q.signals.join(', ')}</strong>`:''}<br>
            <small>→ ${sev.reason}</small>`;
        }
      });

      const sevLabels = {mild:{t:'Nhẹ',c:'#ca8a04'},moderate:{t:'Trung bình',c:'#ea580c'},
                         serious:{t:'Nghiêm trọng',c:'#dc2626'},very:{t:'Rất nghiêm trọng',c:'#7f1d1d'}};
      let sevHtml = '';
      ['mild','moderate','serious','very'].forEach(k => {
        if (severityCount[k]>0)
          sevHtml += `<div class="stat-box"><div class="label" style="color:${sevLabels[k].c}">${sevLabels[k].t}</div><div class="value">${severityCount[k]}</div></div>`;
      });
      if (!sevHtml) sevHtml = '<p style="grid-column:1/-1;text-align:center;color:var(--success)">Không có lỗi! 🎉</p>';
      document.getElementById('severityStats').innerHTML = sevHtml;

      const topicHtml = Object.entries(topicStats).filter(([,v])=>v.total>0)
        .sort((a,b)=>b[1].total-a[1].total)
        .map(([t,v]) => {
          const p = Math.round(v.correct/v.total*100);
          return `<div class="tense-item"><span>${t} (${v.correct}/${v.total})</span>
            <div style="display:flex;align-items:center;gap:0.5rem">
              <div class="bar-mini"><div class="bar-mini-fill" style="width:${p}%"></div></div>
              <strong>${p}%</strong></div></div>`;
        }).join('');
      document.getElementById('tenseStats').innerHTML = topicHtml || '<p>Chưa có dữ liệu</p>';
    }

    const percent = SESSION_SIZE > 0 ? Math.round((correctCount / SESSION_SIZE) * 1000) / 10 : 0;
    const score10 = SESSION_SIZE > 0 ? Math.round((correctCount / SESSION_SIZE) * 100) / 10 : 0;
    const grade = getGrade(score10);

    const divisor = doneCount > 0 ? doneCount : SESSION_SIZE;
    const avgSec = divisor > 0 ? (elapsedSeconds / divisor) : 0;
    const avgText = avgSec >= 60
      ? `${Math.floor(avgSec / 60)}p ${Math.round(avgSec % 60)}s`
      : `${avgSec.toFixed(1)}s`;

    document.getElementById('gradeDisplay').textContent = `${grade.letter} (${grade.gpa})`;
    document.getElementById('gradeDisplay').className = 'grade ' + grade.letter[0];
    document.getElementById('gradeDesc').textContent = grade.desc;
    document.getElementById('startTime').textContent = startTimestamp.toLocaleString('vi-VN');
    document.getElementById('endTime').textContent = endTimestamp.toLocaleString('vi-VN');
    document.getElementById('totalTime').textContent = formatFullDuration(elapsedSeconds);
    document.getElementById('avgTimePerQuestion').textContent = `${avgText}/câu`;
    document.getElementById('score10Display').textContent = score10.toFixed(1);
    document.getElementById('gpaDisplay').textContent = grade.gpa;
    document.getElementById('totalDone').textContent = doneCount;
    document.getElementById('totalCorrect').textContent = correctCount;
    document.getElementById('totalWrong').textContent = doneCount - correctCount;
    document.getElementById('percent').textContent = percent + '%';

    summarySection.classList.add('show');
    summarySection.scrollIntoView({behavior:'smooth'});
    incompleteModal.classList.remove('show');

    updateScrollButtons();
  }

  // Quy đổi điểm hệ 10 sang điểm chữ và thang điểm 4 (GPA) theo bảng quy định
  function getGrade(score10) {
    if (score10 >= 9.0) return { letter: 'A',  gpa: '4.0', desc: 'Xuất sắc (9,0 – 10,0)' };
    if (score10 >= 8.0) return { letter: 'B+', gpa: '3.5', desc: 'Khá giỏi (8,0 – 8,9)' };
    if (score10 >= 7.0) return { letter: 'B',  gpa: '3.0', desc: 'Khá (7,0 – 7,9)' };
    if (score10 >= 6.5) return { letter: 'C+', gpa: '2.5', desc: 'Trung bình khá (6,5 – 6,9)' };
    if (score10 >= 5.5) return { letter: 'C',  gpa: '2.0', desc: 'Trung bình (5,5 – 6,4)' };
    if (score10 >= 5.0) return { letter: 'D+', gpa: '1.5', desc: 'Trung bình yếu (5,0 – 5,4)' };
    if (score10 >= 4.0) return { letter: 'D',  gpa: '1.0', desc: 'Đạt (4,0 – 4,9)' };
    return { letter: 'F', gpa: '0.0', desc: 'Không đạt (Dưới 4,0)' };
  }

  function updateScrollButtons() {
    if (!submitted) {
      scrollTopBtn.classList.remove('show');
      scrollBottomBtn.classList.remove('show');
      return;
    }
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (y < 180) {
      scrollTopBtn.classList.remove('show');
      scrollBottomBtn.classList.add('show');
    } else if (y > max - 250) {
      scrollBottomBtn.classList.remove('show');
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.add('show');
      scrollBottomBtn.classList.remove('show');
    }
  }
  scrollTopBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  scrollBottomBtn.addEventListener('click', () => window.scrollTo({top:document.documentElement.scrollHeight, behavior:'smooth'}));
  window.addEventListener('scroll', updateScrollButtons, {passive:true});

  btnStart.addEventListener('click', () => {
    if (started || !ACTIVE_QUESTIONS.length) return;
    started = true;
    startTimer();
    updateProgress();
    if (!isMcqMode) {
      document.querySelector('.answer-input')?.focus();
    }
  });
  btnSubmit.addEventListener('click', () => doSubmit(false));
  document.getElementById('btnGoToMissing').addEventListener('click', () => {
    incompleteModal.classList.remove('show');
    if (firstMissingId) {
      document.getElementById(`q-${firstMissingId}`)?.scrollIntoView({behavior:'smooth', block:'center'});
      setTimeout(() => {
        if (!isMcqMode) document.getElementById(`input-${firstMissingId}`)?.focus();
      }, 400);
    }
  });
  document.getElementById('btnSkipSubmit').addEventListener('click', () => doSubmit(true));
  document.getElementById('btnCancelModal').addEventListener('click', () => incompleteModal.classList.remove('show'));

  /* ========== Chinese Vocabulary Mode ========== */
  const hskLevelScreen = document.getElementById('hskLevelScreen');
  const chineseVocabScreen = document.getElementById('chineseVocabScreen');
  const btnChooseChinese = document.getElementById('btnChooseChinese');
  const hskLoadStatus = document.getElementById('hskLoadStatus');
  const vocabMeaningEl = document.getElementById('vocabMeaning');
  const vocabHanziInput = document.getElementById('vocabHanziInput');
  const vocabTimerEl = document.getElementById('vocabTimer');
  const btnCheckVocab = document.getElementById('btnCheckVocab');
  const btnNextVocab = document.getElementById('btnNextVocab');
  const vocabResultEl = document.getElementById('vocabResult');
  const streakCountEl = document.getElementById('streakCount');
  const totalCorrectVocabEl = document.getElementById('totalCorrectVocab');
  const totalAttemptedEl = document.getElementById('totalAttempted');

  let chineseVocabList = [];
  let currentVocab = null;
  let vocabStreak = 0;
  let vocabTotalCorrect = 0;
  let vocabAttempted = 0;
  let vocabTimerInterval = null;
  let vocabRemaining = 10;
  let vocabAnswered = false;
  let currentHskLevel = 0;

  function normalizeHanzi(s) {
    return (s || '')
      .replace(/\s+/g, '')
      .replace(/[|｜]/g, '|')
      .trim();
  }

  function getAcceptableHanzi(raw) {
    const base = normalizeHanzi(raw);
    if (!base) return [];
    const parts = base.split('|').map(p => p.trim()).filter(Boolean);
    return parts.length ? parts : [base];
  }

  function isHanziCorrect(userInput, correctRaw) {
    const user = normalizeHanzi(userInput);
    if (!user) return false;
    const acceptables = getAcceptableHanzi(correctRaw);
    return acceptables.some(a => a === user);
  }

  function stopVocabTimer() {
    if (vocabTimerInterval) {
      clearInterval(vocabTimerInterval);
      vocabTimerInterval = null;
    }
  }

  function resetVocabTimerVisual() {
    vocabTimerEl.classList.remove('warning', 'fade-out');
    vocabTimerEl.textContent = '10';
    vocabTimerEl.style.opacity = '';
    vocabTimerEl.style.transform = '';
  }

  function startVocabTimer() {
    stopVocabTimer();
    vocabRemaining = 10;
    resetVocabTimerVisual();
    vocabTimerEl.textContent = String(vocabRemaining);

    vocabTimerInterval = setInterval(() => {
      if (vocabAnswered) {
        stopVocabTimer();
        return;
      }
      vocabRemaining -= 1;
      vocabTimerEl.textContent = String(Math.max(0, vocabRemaining));

      if (vocabRemaining <= 3 && vocabRemaining > 0) {
        vocabTimerEl.classList.add('warning');
        vocabTimerEl.classList.remove('fade-out');
      }
      if (vocabRemaining <= 0) {
        vocabTimerEl.classList.add('fade-out');
        stopVocabTimer();
        // Timeout = fail
        checkVocabAnswer(true);
      }
    }, 1000);
  }

  function updateVocabStats() {
    streakCountEl.textContent = String(vocabStreak);
    totalCorrectVocabEl.textContent = String(vocabTotalCorrect);
    totalAttemptedEl.textContent = String(vocabAttempted);
  }

  function pickRandomVocab() {
    if (!chineseVocabList.length) return null;
    const idx = Math.floor(Math.random() * chineseVocabList.length);
    return chineseVocabList[idx];
  }

  function showNextVocab() {
    currentVocab = pickRandomVocab();
    if (!currentVocab) {
      vocabMeaningEl.textContent = 'Không có dữ liệu từ vựng.';
      return;
    }
    vocabAnswered = false;
    vocabResultEl.style.display = 'none';
    vocabResultEl.className = 'vocab-result';
    vocabResultEl.innerHTML = '';
    btnCheckVocab.style.display = 'inline-flex';
    btnCheckVocab.disabled = false;
    btnNextVocab.style.display = 'none';
    vocabHanziInput.value = '';
    vocabHanziInput.disabled = false;
    vocabHanziInput.classList.remove('correct-input', 'wrong-input');
    vocabMeaningEl.textContent = currentVocab.meaning || '—';
    resetVocabTimerVisual();
    startVocabTimer();
    setTimeout(() => vocabHanziInput.focus(), 80);
  }

  function checkVocabAnswer(fromTimeout) {
    if (vocabAnswered || !currentVocab) return;
    vocabAnswered = true;
    stopVocabTimer();

    const userVal = vocabHanziInput.value;
    const correct = !fromTimeout && isHanziCorrect(userVal, currentVocab.hanzi);
    vocabAttempted += 1;

    if (correct) {
      vocabStreak += 1;
      vocabTotalCorrect += 1;
    } else {
      vocabStreak = 0;
    }
    updateVocabStats();

    vocabHanziInput.disabled = true;
    vocabHanziInput.classList.add(correct ? 'correct-input' : 'wrong-input');
    btnCheckVocab.style.display = 'none';
    btnNextVocab.style.display = 'inline-flex';

    const statusText = fromTimeout
      ? '⏰ Hết giờ — Thất bại'
      : (correct ? '✓ Chính xác!' : '✗ Sai rồi');

    const exampleHtml = currentVocab.example
      ? `<div class="vr-row"><span class="vr-label">Ví dụ:</span><span class="vr-value">${currentVocab.example}</span></div>`
      : '';

    vocabResultEl.className = 'vocab-result ' + (correct ? 'ok' : 'fail');
    vocabResultEl.innerHTML = `
      <div class="vr-status">${statusText}</div>
      <div class="vr-hanzi">${currentVocab.hanzi}</div>
      <div class="vr-pinyin">/${currentVocab.pinyin || ''}/</div>
      <div class="vr-row"><span class="vr-label">Từ loại:</span><span class="vr-value">${currentVocab.pos || '—'}</span></div>
      <div class="vr-row"><span class="vr-label">Nghĩa:</span><span class="vr-value">${currentVocab.meaning || '—'}</span></div>
      ${exampleHtml}
      ${!correct && userVal.trim() ? `<div class="vr-row"><span class="vr-label">Bạn viết:</span><span class="vr-value">${userVal.trim()}</span></div>` : ''}
    `;
    vocabResultEl.style.display = 'block';
  }

  async function loadHskLevel(level) {
    hskLoadStatus.textContent = `Đang tải HSK ${level}...`;
    document.querySelectorAll('.hsk-level-btn').forEach(b => b.disabled = true);
    try {
      const res = await fetch(`https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/LuyenTap@6de01c2fa0a2d68ab2d5e487ae095982d9b82ff3/hsk${level}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || !data.length) throw new Error('Danh sách trống');
      chineseVocabList = data;
      currentHskLevel = level;
      hskLoadStatus.textContent = '';

      hskLevelScreen.style.display = 'none';
      chineseVocabScreen.style.display = 'block';
      icon = `
        <svg class="vocab-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          <path d="M8 7h6"></path>
          <path d="M8 11h4"></path>
          <path d="m15.5 14.5 4-4 2 2-4 4-2.5.5.5-2.5z"></path>
        </svg>
      `;
      headerTitle.textContent = `${icon} Luyện từ vựng HSK ${level}`;
      headerSubtitle.textContent = `${data.length} từ • Viết Hán tự trong 10 giây`;

      vocabStreak = 0;
      vocabTotalCorrect = 0;
      vocabAttempted = 0;
      updateVocabStats();
      showNextVocab();
    } catch (err) {
      console.error(err);
      hskLoadStatus.textContent = `Lỗi tải dữ liệu HSK ${level}. Kiểm tra file hsk${level}.json.`;
      document.querySelectorAll('.hsk-level-btn').forEach(b => b.disabled = false);
    }
  }

  function selectChineseMode() {
    isChineseMode = true;
    isMcqMode = false;
    currentMode = 'chinese';
    modeSelectorScreen.style.display = 'none';
    setupPanel.style.display = 'none';
    sessionInfo.style.display = 'none';
    controlsBar.style.display = 'none';
    container.style.display = 'none';
    footer.style.display = 'none';
    mcqUploadScreen.style.display = 'none';
    chineseVocabScreen.style.display = 'none';
    summarySection.classList.remove('show');
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');

    headerTitle.textContent = '🇨🇳 Luyện từ vựng tiếng Trung';
    headerSubtitle.textContent = 'Chọn cấp độ HSK để bắt đầu';
    btnBackMode.style.display = 'inline-flex';
    hskLevelScreen.style.display = 'block';
    hskLoadStatus.textContent = '';
    document.querySelectorAll('.hsk-level-btn').forEach(b => b.disabled = false);
  }

  btnChooseChinese.addEventListener('click', selectChineseMode);

  document.querySelectorAll('.hsk-level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const level = parseInt(btn.dataset.level, 10);
      if (level) loadHskLevel(level);
    });
  });

  btnCheckVocab.addEventListener('click', () => checkVocabAnswer(false));
  btnNextVocab.addEventListener('click', showNextVocab);

  vocabHanziInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !vocabAnswered) {
      e.preventDefault();
      checkVocabAnswer(false);
    } else if (e.key === 'Enter' && vocabAnswered) {
      e.preventDefault();
      showNextVocab();
    }
  });

  // Patch back button to handle Chinese mode
  const originalBackHandler = btnBackMode.onclick;
  btnBackMode.addEventListener('click', () => {
    stopVocabTimer();
    isChineseMode = false;
    chineseVocabList = [];
    currentVocab = null;
    hskLevelScreen.style.display = 'none';
    chineseVocabScreen.style.display = 'none';
  }, true);

})();
