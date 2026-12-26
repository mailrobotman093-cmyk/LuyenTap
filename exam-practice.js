/* ============================================================================
 * [MODULE: LUYỆN ĐỀ THI TIẾNG ANH]
 * File tách riêng để dễ bảo trì, nâng cấp và bổ sung thêm đề AI-4x sau này.
 * Không nhúng cứng nội dung JSON vào file JS.
 * ============================================================================ */

(function () {
  'use strict';

  // === 1. DANH SÁCH ĐỀ THI (bổ sung thêm AI-403, AI-404... tiền tố AI-4x) ===
  const EXAM_SOURCES = [
    {
      code: 'AI-401',
      url: 'https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/LuyenTap@17a76de132b7c3013c328ca10648ea4e43906a2b/AI-401.json',
    },
    {
      code: 'AI-402',
      url: 'https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/LuyenTap@970d445177e0ab1c527fc913d3e53786614c9b43/AI-402.json',
    },
  ];

  const EXAM_DURATION_SECONDS = 60 * 60; // 60 phút
  const OPTION_KEYS = ['A', 'B', 'C', 'D'];

  // === 2. TRẠNG THÁI (STATE) CỦA MODULE LUYỆN ĐỀ THI ===
  let currentExamSource = null;
  let currentExamData = null;
  let userAnswers = {};
  let examTimerInterval = null;
  let examSecondsLeft = EXAM_DURATION_SECONDS;
  let examStartTime = null;
  let examHelpCount = 0;
  let examInProgress = false;
  let examSubmitted = false;

  // === 3. THAM CHIẾU DOM ===
  const $ = (id) => document.getElementById(id);

  const btnChooseExam = $('btnChooseExam');
  const modeSelectorScreen = $('modeSelectorScreen');
  const btnBackMode = $('btnBackMode');

  const examPreStartScreen = $('examPreStartScreen');
  const examSelectedNotice = $('examSelectedNotice');
  const btnExamStart = $('btnExamStart');
  const btnExamReroll = $('btnExamReroll');

  const examTopBar = $('examTopBar');
  const examHelpCountEl = $('examHelpCount');
  const btnExportExamPdf = $('btnExportExamPdf');

  const examHourglass = $('examHourglass');
  const examTimerText = $('examTimerText');

  const examPaperWrapper = $('examPaperWrapper');
  const examSectionsContainer = $('examSectionsContainer');
  const btnSubmitExam = $('btnSubmitExam');

  // === 4. HÀM TIỆN ÍCH ===
  function sanitizeForbiddenPhrases(text) {
    if (!text) return '';
    return String(text)
      .replace(/bộ giáo dục và đào tạo/gi, 'HỆ THỐNG TỰ RÈN LUYỆN')
      .replace(/đề thi chính thức/gi, 'ĐỀ LUYỆN TẬP');
  }

  function convertToGpa(score10) {
    if (score10 >= 8.5) return { letter: 'A', gpa: 4.0, desc: 'Xuất sắc' };
    if (score10 >= 8.0) return { letter: 'B+', gpa: 3.5, desc: 'Giỏi' };
    if (score10 >= 7.0) return { letter: 'B', gpa: 3.0, desc: 'Khá' };
    if (score10 >= 6.5) return { letter: 'C+', gpa: 2.5, desc: 'Trung bình khá' };
    if (score10 >= 5.5) return { letter: 'C', gpa: 2.0, desc: 'Trung bình' };
    if (score10 >= 5.0) return { letter: 'D+', gpa: 1.5, desc: 'Trung bình yếu' };
    if (score10 >= 4.0) return { letter: 'D', gpa: 1.0, desc: 'Yếu' };
    return { letter: 'F', gpa: 0.0, desc: 'Chưa đạt' };
  }

  function formatMMSS(totalSeconds) {
    const safe = Math.max(0, totalSeconds);
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // Chuẩn hóa passage (tránh [object Object] ở câu 26-42)
  function formatPassageHtml(passage) {
    if (!passage) return '';
    if (typeof passage === 'string') return passage;

    if (Array.isArray(passage)) {
      return passage
        .map((item) => formatPassageHtml(item))
        .filter(Boolean)
        .join('<br><br>');
    }

    if (typeof passage === 'object') {
      const parts = [];
      if (passage.title) parts.push(`<strong>${passage.title}</strong>`);
      if (Array.isArray(passage.paragraphs)) {
        parts.push(passage.paragraphs.map((p) => `<p class="mb-2">${p}</p>`).join(''));
      } else if (typeof passage.text === 'string') {
        parts.push(passage.text);
      } else if (typeof passage.content === 'string') {
        parts.push(passage.content);
      } else {
        Object.values(passage).forEach((val) => {
          if (typeof val === 'string') parts.push(val);
          else if (Array.isArray(val)) parts.push(val.join('<br><br>'));
        });
      }
      return parts.join('');
    }

    return String(passage);
  }

  // === 5. QUẢN LÝ ĐỒNG HỒ CÁT & TRẠNG THÁI THOÁT ===
  function setHourglassVisible(visible) {
    if (!examHourglass) return;
    if (visible) {
      examHourglass.classList.remove('is-hidden');
      examHourglass.style.display = 'flex';
    } else {
      examHourglass.classList.add('is-hidden');
      examHourglass.classList.remove('warning');
      examHourglass.style.display = 'none';
    }
  }

  function updateBackButtonLock() {
    if (!btnBackMode) return;
    if (examInProgress && !examSubmitted) {
      btnBackMode.style.display = 'none';
    } else {
      btnBackMode.style.display = '';
    }
  }

  function cleanupExamMode() {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
    examInProgress = false;
    examSubmitted = false;
    userAnswers = {};

    document.body.classList.remove('exam-active', 'exam-in-progress');
    setHourglassVisible(false);

    if (examPreStartScreen) examPreStartScreen.style.display = 'none';
    if (examTopBar) examTopBar.style.display = 'none';
    if (examPaperWrapper) examPaperWrapper.style.display = 'none';

    const popup = $('vocabPopup');
    if (popup) popup.style.display = 'none';

    updateBackButtonLock();
  }

  function onExamSubmittedState() {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
    examInProgress = false;
    examSubmitted = true;

    document.body.classList.remove('exam-in-progress');
    setHourglassVisible(false);
    updateBackButtonLock();
  }

  // === 6. CHỌN ĐỀ NGẪU NHIÊN & TẢI JSON (CHƯA HIỂN THỊ ĐỀ) ===
  function pickRandomExam() {
    const idx = Math.floor(Math.random() * EXAM_SOURCES.length);
    currentExamSource = EXAM_SOURCES[idx];
    currentExamData = null;
    examSubmitted = false;
    examInProgress = false;
    userAnswers = {};
    examHelpCount = 0;

    document.body.classList.remove('exam-active', 'exam-in-progress');
    setHourglassVisible(false);
    updateBackButtonLock();

    if (examHelpCountEl) examHelpCountEl.textContent = '0';
    if (btnExamStart) btnExamStart.disabled = true;

    if (examSelectedNotice) {
      examSelectedNotice.innerHTML =
        `Hệ thống đã chọn ngẫu nhiên đề có mã số: <strong>${currentExamSource.code}</strong>.<br>Đang tải dữ liệu...`;
    }

    fetch(currentExamSource.url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        currentExamData = data;
        const totalMeta = (data && data.meta && data.meta.so_cau) || 50;
        if (examSelectedNotice) {
          examSelectedNotice.innerHTML =
            `Đã chọn đề có mã số: <strong>${currentExamSource.code}</strong> (${totalMeta} câu).<br>` +
            `Nhấn <strong>"Bắt đầu làm bài"</strong> để mở đề thi và bắt đầu tính giờ 60 phút.`;
        }
        if (btnExamStart) btnExamStart.disabled = false;
      })
      .catch((err) => {
        if (examSelectedNotice) {
          examSelectedNotice.innerHTML =
            `<span style="color:#dc2626;">Không thể tải đề ${currentExamSource.code} (${err.message}). Vui lòng thử lại.</span>`;
        }
      });
  }

  // === 7. RENDER ĐỀ THI (BOOTSTRAP RADIO + TEXT PDF + PASSAGE AN TOÀN) ===
  function renderExamPaper(data) {
    if (!data || !examSectionsContainer) return;

    const meta = data.meta || {};
    if ($('examMetaTitle')) {
      $('examMetaTitle').textContent = sanitizeForbiddenPhrases(
        meta.ten_ky_thi || 'ĐỀ THI THỬ TỐT NGHIỆP THPT'
      );
    }
    if ($('examMetaSubject')) {
      $('examMetaSubject').textContent = sanitizeForbiddenPhrases(
        meta.mon_thi || 'Môn thi: TIẾNG ANH'
      );
    }
    if ($('examMetaTime')) {
      $('examMetaTime').textContent = `Thời gian làm bài: ${meta.thoi_gian || '60 phút'}`;
    }
    if ($('examMetaCode') && currentExamSource) {
      $('examMetaCode').textContent = currentExamSource.code;
    }

    examSectionsContainer.innerHTML = '';
    let questionCount = 0;

    (data.sections || []).forEach((sec) => {
      const secEl = document.createElement('div');
      secEl.className = 'exam-section-block';

      if (sec.instruction) {
        const inst = document.createElement('div');
        inst.className = 'exam-section-instruction';
        inst.textContent = sec.instruction;
        secEl.appendChild(inst);
      }

      const passageHtml = formatPassageHtml(sec.passage);
      if (passageHtml) {
        const p = document.createElement('div');
        p.className = 'exam-passage';
        p.innerHTML = passageHtml;
        secEl.appendChild(p);
      }

      (sec.questions || []).forEach((q) => {
        questionCount++;
        const qId = q.id;
        const qEl = document.createElement('div');
        qEl.className = 'exam-question';
        qEl.id = `exam-q-${qId}`;

        const stem = document.createElement('div');
        stem.className = 'exam-q-stem';
        stem.innerHTML = `<strong>Question ${qId}:</strong> ${q.stem || ''}`;
        qEl.appendChild(stem);

        const optWeb = document.createElement('div');
        optWeb.className = 'exam-options-grid web-only-options';

        const optPdf = document.createElement('div');
        optPdf.className = 'pdf-only-options';

        OPTION_KEYS.forEach((key) => {
          if (!q.options || q.options[key] === undefined) return;

          const inputId = `exam_q_${qId}_${key}`;
          const label = document.createElement('label');
          label.className = 'exam-option-label form-check';
          label.setAttribute('for', inputId);
          label.dataset.qid = qId;
          label.dataset.opt = key;

          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.className = 'form-check-input';
          radio.id = inputId;
          radio.name = `exam_q_${qId}`;
          radio.value = key;

          radio.addEventListener('change', () => {
            userAnswers[qId] = key;
            optWeb.querySelectorAll('.exam-option-label').forEach((el) => {
              el.classList.toggle('is-selected', el === label);
            });
          });

          const textSpan = document.createElement('span');
          textSpan.innerHTML = `<strong>${key}.</strong> ${q.options[key]}`;

          label.appendChild(radio);
          label.appendChild(textSpan);
          optWeb.appendChild(label);

          const pdfItem = document.createElement('div');
          pdfItem.innerHTML = `<strong>${key}.</strong> ${q.options[key]}`;
          optPdf.appendChild(pdfItem);
        });

        qEl.appendChild(optWeb);
        qEl.appendChild(optPdf);
        secEl.appendChild(qEl);
      });

      examSectionsContainer.appendChild(secEl);
    });

    if ($('examTotalQLabel')) {
      $('examTotalQLabel').textContent = String(questionCount);
    }
  }

  // === 8. ĐẾM NGƯỢC 60 PHÚT ===
  function startExamTimer() {
    clearInterval(examTimerInterval);
    examSecondsLeft = EXAM_DURATION_SECONDS;
    examStartTime = new Date();

    if (examTimerText) examTimerText.textContent = formatMMSS(examSecondsLeft);
    if (examHourglass) examHourglass.classList.remove('warning');
    setHourglassVisible(true);

    examTimerInterval = setInterval(() => {
      examSecondsLeft--;
      if (examTimerText) examTimerText.textContent = formatMMSS(examSecondsLeft);

      if (examSecondsLeft <= 300 && examHourglass) {
        examHourglass.classList.add('warning');
      }

      if (examSecondsLeft <= 0) {
        submitExam();
      }
    }, 1000);
  }

  // === 9. CHẤM ĐIỂM HỆ 10 & QUY ĐỔI GPA ===
  function submitExam() {
    if (examSubmitted || !currentExamData) return;

    onExamSubmittedState();
    if (btnSubmitExam) btnSubmitExam.disabled = true;

    let total = 0;
    let done = 0;
    let correct = 0;

    (currentExamData.sections || []).forEach((sec) => {
      (sec.questions || []).forEach((q) => {
        total++;
        const chosen = userAnswers[q.id];
        if (chosen) done++;
        const isCorrect = chosen === q.answer;
        if (isCorrect) correct++;

        const qEl = $(`exam-q-${q.id}`);
        if (qEl) {
          qEl.querySelectorAll('.exam-option-label').forEach((lbl) => {
            const opt = lbl.dataset.opt;
            lbl.classList.remove('correct', 'wrong');
            if (opt === q.answer) lbl.classList.add('correct');
            else if (opt === chosen && !isCorrect) lbl.classList.add('wrong');
          });

          const existingExp = qEl.querySelector('.exam-explanation');
          if (existingExp) existingExp.remove();

          const exp = document.createElement('div');
          exp.className = 'exam-explanation';
          const reason = q.why && q.why[q.answer] ? q.why[q.answer] : '';
          const evidence = q.evidence ? `<div><em>Dẫn chứng:</em> ${q.evidence}</div>` : '';
          exp.innerHTML = `<strong>Đáp án đúng: ${q.answer}</strong>${reason ? ` — ${reason}` : ''}${evidence}`;
          qEl.appendChild(exp);
        }
      });
    });

    const score10 = total > 0 ? Number(((correct / total) * 10).toFixed(2)) : 0;
    const gpaInfo = convertToGpa(score10);
    const endTime = new Date();
    const minutesSpent = examStartTime
      ? Math.max(1, Math.round((endTime - examStartTime) / 60000))
      : 0;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    const summary = $('summarySection');
    if (summary) {
      summary.style.display = 'block';
      if ($('gradeDisplay')) $('gradeDisplay').textContent = `${gpaInfo.letter} (${gpaInfo.gpa.toFixed(1)})`;
      if ($('gradeDesc')) {
        $('gradeDesc').textContent =
          `${gpaInfo.desc} • Tổng số lần sử dụng trợ giúp: ${examHelpCount}`;
      }
      if ($('startTime')) {
        $('startTime').textContent = examStartTime ? examStartTime.toLocaleTimeString('vi-VN') : '-';
      }
      if ($('endTime')) $('endTime').textContent = endTime.toLocaleTimeString('vi-VN');
      if ($('totalTime')) $('totalTime').textContent = `${minutesSpent} phút`;
      if ($('avgTimePerQuestion')) {
        $('avgTimePerQuestion').textContent = total > 0 ? `${Math.round((minutesSpent * 60) / total)}s` : '-';
      }
      if ($('score10Display')) $('score10Display').textContent = score10.toFixed(2);
      if ($('gpaDisplay')) $('gpaDisplay').textContent = gpaInfo.gpa.toFixed(1);
      if ($('totalDone')) $('totalDone').textContent = `${done}/${total}`;
      if ($('totalCorrect')) $('totalCorrect').textContent = String(correct);
      if ($('totalWrong')) $('totalWrong').textContent = String(Math.max(0, done - correct));
      if ($('percent')) $('percent').textContent = `${percent}%`;

      const engStats = $('englishOnlyStats');
      if (engStats) engStats.style.display = 'none';

      summary.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // === 10. DỊCH DOUBLE-CLICK & ĐẾM TRỢ GIÚP ===
  async function translateWord(word) {
    if (typeof window.translateText === 'function') {
      return await window.translateText(word);
    }
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(word)}`;
    const res = await fetch(url);
    const data = await res.json();
    return data && data[0] && data[0][0] && data[0][0][0]
      ? data[0][0][0]
      : 'Không tìm thấy nghĩa';
  }

  function showVocabPopup(x, y, html) {
    const popup = $('vocabPopup');
    if (!popup) return;
    popup.innerHTML = html;
    popup.style.display = 'block';
    popup.style.left = `${Math.min(window.innerWidth - 260, Math.max(12, x))}px`;
    popup.style.top = `${y + 16}px`;
  }

  function hideVocabPopup() {
    const popup = $('vocabPopup');
    if (!popup) return;
    popup.style.display = 'none';
    popup.classList.remove('show');
  }

  if (examPaperWrapper) {
    examPaperWrapper.addEventListener('dblclick', async (e) => {
      const selected = (window.getSelection().toString() || '').trim();
      if (!selected || !/[a-zA-Z]/.test(selected)) return;

      examHelpCount++;
      if (examHelpCountEl) examHelpCountEl.textContent = String(examHelpCount);

      showVocabPopup(e.pageX, e.pageY, `<em>Đang dịch "${selected}"...</em>`);
      try {
        const vi = await translateWord(selected);
        showVocabPopup(e.pageX, e.pageY, `<strong>${selected}</strong>: ${vi}`);
      } catch {
        showVocabPopup(e.pageX, e.pageY, `<strong>${selected}</strong>: Lỗi kết nối dịch`);
      }
    });
  }

  // Đóng popup khi bấm ra ngoài vùng trống hoặc chính popup
  document.addEventListener('pointerdown', (e) => {
    const popup = $('vocabPopup');
    if (!popup) return;
    const isVisible = popup.style.display === 'block' || popup.classList.contains('show');
    if (!isVisible) return;

    if (popup.contains(e.target)) return;
    hideVocabPopup();
  });

  // Đóng popup khi nhấn phím Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideVocabPopup();
    }
  });

  // Đóng popup khi cuộn trang (tùy chọn, giúp tránh popup lơ lửng lệch vị trí)
  window.addEventListener('scroll', hideVocabPopup, { passive: true });

  // === 11. XUẤT PDF (CHỈ LẤY ĐỀ THI, ĐÁP ÁN DẠNG TEXT) ===
  // === [MODULE: LUYỆN ĐỀ THI] TRANG ĐÁP ÁN & TÊN FILE KHI XUẤT PDF ===
  function getExamFileSlug() {
    const rawCode =
      (currentExamSource && currentExamSource.code) ||
      (currentExamData && currentExamData.meta && currentExamData.meta.ma_de) ||
      'de-thi';
    return String(rawCode).trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  }

  function renderAnswerSheet(data) {
    const grid = document.getElementById('examAnswerGrid');
    const codeEl = document.getElementById('answerSheetCode');
    if (!grid || !data) return;

    const displayCode =
      (currentExamSource && currentExamSource.code) ||
      (data.meta && data.meta.ma_de) ||
      '---';
    if (codeEl) codeEl.textContent = displayCode;

    const questions = [];
    (data.sections || []).forEach((sec) => {
      (sec.questions || []).forEach((q) => questions.push(q));
    });

    grid.innerHTML = questions
      .map(
        (q) => `
          <div class="exam-answer-item">
            <span><strong>Câu ${q.id}:</strong></span>
            <strong>${q.answer || '-'}</strong>
          </div>
        `
      )
      .join('');
  }

// === [FIX] CHỐNG LẶP HỘP THOẠI SAVE AS PDF ===
let isExportingPdf = false;

if (btnExportExamPdf) {
  btnExportExamPdf.addEventListener('click', () => {
    if (!currentExamData || isExportingPdf) return;
    isExportingPdf = true;

    const originalTitle = document.title;
    const targetTitle = `luyen-thi-tieng-anh-thpt-${getExamFileSlug()}`;
    let restored = false;

    const restoreTitle = () => {
      if (restored) return;
      restored = true;
      document.title = originalTitle;
      window.removeEventListener('afterprint', restoreTitle);
      // Mở khóa sau 1 nhịp ngắn để tránh click/event dội lại
      setTimeout(() => {
        isExportingPdf = false;
      }, 300);
    };

    renderAnswerSheet(currentExamData);
    document.title = targetTitle;
    window.addEventListener('afterprint', restoreTitle, { once: true });

    requestAnimationFrame(() => {
      window.print();
      // Fallback nếu trình duyệt không bắn afterprint
      setTimeout(restoreTitle, 2000);
    });
  });
}

  // === 12. ĐIỀU HƯỚNG & DỌN DẸP SỰ KIỆN ===
  if (btnChooseExam) {
    btnChooseExam.addEventListener('click', () => {
      cleanupExamMode();
      if (modeSelectorScreen) modeSelectorScreen.style.display = 'none';
      if (btnBackMode) btnBackMode.style.display = 'inline-block';
      if (examPreStartScreen) examPreStartScreen.style.display = 'block';
      pickRandomExam();
    });
  }

  if (btnExamReroll) {
    btnExamReroll.addEventListener('click', pickRandomExam);
  }

  if (btnExamStart) {
    btnExamStart.addEventListener('click', () => {
      if (!currentExamData) return;

      examInProgress = true;
      examSubmitted = false;
      document.body.classList.add('exam-active', 'exam-in-progress');
      updateBackButtonLock();

      if (examPreStartScreen) examPreStartScreen.style.display = 'none';
      if (examTopBar) examTopBar.style.display = 'flex';
      if (examPaperWrapper) examPaperWrapper.style.display = 'block';
      if (btnSubmitExam) btnSubmitExam.disabled = false;

      renderExamPaper(currentExamData);
      startExamTimer();
    });
  }

  if (btnSubmitExam) {
    btnSubmitExam.addEventListener('click', submitExam);
  }

  if (btnBackMode) {
    btnBackMode.addEventListener(
      'click',
      (e) => {
        if (examInProgress && !examSubmitted) {
          e.preventDefault();
          e.stopImmediatePropagation();
          alert('Bạn đang làm bài thi. Vui lòng nộp bài trước khi đổi chủ đề.');
          return;
        }
        cleanupExamMode();
      },
      true
    );
  }

  window.addEventListener('beforeunload', (e) => {
    if (examInProgress && !examSubmitted) {
      e.preventDefault();
      e.returnValue = '';
    }
    cleanupExamMode();
  });

  window.addEventListener('pagehide', cleanupExamMode);
  window.addEventListener('popstate', cleanupExamMode);
})();
