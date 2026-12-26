/* ============================================================================
 * [MODULE: LUYỆN ĐỀ THI TIẾNG ANH]
 * File tách riêng để dễ bảo trì, nâng cấp và bổ sung thêm đề AI-4x sau này.
 * Không nhúng cứng nội dung JSON vào file JS.
 * ============================================================================ */

(function () {
  // === 1. DANH SÁCH ĐỀ THI (dễ dàng thêm AI-403, AI-404... tiền tố AI-4x) ===
  const EXAM_SOURCES = [
    {
      code: 'AI-401',
      url: 'https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/LuyenTap@09938a81463b8d8d02640619cbf1241be86438d5/AI-401.json',
    },
    {
      code: 'AI-402',
      url: 'https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/LuyenTap@d0da584b7d62ce9f89824025d9e15e8a7f4c5f26/AI-402.json',
    },
  ];

  // === 2. TRẠNG THÁI (STATE) CỦA MODULE LUYỆN ĐỀ THI ===
  let currentExamSource = null;
  let currentExamData = null;
  let userAnswers = {};
  let examTimerInterval = null;
  let examSecondsLeft = 60 * 60; // 60 phút
  let examStartTime = null;
  let examHelpCount = 0;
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
  // Lọc bỏ các cụm từ không được phép xuất hiện trong giao diện
  function sanitizeForbiddenPhrases(text) {
    if (!text) return '';
    return String(text)
      .replace(/bộ giáo dục và đào tạo/gi, 'HỆ THỐNG TỰ RÈN LUYỆN')
      .replace(/đề thi chính thức/gi, 'ĐỀ LUYỆN TẬP');
  }

  // Quy đổi điểm hệ 10 sang hệ chữ GPA (giống chuẩn thang 4.0 phổ biến)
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
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // === 5. CHỌN ĐỀ NGẪU NHIÊN & TẢI JSON (CHƯA HIỂN THỊ ĐỀ) ===
  function pickRandomExam() {
    const idx = Math.floor(Math.random() * EXAM_SOURCES.length);
    currentExamSource = EXAM_SOURCES[idx];
    currentExamData = null;
    examSubmitted = false;
    userAnswers = {};
    examHelpCount = 0;
    if (examHelpCountEl) examHelpCountEl.textContent = '0';

    btnExamStart.disabled = true;
    examSelectedNotice.innerHTML = `Hệ thống đã chọn ngẫu nhiên đề có mã số: <strong>${currentExamSource.code}</strong>.<br>Đang tải dữ liệu...`;

    fetch(currentExamSource.url)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => {
        currentExamData = data;
        examSelectedNotice.innerHTML = `Đã chọn đề có mã số: <strong>${currentExamSource.code}</strong> (${(data.meta && data.meta.so_cau) || 50} câu).<br>Nhấn <strong>"Bắt đầu làm bài"</strong> để mở đề thi và bắt đầu tính giờ 60 phút.`;
        btnExamStart.disabled = false;
      })
      .catch((err) => {
        examSelectedNotice.innerHTML = `<span style="color:#dc2626;">Không thể tải đề ${currentExamSource.code} (${err.message}). Vui lòng thử lại.</span>`;
      });
  }

  // === 6. RENDER ĐỀ THI (CHỈ GỌI SAU KHI BẤM "BẮT ĐẦU LÀM BÀI") ===
  function renderExamPaper(data) {
    const meta = data.meta || {};
    $('examMetaTitle').textContent = sanitizeForbiddenPhrases(meta.ten_ky_thi || 'ĐỀ THI THỬ TỐT NGHIỆP THPT');
    $('examMetaSubject').textContent = sanitizeForbiddenPhrases(meta.mon_thi || 'Môn thi: TIẾNG ANH');
    $('examMetaTime').textContent = `Thời gian làm bài: ${meta.thoi_gian || '60 phút'}`;
    // Ưu tiên mã từ nguồn file (AI-401 / AI-402) để tránh nhầm mã bên trong JSON
    $('examMetaCode').textContent = currentExamSource.code;

    const allQuestions = [];
    examSectionsContainer.innerHTML = '';

    (data.sections || []).forEach((sec) => {
      const secEl = document.createElement('div');
      secEl.className = 'exam-section-block';

      if (sec.instruction) {
        const inst = document.createElement('div');
        inst.className = 'exam-section-instruction';
        inst.textContent = sec.instruction;
        secEl.appendChild(inst);
      }

      if (sec.passage) {
        const p = document.createElement('div');
        p.className = 'exam-passage';
        p.innerHTML = sec.passage;
        secEl.appendChild(p);
      }

      (sec.questions || []).forEach((q) => {
        allQuestions.push(q);
        const qEl = document.createElement('div');
        qEl.className = 'exam-question';
        qEl.id = `exam-q-${q.id}`;

        const stem = document.createElement('div');
        stem.className = 'exam-q-stem';
        stem.innerHTML = `<strong>Question ${q.id}:</strong> ${q.stem || ''}`;
        qEl.appendChild(stem);

        // Bản làm bài trực tuyến (có radio button)
        const optWeb = document.createElement('div');
        optWeb.className = 'exam-options-grid web-only-options';

        // Bản xuất PDF (chỉ text thường, KHÔNG dùng <input type="radio">)
        const optPdf = document.createElement('div');
        optPdf.className = 'pdf-only-options';

        ['A', 'B', 'C', 'D'].forEach((key) => {
          if (!q.options || q.options[key] === undefined) return;
          const label = document.createElement('label');
          label.className = 'exam-option-label';
          label.dataset.qid = q.id;
          label.dataset.opt = key;

          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = `exam_q_${q.id}`;
          radio.value = key;
          radio.addEventListener('change', () => {
            userAnswers[q.id] = key;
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

    $('examTotalQLabel').textContent = allQuestions.length;
  }

  // === 7. ĐẾM NGƯỢC 60 PHÚT ===
  function startExamTimer() {
    clearInterval(examTimerInterval);
    examSecondsLeft = 60 * 60;
    examStartTime = new Date();
    examTimerText.textContent = formatMMSS(examSecondsLeft);
    examHourglass.classList.remove('warning');
    examHourglass.style.display = 'flex';

    examTimerInterval = setInterval(() => {
      examSecondsLeft--;
      examTimerText.textContent = formatMMSS(Math.max(0, examSecondsLeft));
      if (examSecondsLeft <= 300) {
        examHourglass.classList.add('warning');
      }
      if (examSecondsLeft <= 0) {
        clearInterval(examTimerInterval);
        submitExam();
      }
    }, 1000);
  }

  // === 8. CHẤM ĐIỂM HỆ 10 & QUY ĐỔI GPA ===
  function submitExam() {
    if (examSubmitted || !currentExamData) return;
    examSubmitted = true;
    clearInterval(examTimerInterval);
    btnSubmitExam.disabled = true;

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
            if (opt === q.answer) lbl.classList.add('correct');
            else if (opt === chosen && !isCorrect) lbl.classList.add('wrong');
          });

          const exp = document.createElement('div');
          exp.className = 'exam-explanation';
          const reason = (q.why && q.why[q.answer]) ? q.why[q.answer] : '';
          const evidence = q.evidence ? `<div><em>Dẫn chứng:</em> ${q.evidence}</div>` : '';
          exp.innerHTML = `<strong>Đáp án đúng: ${q.answer}</strong>${reason ? ' — ' + reason : ''}${evidence}`;
          qEl.appendChild(exp);
        }
      });
    });

    const score10 = total > 0 ? Number(((correct / total) * 10).toFixed(2)) : 0;
    const gpaInfo = convertToGpa(score10);
    const endTime = new Date();
    const minutesSpent = examStartTime ? Math.max(1, Math.round((endTime - examStartTime) / 60000)) : 0;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Hiển thị vào khu vực tổng kết có sẵn trong index.html
    const summary = $('summarySection');
    if (summary) {
      summary.style.display = 'block';
      $('gradeDisplay').textContent = `${gpaInfo.letter} (${gpaInfo.gpa.toFixed(1)})`;
      $('gradeDesc').textContent = `${gpaInfo.desc} • Tổng số lần sử dụng trợ giúp: ${examHelpCount}`;
      $('startTime').textContent = examStartTime ? examStartTime.toLocaleTimeString('vi-VN') : '-';
      $('endTime').textContent = endTime.toLocaleTimeString('vi-VN');
      $('totalTime').textContent = `${minutesSpent} phút`;
      $('avgTimePerQuestion').textContent = total > 0 ? `${Math.round((minutesSpent * 60) / total)}s` : '-';
      $('score10Display').textContent = score10.toFixed(2);
      $('gpaDisplay').textContent = gpaInfo.gpa.toFixed(1);
      $('totalDone').textContent = `${done}/${total}`;
      $('totalCorrect').textContent = correct;
      $('totalWrong').textContent = done - correct;
      $('percent').textContent = `${percent}%`;
      const engStats = $('englishOnlyStats');
      if (engStats) engStats.style.display = 'none';
      summary.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // === 9. TÍNH NĂNG DỊCH (DOUBLE-CLICK) & ĐẾM TRỢ GIÚP ===
  // Nếu muốn dùng lại hàm dịch cũ trong script.js, thay thế thân hàm translateWord bên dưới.
  async function translateWord(word) {
    if (typeof window.translateText === 'function') {
      return await window.translateText(word);
    }
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(word)}`;
    const res = await fetch(url);
    const data = await res.json();
    return (data && data[0] && data[0][0] && data[0][0][0]) ? data[0][0][0] : 'Không tìm thấy nghĩa';
  }

  function showVocabPopup(x, y, html) {
    const popup = $('vocabPopup');
    if (!popup) return;
    popup.innerHTML = html;
    popup.style.display = 'block';
    popup.style.left = Math.min(window.innerWidth - 260, Math.max(12, x)) + 'px';
    popup.style.top = (y + 16) + 'px';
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

  // === 10. XUẤT PDF (CHỈ LẤY NỘI DUNG ĐỀ THI, ĐÁP ÁN DẠNG TEXT) ===
  if (btnExportExamPdf) {
    btnExportExamPdf.addEventListener('click', () => {
      window.print();
    });
  }

  // === 11. GẮN SỰ KIỆN ĐIỀU HƯỚNG ===
  if (btnChooseExam) {
    btnChooseExam.addEventListener('click', () => {
      if (modeSelectorScreen) modeSelectorScreen.style.display = 'none';
      if (btnBackMode) btnBackMode.style.display = 'inline-block';
      examPreStartScreen.style.display = 'block';
      examPaperWrapper.style.display = 'none';
      examTopBar.style.display = 'none';
      examHourglass.style.display = 'none';
      pickRandomExam();
    });
  }

  if (btnExamReroll) {
    btnExamReroll.addEventListener('click', pickRandomExam);
  }

  if (btnExamStart) {
    btnExamStart.addEventListener('click', () => {
      if (!currentExamData) return;
      examPreStartScreen.style.display = 'none';
      examTopBar.style.display = 'flex';
      examPaperWrapper.style.display = 'block';
      btnSubmitExam.disabled = false;
      renderExamPaper(currentExamData);
      startExamTimer();
    });
  }

  if (btnSubmitExam) {
    btnSubmitExam.addEventListener('click', submitExam);
  }

  // === [FIX] TRẠNG THÁI & DỌN DẸP KHI THOÁT ===
  let examInProgress = false; // true khi đang làm bài, false khi chưa bắt đầu hoặc đã nộp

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

  function cleanupExamMode() {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
    examInProgress = false;
    examSubmitted = false;

    document.body.classList.remove('exam-active', 'exam-in-progress');
    setHourglassVisible(false);

    if (examPreStartScreen) examPreStartScreen.style.display = 'none';
    if (examTopBar) examTopBar.style.display = 'none';
    if (examPaperWrapper) examPaperWrapper.style.display = 'none';
    if (btnBackMode) btnBackMode.style.display = '';
  }

  // Khi bấm "Bắt đầu làm bài":
  function onExamStart() {
    if (!currentExamData) return;
    examInProgress = true;
    examSubmitted = false;
    document.body.classList.add('exam-active', 'exam-in-progress');

    examPreStartScreen.style.display = 'none';
    examTopBar.style.display = 'flex';
    examPaperWrapper.style.display = 'block';
    btnSubmitExam.disabled = false;

    renderExamPaper(currentExamData);
    startExamTimer();
    setHourglassVisible(true);
  }

  // Khi nộp bài xong: mở lại nút Đổi chủ đề (vẫn dọn đồng hồ nếu thoát)
  function onExamSubmittedState() {
    examInProgress = false;
    examSubmitted = true;
    document.body.classList.remove('exam-in-progress');
    clearInterval(examTimerInterval);
    setHourglassVisible(false);
    if (btnBackMode) btnBackMode.style.display = 'inline-block';
  }

  // Chặn thoát nhầm khi đang làm bài + dọn đồng hồ mọi ngả thoát
  if (btnBackMode) {
    btnBackMode.addEventListener('click', () => {
      if (examInProgress && !examSubmitted) {
        const ok = confirm('Bạn đang làm bài thi (đồng hồ 60 phút đang chạy). Thoát sẽ hủy lượt làm bài hiện tại, bạn chắc chắn chứ?');
        if (!ok) return;
      }
      cleanupExamMode();
    }, true);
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
