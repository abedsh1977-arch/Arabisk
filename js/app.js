// التطبيق التفاعلي لتعليم اللغة العربية مع المس نسرين - الإصدار 3.0
(() => {
  'use strict';

  const PRAISE_ITEMS = [
    { text: 'ممتاز يا بطل! 🌟', speech: 'ممتاز يا بطل!' },
    { text: 'أحسنت! المس نسرين فخورة بك! 🏆', speech: 'أحسنت! المس نسرين فخورة بك!' },
    { text: 'رائع جداً يا نجم! 🎉', speech: 'رائع جداً يا نجم!' },
    { text: 'ذكي ومبدع! ✨', speech: 'ذكي ومبدع!' },
    { text: 'إجابة صحيحة وجميلة! 👏', speech: 'إجابة صحيحة وجميلة!' },
    { text: 'بارك الله فيك يا بطل العربية! ⭐', speech: 'بارك الله فيك يا بطل العربية!' }
  ];

  const RETRY_SPEECH = 'حاول مرة أخرى يا بطل، أنت تستطيع!';

  const POS_LABELS = {
    initial: 'أول الكلمة',
    medial: 'وسط الكلمة',
    final: 'آخر الكلمة'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const state = {
    activeTab: 'harakat',
    stars: Number(localStorage.getItem('ar_teacher_stars') || 0),
    streak: Number(localStorage.getItem('ar_teacher_streak') || 0),
    harakatFilter: 'short',
    harakatLetter: 'all',
    shapeFilter: 'all',
    shapeLetter: 'all',
    lamFilter: 'all',
    currentHarakatList: [],
    currentHarakatIdx: 0,
    currentShapeList: [],
    currentShapeIdx: 0,
    currentShaddahList: [],
    currentShaddahIdx: 0,
    currentLamList: [],
    currentLamIdx: 0,
    solvedCurrent: false,
    selectedBoardLetter: LETTERS_DATA[0]
  };

  const ALL_SHAPE_EXERCISES = [];
  LETTERS_DATA.forEach(item => {
    item.exercises.forEach(ex => {
      ALL_SHAPE_EXERCISES.push({
        ...ex,
        letter: item.letter,
        letterName: item.name,
        nonConnector: item.nonConnector,
        forms: item.forms
      });
    });
  });

  const els = {
    starsCount: document.getElementById('stars-count'),
    streakCount: document.getElementById('streak-count'),
    soundBtn: document.getElementById('sound-btn'),
    resetBtn: document.getElementById('reset-btn'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    sections: {
      harakat: document.getElementById('section-harakat'),
      shapes: document.getElementById('section-shapes'),
      shaddah: document.getElementById('section-shaddah'),
      lam: document.getElementById('section-lam'),
      board: document.getElementById('section-board')
    },
    // المرحلة 1
    hFilterBtns: document.querySelectorAll('[data-hfilter]'),
    hLetterSelect: document.getElementById('harakat-letter-select'),
    hBadge: document.getElementById('h-badge'),
    hEmoji: document.getElementById('h-emoji'),
    hWordBuilder: document.getElementById('h-word-builder'),
    hOptions: document.getElementById('h-options'),
    hFeedback: document.getElementById('h-feedback'),
    hNextBtn: document.getElementById('h-next-btn'),
    hListenBtn: document.getElementById('h-listen-btn'),
    hHintBtn: document.getElementById('h-hint-btn'),
    // المرحلة 2
    sFilterBtns: document.querySelectorAll('[data-sfilter]'),
    sLetterSelect: document.getElementById('shapes-letter-select'),
    sBadge: document.getElementById('s-badge'),
    sEmoji: document.getElementById('s-emoji'),
    sWordBuilder: document.getElementById('s-word-builder'),
    sOptions: document.getElementById('s-options'),
    sFeedback: document.getElementById('s-feedback'),
    sNextBtn: document.getElementById('s-next-btn'),
    sListenBtn: document.getElementById('s-listen-btn'),
    sHintBtn: document.getElementById('s-hint-btn'),
    // المرحلة 3: الشدة
    shBadge: document.getElementById('sh-badge'),
    shEmoji: document.getElementById('sh-emoji'),
    shWordBuilder: document.getElementById('sh-word-builder'),
    shOptions: document.getElementById('sh-options'),
    shFeedback: document.getElementById('sh-feedback'),
    shNextBtn: document.getElementById('sh-next-btn'),
    shListenBtn: document.getElementById('sh-listen-btn'),
    shHintBtn: document.getElementById('sh-hint-btn'),
    shSpeakLessonBtn: document.getElementById('sh-speak-lesson-btn'),
    // المرحلة 4: اللام الشمسية والقمرية
    lFilterBtns: document.querySelectorAll('[data-lfilter]'),
    lBadge: document.getElementById('l-badge'),
    lEmoji: document.getElementById('l-emoji'),
    lWordBuilder: document.getElementById('l-word-builder'),
    lOptions: document.getElementById('l-options'),
    lFeedback: document.getElementById('l-feedback'),
    lNextBtn: document.getElementById('l-next-btn'),
    lListenBtn: document.getElementById('l-listen-btn'),
    lHintBtn: document.getElementById('l-hint-btn'),
    lSpeakLessonBtn: document.getElementById('l-speak-lesson-btn'),
    // السبورة
    boardGrid: document.getElementById('board-letters-grid'),
    boardDetail: document.getElementById('board-detail')
  };

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function updateStatsUI() {
    els.starsCount.textContent = String(state.stars);
    els.streakCount.textContent = String(state.streak);
    localStorage.setItem('ar_teacher_stars', String(state.stars));
    localStorage.setItem('ar_teacher_streak', String(state.streak));
  }

  function populateLetterSelects() {
    LETTERS_DATA.forEach(item => {
      const opt1 = document.createElement('option');
      opt1.value = item.letter;
      opt1.textContent = `حرف ${item.name} (${item.letter})`;
      els.hLetterSelect.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = item.letter;
      opt2.textContent = `حرف ${item.name} (${item.letter})`;
      els.sLetterSelect.appendChild(opt2);
    });
  }

  // ==================== تشجيع صوتي وكتابي مستمر ====================
  function celebrateCorrect(feedbackEl, detailText, spokenWord) {
    state.stars++;
    state.streak++;
    updateStatsUI();

    const isMilestone = state.streak > 0 && (state.streak % 5 === 0 || state.streak === 3);
    const praiseObj = PRAISE_ITEMS[Math.floor(Math.random() * PRAISE_ITEMS.length)];

    if (isMilestone) {
      feedbackEl.className = 'feedback-box milestone';
      feedbackEl.textContent = `🏆 واو! ${state.streak} إجابات صحيحة متتالية! المس نسرين فخورة بك جداً! (${detailText})`;
      SoundManager.playMilestone();
      launchConfetti(110);
      setTimeout(() => {
        SoundManager.speakSequence([`رائع يا بطل! ${state.streak} إجابات متتالية، المس نسرين فخورة بك!`, spokenWord]);
      }, 420);
    } else {
      feedbackEl.className = 'feedback-box success';
      feedbackEl.textContent = `${praiseObj.text} (${detailText})`;
      SoundManager.playSuccess();
      launchConfetti(70);
      setTimeout(() => {
        SoundManager.speakSequence([praiseObj.speech, spokenWord]);
      }, 380);
    }
  }

  function handleWrongAttempt(feedbackEl, message, tileRef, shakeTarget) {
    state.streak = 0;
    updateStatsUI();
    SoundManager.playError();
    if (tileRef) tileRef.classList.add('wrong-flash');
    if (shakeTarget) shakeTarget.classList.add('shake');
    feedbackEl.className = 'feedback-box error';
    feedbackEl.textContent = message;
    setTimeout(() => SoundManager.speakArabic(RETRY_SPEECH), 220);
    setTimeout(() => {
      if (tileRef) tileRef.classList.remove('wrong-flash');
      if (shakeTarget) shakeTarget.classList.remove('shake');
    }, 450);
  }

  // ==================== Confetti ====================
  const confettiCanvas = document.getElementById('confetti-canvas');
  const ctx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiAnimating = false;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function launchConfetti(count = 75) {
    const colors = ['#f97316', '#22c55e', '#facc15', '#ec4899', '#8b5cf6', '#0ea5e9'];
    confettiPieces = [];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 240,
        y: window.innerHeight / 2 - 60,
        vx: (Math.random() - 0.5) * 16,
        vy: Math.random() * -14 - 4,
        size: Math.random() * 9 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        life: 95
      });
    }
    if (!confettiAnimating) {
      confettiAnimating = true;
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter(p => p.life > 0);
    confettiPieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rot += p.vrot;
      p.life--;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    if (confettiPieces.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimating = false;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // ==================== Drag & Click ====================
  function attachDragAndClick(tileEl, value, dropSlotEl, onSelect) {
    let dragging = false;
    let moved = false;
    let ghost = null;
    let startX = 0;
    let startY = 0;

    tileEl.addEventListener('pointerdown', (e) => {
      if (state.solvedCurrent) return;
      e.preventDefault();
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      tileEl.setPointerCapture(e.pointerId);
    });

    tileEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (dist > 8 && !moved) {
        moved = true;
        ghost = document.createElement('div');
        ghost.className = 'drag-ghost';
        ghost.textContent = tileEl.textContent;
        document.body.appendChild(ghost);
      }
      if (moved && ghost && dropSlotEl) {
        ghost.style.left = `${e.clientX}px`;
        ghost.style.top = `${e.clientY}px`;
        const rect = dropSlotEl.getBoundingClientRect();
        const over = (
          e.clientX >= rect.left - 25 &&
          e.clientX <= rect.right + 25 &&
          e.clientY >= rect.top - 25 &&
          e.clientY <= rect.bottom + 25
        );
        dropSlotEl.classList.toggle('drag-over', over);
      }
    });

    function cleanup(e) {
      if (!dragging) return;
      dragging = false;
      if (dropSlotEl) dropSlotEl.classList.remove('drag-over');
      if (ghost) {
        ghost.remove();
        ghost = null;
      }
      if (!moved) {
        onSelect(value, tileEl);
      } else if (dropSlotEl) {
        const rect = dropSlotEl.getBoundingClientRect();
        const over = (
          e.clientX >= rect.left - 30 &&
          e.clientX <= rect.right + 30 &&
          e.clientY >= rect.top - 30 &&
          e.clientY <= rect.bottom + 30
        );
        if (over) onSelect(value, tileEl);
      }
    }

    tileEl.addEventListener('pointerup', cleanup);
    tileEl.addEventListener('pointercancel', cleanup);
  }

  // ==================== المرحلة 1: الحركات والمدود ====================
  function rebuildHarakatList() {
    let list = HARAKAT_EXERCISES.filter(ex => {
      const catOk = state.harakatFilter === 'all' || ex.category === state.harakatFilter;
      const letOk = state.harakatLetter === 'all' || ex.letter === state.harakatLetter;
      return catOk && letOk;
    });
    if (list.length === 0) list = [...HARAKAT_EXERCISES];
    state.currentHarakatList = shuffle(list);
    state.currentHarakatIdx = 0;
    renderHarakatExercise();
  }

  function renderHarakatExercise() {
    const ex = state.currentHarakatList[state.currentHarakatIdx];
    state.solvedCurrent = false;
    els.hBadge.textContent = `تمرين ${state.currentHarakatIdx + 1} من ${state.currentHarakatList.length} • ${ex.type}`;
    CartoonRenderer.renderInto(els.hEmoji, ex.emoji, ex.word);
    els.hFeedback.className = 'feedback-box';
    els.hFeedback.textContent = '';
    els.hNextBtn.classList.add('hidden');

    els.hWordBuilder.className = 'word-builder';
    els.hWordBuilder.replaceChildren();
    if (ex.before) {
      const spBefore = document.createElement('span');
      spBefore.textContent = ex.before;
      els.hWordBuilder.appendChild(spBefore);
    }
    const slot = document.createElement('span');
    slot.className = 'drop-slot';
    slot.textContent = '؟';
    els.hWordBuilder.appendChild(slot);
    if (ex.after) {
      const spAfter = document.createElement('span');
      spAfter.textContent = ex.after;
      els.hWordBuilder.appendChild(spAfter);
    }

    els.hOptions.replaceChildren();
    shuffle(ex.options).forEach(opt => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'drag-tile';
      tile.textContent = opt;
      attachDragAndClick(tile, opt, slot, (chosen, tileRef) => {
        if (state.solvedCurrent) return;
        if (chosen === ex.correct) {
          state.solvedCurrent = true;
          els.hWordBuilder.classList.add('solved');
          const full = document.createElement('span');
          full.textContent = ex.word;
          els.hWordBuilder.replaceChildren(full);
          tileRef.classList.add('used');
          els.hNextBtn.classList.remove('hidden');
          celebrateCorrect(els.hFeedback, `${ex.word} — ${ex.type}`, ex.word);
        } else {
          handleWrongAttempt(els.hFeedback, 'حاول مرة أخرى يا بطل! 💪 استمع للكلمة أو استخدم التلميح', tileRef, slot);
        }
      });
      els.hOptions.appendChild(tile);
    });
  }

  // ==================== المرحلة 2: أشكال الحروف ====================
  function rebuildShapeList() {
    let list = ALL_SHAPE_EXERCISES.filter(ex => {
      const posOk = state.shapeFilter === 'all' || ex.pos === state.shapeFilter;
      const letOk = state.shapeLetter === 'all' || ex.letter === state.shapeLetter;
      return posOk && letOk;
    });
    if (list.length === 0) list = [...ALL_SHAPE_EXERCISES];
    state.currentShapeList = shuffle(list);
    state.currentShapeIdx = 0;
    renderShapeExercise();
  }

  function buildShapeOptions(ex) {
    const set = new Set([ex.forms.isolated, ex.forms.initial, ex.forms.medial, ex.forms.final]);
    if (ex.nonConnector) {
      set.add(ex.letter + 'ـ');
      set.add('ـ' + ex.letter + 'ـ');
    }
    return shuffle(Array.from(set));
  }

  function renderShapeExercise() {
    const ex = state.currentShapeList[state.currentShapeIdx];
    state.solvedCurrent = false;
    els.sBadge.textContent = `تمرين ${state.currentShapeIdx + 1} من ${state.currentShapeList.length} • حرف ${ex.letterName} (${POS_LABELS[ex.pos]})`;
    CartoonRenderer.renderInto(els.sEmoji, ex.emoji, ex.word);
    els.sFeedback.className = 'feedback-box';
    els.sFeedback.textContent = '';
    els.sNextBtn.classList.add('hidden');

    els.sWordBuilder.className = 'word-builder';
    els.sWordBuilder.replaceChildren();
    if (ex.before) {
      const spBefore = document.createElement('span');
      spBefore.textContent = ex.before;
      els.sWordBuilder.appendChild(spBefore);
    }
    const slot = document.createElement('span');
    slot.className = 'drop-slot';
    slot.textContent = '؟';
    els.sWordBuilder.appendChild(slot);
    if (ex.after) {
      const spAfter = document.createElement('span');
      spAfter.textContent = ex.after;
      els.sWordBuilder.appendChild(spAfter);
    }

    els.sOptions.replaceChildren();
    buildShapeOptions(ex).forEach(opt => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'drag-tile';
      tile.textContent = opt;
      attachDragAndClick(tile, opt, slot, (chosen, tileRef) => {
        if (state.solvedCurrent) return;
        if (chosen === ex.correctForm) {
          state.solvedCurrent = true;
          els.sWordBuilder.classList.add('solved');
          const full = document.createElement('span');
          full.textContent = ex.word;
          els.sWordBuilder.replaceChildren(full);
          tileRef.classList.add('used');
          els.sNextBtn.classList.remove('hidden');
          celebrateCorrect(els.sFeedback, `${ex.word} — ${POS_LABELS[ex.pos]}`, ex.word);
        } else {
          const msg = ex.nonConnector
            ? 'تذكر! هذا حرف رافس لا يتصل بما بعده 💪 حاول مرة أخرى'
            : 'انظر جيداً لمكان الحرف واتصاله بما قبله وبعده 💪 حاول مرة أخرى';
          handleWrongAttempt(els.sFeedback, msg, tileRef, slot);
        }
      });
      els.sOptions.appendChild(tile);
    });
  }

  // ==================== المرحلة 3: الشدّة ====================
  function rebuildShaddahList() {
    state.currentShaddahList = shuffle(SHADDAH_EXERCISES);
    state.currentShaddahIdx = 0;
    renderShaddahExercise();
  }

  function renderShaddahExercise() {
    const ex = state.currentShaddahList[state.currentShaddahIdx];
    state.solvedCurrent = false;
    els.shBadge.textContent = `تمرين ${state.currentShaddahIdx + 1} من ${state.currentShaddahList.length} • الحرف المشدّد (${ex.breakdown})`;
    CartoonRenderer.renderInto(els.shEmoji, ex.emoji, ex.word);
    els.shFeedback.className = 'feedback-box';
    els.shFeedback.textContent = '';
    els.shNextBtn.classList.add('hidden');

    els.shWordBuilder.className = 'word-builder';
    els.shWordBuilder.replaceChildren();
    if (ex.before) {
      const spBefore = document.createElement('span');
      spBefore.textContent = ex.before;
      els.shWordBuilder.appendChild(spBefore);
    }
    const slot = document.createElement('span');
    slot.className = 'drop-slot';
    slot.textContent = '؟';
    els.shWordBuilder.appendChild(slot);
    if (ex.after) {
      const spAfter = document.createElement('span');
      spAfter.textContent = ex.after;
      els.shWordBuilder.appendChild(spAfter);
    }

    els.shOptions.replaceChildren();
    shuffle(ex.options).forEach(opt => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'drag-tile';
      tile.textContent = opt;
      attachDragAndClick(tile, opt, slot, (chosen, tileRef) => {
        if (state.solvedCurrent) return;
        if (chosen === ex.correct) {
          state.solvedCurrent = true;
          els.shWordBuilder.classList.add('solved');
          const full = document.createElement('span');
          full.textContent = ex.word;
          els.shWordBuilder.replaceChildren(full);
          tileRef.classList.add('used');
          els.shNextBtn.classList.remove('hidden');
          celebrateCorrect(els.shFeedback, `${ex.word} (${ex.breakdown})`, ex.word);
        } else {
          handleWrongAttempt(els.shFeedback, 'استمع جيداً! أين الحرف الذي عليه شدّة (ـّ)؟ 💪 حاول مرة أخرى', tileRef, slot);
        }
      });
      els.shOptions.appendChild(tile);
    });
  }

  // ==================== المرحلة 4: اللام الشمسية والقمرية ====================
  function rebuildLamList() {
    let list = LAM_EXERCISES.filter(ex => state.lamFilter === 'all' || ex.type === state.lamFilter);
    if (list.length === 0) list = [...LAM_EXERCISES];
    state.currentLamList = shuffle(list);
    state.currentLamIdx = 0;
    renderLamExercise();
  }

  function renderLamExercise() {
    const ex = state.currentLamList[state.currentLamIdx];
    state.solvedCurrent = false;
    els.lBadge.textContent = `تمرين ${state.currentLamIdx + 1} من ${state.currentLamList.length} • اختر نوع اللام`;
    CartoonRenderer.renderInto(els.lEmoji, ex.emoji, ex.word);
    els.lFeedback.className = 'feedback-box';
    els.lFeedback.textContent = '';
    els.lNextBtn.classList.add('hidden');

    els.lWordBuilder.className = 'word-builder';
    const wordSpan = document.createElement('span');
    wordSpan.textContent = ex.word;
    els.lWordBuilder.replaceChildren(wordSpan);

    els.lOptions.replaceChildren();
    const choices = [
      { value: 'shamsiyya', label: '☀️ لام شمسية' },
      { value: 'qamariyya', label: '🌙 لام قمرية' }
    ];

    choices.forEach(ch => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'drag-tile lam-choice';
      tile.textContent = ch.label;
      attachDragAndClick(tile, ch.value, els.lWordBuilder, (chosen, tileRef) => {
        if (state.solvedCurrent) return;
        if (chosen === ex.type) {
          state.solvedCurrent = true;
          els.lWordBuilder.classList.add('solved');
          tileRef.classList.add('used');
          els.lNextBtn.classList.remove('hidden');
          const typeAr = ex.type === 'shamsiyya' ? 'لام شمسية ☀️ (تُكتب ولا تُنطق)' : 'لام قمرية 🌙 (تُكتب وتُنطق)';
          celebrateCorrect(els.lFeedback, `${ex.word} — ${typeAr}`, ex.word);
        } else {
          const msg = ex.type === 'shamsiyya'
            ? 'انتبه يا بطل! هل نطقنا اللام أم أن الحرف بعدها مشدّد؟ 💪 حاول مرة أخرى'
            : 'انتبه يا بطل! استمع لصوت اللام الساكنة الواضحة (الْـ) 💪 حاول مرة أخرى';
          handleWrongAttempt(els.lFeedback, msg, tileRef, els.lWordBuilder);
        }
      });
      els.lOptions.appendChild(tile);
    });
  }

  // ==================== سبورة المس نسرين ====================
  function renderBoard() {
    els.boardGrid.replaceChildren();
    LETTERS_DATA.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-chip' + (state.selectedBoardLetter.id === item.id ? ' active' : '');
      btn.textContent = item.letter;
      btn.addEventListener('click', () => {
        SoundManager.playClick();
        state.selectedBoardLetter = item;
        renderBoard();
        SoundManager.speakArabic(`حرف ${item.name}`);
      });
      els.boardGrid.appendChild(btn);
    });

    const L = state.selectedBoardLetter;
    const base = L.letter;
    const sounds = [
      { text: base + 'َ', label: 'فتحة (قصير)', isMadd: false },
      { text: base + 'ُ', label: 'ضمة (قصير)', isMadd: false },
      { text: base + 'ِ', label: 'كسرة (قصير)', isMadd: false },
      { text: base + 'ْ', label: 'سكون', isMadd: false },
      { text: base + 'َّ', label: 'شدّة وفتحة', isMadd: false },
      { text: base === 'أ' ? 'آ' : base + 'َا', label: 'مد بالألف (طويل)', isMadd: true },
      { text: base + 'ُو', label: 'مد بالواو (طويل)', isMadd: true },
      { text: base + 'ِي', label: 'مد بالياء (طويل)', isMadd: true }
    ];

    els.boardDetail.innerHTML = `
      <div class="detail-header">
        <h2 class="detail-title">حرف ${escapeHtml(L.name)} (${escapeHtml(L.letter)}) ${L.nonConnector ? '• حرف رافس' : ''}</h2>
        <button type="button" class="action-chip" id="board-speak-btn">🔊 نطق الحرف</button>
      </div>
      <div class="forms-row">
        <div class="form-box"><div class="big-char">${escapeHtml(L.forms.isolated)}</div><div class="label">منفصل</div></div>
        <div class="form-box"><div class="big-char">${escapeHtml(L.forms.initial)}</div><div class="label">أول الكلمة</div></div>
        <div class="form-box"><div class="big-char">${escapeHtml(L.forms.medial)}</div><div class="label">وسط الكلمة</div></div>
        <div class="form-box"><div class="big-char">${escapeHtml(L.forms.final)}</div><div class="label">آخر الكلمة</div></div>
      </div>
      <h3 class="board-subtitle">اضغط على أي صوت للاستماع والمقارنة بين الحركة والشدة والمد:</h3>
      <div class="sounds-grid" id="board-sounds"></div>
    `;

    const speakBtn = document.getElementById('board-speak-btn');
    if (speakBtn) speakBtn.addEventListener('click', () => SoundManager.speakArabic(`حرف ${L.name}`));

    const soundsEl = document.getElementById('board-sounds');
    sounds.forEach(s => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sound-card' + (s.isMadd ? ' madd' : '');
      const big = document.createElement('div');
      big.className = 'big-sound';
      big.textContent = s.text;
      const lbl = document.createElement('div');
      lbl.className = 'sound-label';
      lbl.textContent = s.label;
      card.append(big, lbl);
      card.addEventListener('click', () => {
        SoundManager.playClick();
        SoundManager.speakArabic(s.text);
      });
      soundsEl.appendChild(card);
    });
  }

  // ==================== أحداث الواجهة ====================
  els.tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      const target = btn.dataset.tab;
      state.activeTab = target;
      els.tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === target));
      Object.keys(els.sections).forEach(key => {
        els.sections[key].classList.toggle('hidden', key !== target);
      });
    });
  });

  // أزرار النطق التفاعلي داخل بطاقات الشرح
  document.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      SoundManager.speakArabic(btn.dataset.speak);
    });
  });

  // المرحلة 1
  els.hFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      state.harakatFilter = btn.dataset.hfilter;
      els.hFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
      rebuildHarakatList();
    });
  });
  els.hLetterSelect.addEventListener('change', () => {
    state.harakatLetter = els.hLetterSelect.value;
    rebuildHarakatList();
  });
  els.hNextBtn.addEventListener('click', () => {
    SoundManager.playClick();
    state.currentHarakatIdx = (state.currentHarakatIdx + 1) % state.currentHarakatList.length;
    renderHarakatExercise();
  });
  els.hListenBtn.addEventListener('click', () => SoundManager.speakArabic(state.currentHarakatList[state.currentHarakatIdx].word));
  els.hHintBtn.addEventListener('click', () => {
    els.hFeedback.className = 'feedback-box hint';
    els.hFeedback.textContent = `💡 تلميح: ${state.currentHarakatList[state.currentHarakatIdx].hint}`;
  });

  // المرحلة 2
  els.sFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      state.shapeFilter = btn.dataset.sfilter;
      els.sFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
      rebuildShapeList();
    });
  });
  els.sLetterSelect.addEventListener('change', () => {
    state.shapeLetter = els.sLetterSelect.value;
    rebuildShapeList();
  });
  els.sNextBtn.addEventListener('click', () => {
    SoundManager.playClick();
    state.currentShapeIdx = (state.currentShapeIdx + 1) % state.currentShapeList.length;
    renderShapeExercise();
  });
  els.sListenBtn.addEventListener('click', () => SoundManager.speakArabic(state.currentShapeList[state.currentShapeIdx].word));
  els.sHintBtn.addEventListener('click', () => {
    els.sFeedback.className = 'feedback-box hint';
    els.sFeedback.textContent = `💡 تلميح: ${state.currentShapeList[state.currentShapeIdx].hint}`;
  });

  // المرحلة 3: الشدة
  els.shNextBtn.addEventListener('click', () => {
    SoundManager.playClick();
    state.currentShaddahIdx = (state.currentShaddahIdx + 1) % state.currentShaddahList.length;
    renderShaddahExercise();
  });
  els.shListenBtn.addEventListener('click', () => SoundManager.speakArabic(state.currentShaddahList[state.currentShaddahIdx].word));
  els.shHintBtn.addEventListener('click', () => {
    els.shFeedback.className = 'feedback-box hint';
    els.shFeedback.textContent = `💡 تلميح: ${state.currentShaddahList[state.currentShaddahIdx].hint}`;
  });
  els.shSpeakLessonBtn.addEventListener('click', () => {
    SoundManager.speakArabic('الشدة تعني أن الحرف مكرر مرتين، الأول ساكن والثاني متحرك، فندمجهما معاً ونشد عليه في النطق، مثل قِطَّة وتُفَّاح');
  });

  // المرحلة 4: اللام الشمسية والقمرية
  els.lFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      state.lamFilter = btn.dataset.lfilter;
      els.lFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
      rebuildLamList();
    });
  });
  els.lNextBtn.addEventListener('click', () => {
    SoundManager.playClick();
    state.currentLamIdx = (state.currentLamIdx + 1) % state.currentLamList.length;
    renderLamExercise();
  });
  els.lListenBtn.addEventListener('click', () => SoundManager.speakArabic(state.currentLamList[state.currentLamIdx].word));
  els.lHintBtn.addEventListener('click', () => {
    els.lFeedback.className = 'feedback-box hint';
    els.lFeedback.textContent = `💡 تلميح: ${state.currentLamList[state.currentLamIdx].hint}`;
  });
  els.lSpeakLessonBtn.addEventListener('click', () => {
    SoundManager.speakArabic('اللام الشمسية تُكتب ولا تُنطق والحرف بعدها مشدد مثل الشَّمس. واللام القمرية تُكتب وتُنطق وعليها سكون مثل الْقمر');
  });

  // الصوت والتصفير
  els.soundBtn.addEventListener('click', () => {
    const on = SoundManager.toggle();
    els.soundBtn.textContent = on ? '🔊' : '🔇';
    els.soundBtn.title = on ? 'كتم الصوت' : 'تشغيل الصوت';
  });

  els.resetBtn.addEventListener('click', () => {
    if (confirm('هل تريد تصفير النجوم والبدء مع طالب جديد؟')) {
      state.stars = 0;
      state.streak = 0;
      updateStatsUI();
      rebuildHarakatList();
      rebuildShapeList();
      rebuildShaddahList();
      rebuildLamList();
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js?v=3.0').catch(() => {});
    });
  }

  populateLetterSelects();
  updateStatsUI();
  rebuildHarakatList();
  rebuildShapeList();
  rebuildShaddahList();
  rebuildLamList();
  renderBoard();
})();
