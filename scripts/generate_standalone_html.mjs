import fs from 'fs';

const sec1 = JSON.parse(fs.readFileSync('./src/data/section1.json', 'utf8'));
const sec2 = JSON.parse(fs.readFileSync('./src/data/section2.json', 'utf8'));
const sec3 = JSON.parse(fs.readFileSync('./src/data/section3.json', 'utf8'));
const sec4 = JSON.parse(fs.readFileSync('./src/data/section4.json', 'utf8'));

const allQuestions = [...sec1, ...sec2, ...sec3, ...sec4];

const standaloneHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thi Thử Trắc Nghiệm Tin Học 乙級 - 776 Câu Hỏi</title>
  <style>
    :root {
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --success: #16a34a;
      --danger: #dc2626;
      --warning: #d97706;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --text: #1e293b;
      --text-muted: #64748b;
      --border: #e2e8f0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
    body { background-color: var(--bg); color: var(--text); padding-bottom: 60px; line-height: 1.6; }
    header { background: #1e293b; color: #fff; padding: 16px 24px; position: sticky; top: 0; z-index: 50; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .header-content { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    .title-box h1 { font-size: 1.25rem; font-weight: 700; color: #f8fafc; }
    .title-box p { font-size: 0.85rem; color: #94a3b8; }
    .header-actions { display: flex; align-items: center; gap: 16px; }
    .timer-badge { background: #0f172a; border: 1px solid #334155; color: #38bdf8; padding: 8px 16px; border-radius: 8px; font-size: 1.1rem; font-weight: 700; font-variant-numeric: tabular-nums; }
    .btn { background: var(--primary); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.9rem; transition: background 0.2s; }
    .btn:hover { background: var(--primary-hover); }
    .btn-success { background: var(--success); }
    .btn-success:hover { background: #15803d; }
    .btn-secondary { background: #64748b; }
    .btn-secondary:hover { background: #475569; }
    
    .container { max-width: 1200px; margin: 24px auto; padding: 0 16px; display: grid; grid-template-columns: 1fr 320px; gap: 24px; }
    @media (max-width: 900px) { .container { grid-template-columns: 1fr; } }

    .control-panel { background: var(--card-bg); padding: 16px 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; }
    .filter-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    select, input[type="text"] { padding: 6px 12px; border: 1px solid var(--border); border-radius: 6px; font-size: 0.9rem; outline: none; }
    
    .q-card { background: var(--card-bg); border-radius: 12px; border: 1px solid var(--border); padding: 20px; margin-bottom: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .q-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
    .q-badge { font-size: 0.75rem; font-weight: 600; padding: 4px 8px; border-radius: 4px; background: #e0f2fe; color: #0369a1; }
    .q-badge.multi { background: #fef3c7; color: #b45309; }
    .q-num { font-weight: 700; color: #475569; margin-right: 8px; }
    .q-text { font-size: 1rem; font-weight: 600; color: #0f172a; margin-bottom: 16px; white-space: pre-wrap; line-height: 1.5; }
    
    .options-grid { display: flex; flex-direction: column; gap: 10px; }
    .opt-label { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border: 1.5px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.15s ease; background: #ffffff; }
    .opt-label:hover { border-color: var(--primary); background: #f8fafc; }
    .opt-label.selected { border-color: var(--primary); background: #eff6ff; }
    .opt-label.correct { border-color: var(--success); background: #f0fdf4; color: #166534; font-weight: 600; }
    .opt-label.wrong { border-color: var(--danger); background: #fef2f2; color: #991b1b; }
    .opt-index { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #e2e8f0; font-size: 0.8rem; font-weight: 700; color: #475569; flex-shrink: 0; }
    .opt-label.selected .opt-index { background: var(--primary); color: white; }
    .opt-label.correct .opt-index { background: var(--success); color: white; }
    .opt-label.wrong .opt-index { background: var(--danger); color: white; }

    .explanation-box { margin-top: 14px; padding: 12px 16px; border-radius: 8px; background: #f8fafc; border-left: 4px solid var(--primary); font-size: 0.9rem; display: none; }
    .explanation-box.show { display: block; }
    
    .sidebar { position: sticky; top: 90px; height: fit-content; }
    .nav-card { background: var(--card-bg); border-radius: 12px; border: 1px solid var(--border); padding: 16px; }
    .nav-header { font-weight: 700; margin-bottom: 12px; font-size: 0.95rem; display: flex; justify-content: space-between; }
    .grid-navigator { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; max-height: 400px; overflow-y: auto; padding-right: 4px; }
    .nav-btn { aspect-ratio: 1; border: 1px solid var(--border); background: #f8fafc; border-radius: 6px; font-size: 0.8rem; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .nav-btn.answered { background: #bfdbfe; color: #1e40af; border-color: #93c5fd; }
    .nav-btn.correct { background: #bbf7d0; color: #166534; border-color: #86efac; }
    .nav-btn.wrong { background: #fecaca; color: #991b1b; border-color: #fca5a5; }

    .result-banner { background: #ffffff; border: 2px solid var(--primary); padding: 20px; border-radius: 12px; margin-bottom: 20px; display: none; text-align: center; }
    .score-big { font-size: 2.5rem; font-weight: 800; color: var(--primary); }
    .pass-tag { display: inline-block; padding: 4px 16px; border-radius: 999px; font-weight: 700; font-size: 1rem; margin-top: 8px; }
    .pass { background: #dcfce7; color: #15803d; }
    .fail { background: #fee2e2; color: #b91c1c; }
  </style>
</head>
<body>

  <header>
    <div class="header-content">
      <div class="title-box">
        <h1>電腦軟體應用 乙級 學科測試 (776 Câu)</h1>
        <p>Hệ thống thi thử & ôn luyện trắc nghiệm kỹ thuật tin học ứng dụng</p>
      </div>
      <div class="header-actions">
        <div class="timer-badge" id="timer">60:00</div>
        <button class="btn btn-secondary" onclick="shuffleCurrentQuestions()" title="Đổi ngẫu nhiên thứ tự các câu hỏi">🔀 Xáo Ngẫu Nhiên</button>
        <button class="btn btn-success" id="btnSubmit" onclick="submitExam()">Nộp Bài (交卷)</button>
        <button class="btn btn-secondary" onclick="resetExam()">Làm Lại</button>
      </div>
    </div>
  </header>

  <div class="container">
    <main>
      <div class="control-panel">
        <div class="filter-group">
          <label><strong>Chuyên mục:</strong></label>
          <select id="sectionSelect" onchange="applyFilters()">
            <option value="all">Tất cả 4 phần (776 câu)</option>
            <option value="sec1">01: 電腦概論 (326 câu)</option>
            <option value="sec2">02: 應用軟體使用 (177 câu)</option>
            <option value="sec3">03: 系統軟體使用 (184 câu)</option>
            <option value="sec4">04: 資訊安全 (89 câu)</option>
            <option value="mock80" selected>Thi Thử Chuẩn 80 Câu Ngẫu Nhiên (60 Đơn + 20 Phức)</option>
          </select>
          <select id="typeSelect" onchange="applyFilters()">
            <option value="all">Mọi loại câu hỏi</option>
            <option value="single">Chỉ câu Đơn chọn (單選題)</option>
            <option value="multiple">Chỉ câu Phức chọn (複選題)</option>
          </select>
          <select id="statusSelect" onchange="applyFilters()">
            <option value="all">Tất cả trạng thái</option>
            <option value="unanswered">Chưa trả lời</option>
            <option value="answered">Đã trả lời</option>
            <option value="wrong">⚠️ Chỉ xem câu SAI</option>
            <option value="correct">✓ Chỉ xem câu ĐÚNG</option>
          </select>
        </div>
        <div>
          <input type="text" id="searchInput" placeholder="Tìm kiếm từ khóa..." oninput="applyFilters()" />
        </div>
      </div>

      <div id="resultBanner" class="result-banner">
        <h2>KẾT QUẢ BÀI THI</h2>
        <div class="score-big" id="scoreDisplay">0.0 / 100</div>
        <div id="passTag" class="pass-tag pass">ĐẠT (及格)</div>
        <p id="statsText" style="margin-top: 10px; font-size: 1.05rem; font-weight: 600; color: #1e293b;"></p>
        <div style="margin-top: 14px; display: flex; justify-content: center; gap: 10px; flex-wrap: wrap;">
          <button class="btn" style="background: #dc2626;" onclick="filterWrongOnly()">⚠️ Xem Các Câu Sai</button>
          <button class="btn" style="background: #16a34a;" onclick="filterCorrectOnly()">✓ Xem Các Câu Đúng</button>
          <button class="btn btn-secondary" onclick="showAllAfterSubmit()">Xem Tất Cả Câu</button>
          <button class="btn" style="background: #2563eb;" onclick="resetExam(true)">🔀 Đổi Đề Mới (Xáo Ngẫu Nhiên)</button>
        </div>
      </div>

      <div id="questionsContainer"></div>
    </main>

    <aside class="sidebar">
      <div class="nav-card">
        <div class="nav-header">
          <span>Danh sách câu hỏi</span>
          <span id="answeredCount" style="color: var(--primary);">0/0</span>
        </div>
        <div class="grid-navigator" id="gridNavigator"></div>
      </div>
    </aside>
  </div>

  <script>
    const ALL_DATA = ${JSON.stringify(allQuestions)};
    let currentQuestions = [];
    let userAnswers = {}; // qId -> Array of selected option ids ['1', '3']
    let isSubmitted = false;
    let timerSeconds = 60 * 60;
    let timerInterval = null;

    function startTimer() {
      if (timerInterval) clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        if (timerSeconds <= 0) {
          clearInterval(timerInterval);
          alert('Hết giờ làm bài! Hệ thống tự động nộp bài.');
          submitExam();
          return;
        }
        timerSeconds--;
        const mins = Math.floor(timerSeconds / 60);
        const secs = timerSeconds % 60;
        document.getElementById('timer').textContent = 
          String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
      }, 1000);
    }

    function shuffleCurrentQuestions() {
      const sPool = currentQuestions.filter(q => q.type === 'single').sort(() => Math.random() - 0.5);
      const mPool = currentQuestions.filter(q => q.type === 'multiple').sort(() => Math.random() - 0.5);
      currentQuestions = [...sPool, ...mPool];
      userAnswers = {};
      isSubmitted = false;
      document.getElementById('resultBanner').style.display = 'none';
      renderQuestions();
      renderNavigator();
      updateAnsweredCount();
    }

    function filterWrongOnly() {
      document.getElementById('statusSelect').value = 'wrong';
      applyFilters();
    }

    function filterCorrectOnly() {
      document.getElementById('statusSelect').value = 'correct';
      applyFilters();
    }

    function showAllAfterSubmit() {
      document.getElementById('statusSelect').value = 'all';
      applyFilters();
    }

    function sortByType(list) {
      const s = list.filter(q => q.type === 'single');
      const m = list.filter(q => q.type === 'multiple');
      return [...s, ...m];
    }

    function applyFilters() {
      const sec = document.getElementById('sectionSelect').value;
      const type = document.getElementById('typeSelect').value;
      const status = document.getElementById('statusSelect').value;
      const query = document.getElementById('searchInput').value.trim().toLowerCase();

      let baseList = [];
      if (sec === 'mock80') {
        if (currentQuestions.length !== 80 || !currentQuestions.some(q => q)) {
          // Generate new random 80: 60 single choice first, 20 multiple choice second
          const sPool = ALL_DATA.filter(q => q.type === 'single');
          const mPool = ALL_DATA.filter(q => q.type === 'multiple');
          const sPicked = [...sPool].sort(() => Math.random() - 0.5).slice(0, 60);
          const mPicked = [...mPool].sort(() => Math.random() - 0.5).slice(0, 20);
          currentQuestions = [...sPicked, ...mPicked];
        }
        baseList = currentQuestions;
      } else {
        baseList = sortByType(ALL_DATA.filter(q => (sec === 'all' || q.sectionId === sec)));
        currentQuestions = baseList;
      }

      const displayList = currentQuestions.filter(q => {
        if (type !== 'all' && q.type !== type) return false;
        
        const userAns = (userAnswers[q.id] || []).sort().join('');
        const realAns = [...q.answers].sort().join('');
        const isAns = userAns.length > 0;
        const isCorrect = userAns === realAns;

        if (status === 'unanswered' && isAns) return false;
        if (status === 'answered' && !isAns) return false;
        if (status === 'wrong' && (!isSubmitted || !isAns || isCorrect)) return false;
        if (status === 'correct' && (!isSubmitted || !isCorrect)) return false;

        if (query && !q.question.toLowerCase().includes(query) && !q.options.some(o => o.text.toLowerCase().includes(query))) return false;
        return true;
      });

      renderQuestions(displayList);
      renderNavigator();
      updateAnsweredCount();
    }

    function renderQuestions(displayList = currentQuestions) {
      const container = document.getElementById('questionsContainer');
      container.innerHTML = '';

      if (displayList.length === 0) {
        container.innerHTML = '<div style="background:#fff; padding:40px; text-align:center; border-radius:12px; border:1px solid #e2e8f0; color:#64748b;">Không có câu hỏi nào phù hợp với bộ lọc hiện tại.</div>';
        return;
      }

      displayList.forEach((q, idx) => {
        const isFirstOfType = idx === 0 || displayList[idx - 1].type !== q.type;
        if (isFirstOfType) {
          const sectionDivider = document.createElement('div');
          sectionDivider.style.padding = '14px 18px';
          sectionDivider.style.borderRadius = '12px';
          sectionDivider.style.marginBottom = '14px';
          sectionDivider.style.display = 'flex';
          sectionDivider.style.justifyContent = 'space-between';
          sectionDivider.style.alignItems = 'center';
          sectionDivider.style.border = '1px solid';

          if (q.type === 'single') {
            sectionDivider.style.background = '#eff6ff';
            sectionDivider.style.borderColor = '#bfdbfe';
            sectionDivider.style.color = '#1e3a8a';
            sectionDivider.innerHTML = '<div><strong style="font-size:1rem; display:block;">PHẦN 1: CÂU HỎI ĐƠN CHỌN (單選題)</strong><span style="font-size:0.8rem; color:#3b82f6;">Mỗi câu chỉ chọn 1 đáp án duy nhất đúng nhất</span></div><span style="background:#dbeafe; padding:4px 10px; border-radius:8px; font-weight:700; font-size:0.8rem;">CHỌN 1 ĐÁP ÁN</span>';
          } else {
            sectionDivider.style.background = '#fffbeb';
            sectionDivider.style.borderColor = '#fde68a';
            sectionDivider.style.color = '#78350f';
            sectionDivider.style.marginTop = '24px';
            sectionDivider.innerHTML = '<div><strong style="font-size:1rem; display:block;">PHẦN 2: CÂU HỎI PHỨC CHỌN (複選題)</strong><span style="font-size:0.8rem; color:#d97706;">Mỗi câu có từ 2 đến 4 đáp án đúng. Cần chọn đủ tất cả đáp án đúng</span></div><span style="background:#fef3c7; padding:4px 10px; border-radius:8px; font-weight:700; font-size:0.8rem;">CHỌN NHIỀU ĐÁP ÁN</span>';
          }
          container.appendChild(sectionDivider);
        }

        const qCard = document.createElement('div');
        qCard.className = 'q-card';
        qCard.id = 'qcard_' + q.id;

        const isMulti = q.type === 'multiple';
        const typeBadge = isMulti ? '<span class="q-badge multi">複選題 (Chọn nhiều)</span>' : '<span class="q-badge">單選題 (Chọn 1)</span>';
        
        const userAns = (userAnswers[q.id] || []).sort().join('');
        const realAns = [...q.answers].sort().join('');
        const isAns = userAns.length > 0;
        const isCorrect = userAns === realAns;

        let statusBadge = '';
        if (isSubmitted && isAns) {
          statusBadge = isCorrect 
            ? '<span style="background:#dcfce7; color:#15803d; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.75rem; margin-left:8px;">✓ ĐÚNG</span>'
            : '<span style="background:#fee2e2; color:#b91c1c; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.75rem; margin-left:8px;">⚠️ CHƯA ĐÚNG</span>';
        }

        let optionsHtml = '';
        q.options.forEach((opt, optIdx) => {
          const optLabels = ['A', 'B', 'C', 'D'];
          const isSelected = (userAnswers[q.id] || []).includes(opt.id);
          let extraClass = isSelected ? 'selected' : '';

          if (isSubmitted) {
            const isCorrectAnswer = q.answers.includes(opt.id);
            if (isCorrectAnswer) extraClass += ' correct';
            else if (isSelected && !isCorrectAnswer) extraClass += ' wrong';
          }

          const optViHtml = (opt.textVi && opt.textVi !== opt.text)
            ? \`<div style="font-size:0.82rem; color:#475569; font-weight:400; margin-top:3px;">↳ \\\\\${opt.textVi}</div>\`
            : '';

          optionsHtml += \`
            <div class="opt-label \\\${extraClass}" onclick="selectOption('\\\\\${q.id}', '\\\\\${opt.id}', \\\\\${isMulti})">
              <span class="opt-index">\\\\\${optLabels[optIdx]}</span>
              <div style="flex:1;">
                <div style="font-weight:600; color:#0f172a;">\\\\\${opt.text}</div>
                \\\\\${optViHtml}
              </div>
            </div>
          \`;
        });

        const questionViHtml = q.questionVi 
          ? \`<div style="margin-top:8px; font-size:0.88rem; font-weight:400; color:#1e293b; background:#f0f9ff; padding:8px 12px; border-radius:8px; border:1px solid #bae6fd; line-height:1.5;"><strong style="color:#0284c7; font-size:0.75rem; text-transform:uppercase; margin-right:6px; background:#e0f2fe; padding:2px 6px; border-radius:4px;">Dịch tiếng Việt</strong>\\\\\${q.questionVi}</div>\`
          : '';

        qCard.innerHTML = \`
          <div class="q-header">
            <div>
              <span class="q-num">Câu \\\\\${idx + 1} (\\\\\${q.sectionName.split('：')[1]} - #\\\\\${q.number})</span>
              \\\\\${typeBadge}
              \\\\\${statusBadge}
            </div>
          </div>
          <div class="q-text">
            <div style="font-weight:700; color:#0f172a;">\\\\\${q.question}</div>
            \\\\\${questionViHtml}
          </div>
          <div class="options-grid">\\\\\${optionsHtml}</div>
          <div class="explanation-box \\\\\${isSubmitted ? 'show' : ''}">
            <strong>Đáp án đúng & Giải thích:</strong><br>
            \\\\\${q.explanation ? q.explanation.replace(/\\\\n/g, '<br>') : ''}
          </div>
        \`;
        container.appendChild(qCard);
      });
    }

    function selectOption(qId, optId, isMulti) {
      if (isSubmitted) return;

      if (!userAnswers[qId]) userAnswers[qId] = [];

      if (isMulti) {
        const exists = userAnswers[qId].indexOf(optId);
        if (exists > -1) {
          userAnswers[qId].splice(exists, 1);
        } else {
          userAnswers[qId].push(optId);
        }
      } else {
        userAnswers[qId] = [optId];
      }

      applyFilters();
    }

    function renderNavigator() {
      const nav = document.getElementById('gridNavigator');
      nav.innerHTML = '';

      const singleList = currentQuestions.filter(q => q.type === 'single');
      const multiList = currentQuestions.filter(q => q.type === 'multiple');

      if (singleList.length > 0) {
        const title1 = document.createElement('div');
        title1.style.gridColumn = '1 / -1';
        title1.style.fontSize = '0.75rem';
        title1.style.fontWeight = '700';
        title1.style.color = '#2563eb';
        title1.style.background = '#eff6ff';
        title1.style.padding = '4px 8px';
        title1.style.borderRadius = '6px';
        title1.style.marginTop = '4px';
        title1.textContent = 'Phần 1: 單選題 (' + singleList.length + ' câu)';
        nav.appendChild(title1);

        currentQuestions.forEach((q, idx) => {
          if (q.type !== 'single') return;
          const btn = createNavButton(q, idx);
          nav.appendChild(btn);
        });
      }

      if (multiList.length > 0) {
        const title2 = document.createElement('div');
        title2.style.gridColumn = '1 / -1';
        title2.style.fontSize = '0.75rem';
        title2.style.fontWeight = '700';
        title2.style.color = '#b45309';
        title2.style.background = '#fef3c7';
        title2.style.padding = '4px 8px';
        title2.style.borderRadius = '6px';
        title2.style.marginTop = '8px';
        title2.textContent = 'Phần 2: 複選題 (' + multiList.length + ' câu)';
        nav.appendChild(title2);

        currentQuestions.forEach((q, idx) => {
          if (q.type !== 'multiple') return;
          const btn = createNavButton(q, idx);
          nav.appendChild(btn);
        });
      }
    }

    function createNavButton(q, idx) {
      const btn = document.createElement('button');
      btn.className = 'nav-btn';
      btn.textContent = idx + 1;
      btn.onclick = () => {
        const el = document.getElementById('qcard_' + q.id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };

      const answered = (userAnswers[q.id] || []).length > 0;
      if (isSubmitted) {
        const userAns = (userAnswers[q.id] || []).sort().join('');
        const realAns = [...q.answers].sort().join('');
        if (userAns === realAns) {
          btn.classList.add('correct');
        } else {
          btn.classList.add('wrong');
        }
      } else if (answered) {
        btn.classList.add('answered');
      }
      return btn;
    }

    function updateAnsweredCount() {
      const total = currentQuestions.length;
      let answered = 0;
      currentQuestions.forEach(q => {
        if ((userAnswers[q.id] || []).length > 0) answered++;
      });
      document.getElementById('answeredCount').textContent = answered + '/' + total;
    }

    function submitExam() {
      if (isSubmitted) return;
      if (!confirm('Bạn có chắc chắn muốn nộp bài và xem điểm số chi tiết?')) return;

      isSubmitted = true;
      if (timerInterval) clearInterval(timerInterval);

      let correctCount = 0;
      let wrongCount = 0;
      currentQuestions.forEach(q => {
        const userAns = (userAnswers[q.id] || []).sort().join('');
        const realAns = [...q.answers].sort().join('');
        if (userAns === realAns) {
          correctCount++;
        } else {
          wrongCount++;
        }
      });

      const total = currentQuestions.length;
      const score = total > 0 ? ((correctCount / total) * 100).toFixed(1) : 0;
      const isPass = parseFloat(score) >= 60.0;

      const banner = document.getElementById('resultBanner');
      banner.style.display = 'block';
      document.getElementById('scoreDisplay').textContent = score + ' / 100 Điểm';
      
      const passTag = document.getElementById('passTag');
      passTag.className = 'pass-tag ' + (isPass ? 'pass' : 'fail');
      passTag.textContent = isPass ? 'ĐẠT (及格) - Chúc mừng bạn!' : 'CHƯA ĐẠT (不及格) - Cần ôn tập thêm!';

      document.getElementById('statsText').innerHTML = 
        'Bạn đã làm đúng <strong style="color:#16a34a; font-size:1.15rem;">' + correctCount + '</strong> / ' + total + ' câu (' + ((correctCount/total)*100).toFixed(1) + '%) — Sai ' + wrongCount + ' câu.';

      applyFilters();
      banner.scrollIntoView({ behavior: 'smooth' });
    }

    function resetExam(forceNewMock = false) {
      if (!forceNewMock && !confirm('Bạn muốn làm lại từ đầu?')) return;
      userAnswers = {};
      isSubmitted = false;
      timerSeconds = 60 * 60;
      document.getElementById('resultBanner').style.display = 'none';
      document.getElementById('statusSelect').value = 'all';
      
      const sec = document.getElementById('sectionSelect').value;
      if (sec === 'mock80' || forceNewMock) {
        const sPool = ALL_DATA.filter(q => q.type === 'single');
        const mPool = ALL_DATA.filter(q => q.type === 'multiple');
        const sPicked = [...sPool].sort(() => Math.random() - 0.5).slice(0, 60);
        const mPicked = [...mPool].sort(() => Math.random() - 0.5).slice(0, 20);
        currentQuestions = [...sPicked, ...mPicked].sort(() => Math.random() - 0.5);
      } else {
        currentQuestions.sort(() => Math.random() - 0.5);
      }

      startTimer();
      applyFilters();
    }

    // Initialize
    applyFilters();
    startTimer();
  </script>
</body>
</html>
`;

fs.mkdirSync('./public', { recursive: true });
fs.writeFileSync('./public/standalone_exam.html', standaloneHtml);
console.log('Standalone single-file HTML generated successfully in public/standalone_exam.html');
