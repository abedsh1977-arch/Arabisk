// التطبيق التفاعلي لتعليم اللغة العربية - الحركات والمدود وأشكال الحروف
(() => {
  const PRAISE_MESSAGES = [
    'ممتاز! 🌟',
    'أحسنت يا بطل! 🏆',
    'رائع جداً! 🎉',
    'ذكي ومبدع! ✨',
    'إجابة صحيحة! 👏',
    'أبدعت يا نجم! ⭐',
    'بارك الله فيك! 🎊'
  ];

  const POS_LABELS = {
    initial: 'أول الكلمة',
    medial: 'وسط الكلمة',
    final: 'آخر الكلمة'
  };

  // الحالة العامة
  const state = {
    activeTab: 'harakat', // 'harakat' | 'shapes' | 'board'
    stars: Number(localStorage.getItem('ar_teacher_stars') || 0),
    streak: Number(localStorage.getItem('ar_teacher_streak') || 0),
    harakatFilter: 'all', // 'all' | 'short' | 'long' | 'contrast'
    harakatLetter: 'all',
    shapeFilter: 'all', // 'all' | 'initial' | 'medial' | 'final'
    shapeLetter: 'all',
    currentHarakatList: [],
    currentHarakatIdx: 0,
    currentShapeList: [],
    currentShapeIdx: 0,
    solvedCurrent: false,
    selectedBoardLetter: LETTERS_DATA[0]
  };

  // بناء قائمة تمارين أشكال الحروف المسطحة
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

  // عناصر DOM
  const els = {
    starsCount: document.getElementById('stars-count'),
    streakCount: document.getElementById('streak-count'),
    soundBtn: document.getElementById('sound-btn'),
    resetBtn: document.getElementById('reset-btn'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    secHarakat: document.getElementById('section-harakat'),
    secShapes: document.getElementById('section-shapes'),
    secBoard: document.getElementById('section-board'),
    // الحركات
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
    // أشكال الحروف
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
    els.starsCount.textContent = state.stars;
    els.streakCount.textContent = state.streak;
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

  // ==================== مؤثرات الاحتفال (Confetti) ====================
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

  function launchConfetti() {
    const colors = ['#2563eb', '#16a34a', '#f59e0b', '#ec4899', '#7c3aed', '#06b6d4'];
    confettiPieces = [];
    for (let i = 0; i < 70; i++) {
      confettiPieces.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
        y: window.innerHeight / 2 - 60,
        vx: (Math.random() - 0.5) * 14,
        vy: Math.random() * -12 - 4,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        life: 90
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

  // ==================== نظام السحب والإفلات باللمس والفأرة + النقر ====================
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
        ghost.textContent = value;
        document.body.appendChild(ghost);
      }
      if (moved && ghost) {
        ghost.style.left = e.clientX + 'px';
        ghost.style.top = e.clientY + 'px';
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
      dropSlotEl.classList.remove('drag-over');
      if (ghost) {
        ghost.remove();
        ghost = null;
      }
      if (!moved) {
        // نقر مباشر (سهل جداً للأطفال على الجوال والتابلت)
        onSelect(value, tileEl);
      } else {
        const rect = dropSlotEl.getBoundingClientRect();
        const over = (
          e.clientX >= rect.left - 30 &&
          e.clientX <= rect.right + 30 &&
          e.clientY >= rect.top - 30 &&
          e.clientY <= rect.bottom + 30
        );
        if (over) {
          onSelect(value, tileEl);
        }
      }
    }

    tileEl.addEventListener('pointerup', cleanup);
    tileEl.addEventListener('pointercancel', cleanup);
  }

  // ==================== القسم 1: الحركات والمدود ====================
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
    els.hEmoji.textContent = ex.emoji;
    els.hFeedback.className = 'feedback-box';
    els.hFeedback.textContent = '';
    els.hNextBtn.classList.add('hidden');

    // بناء الكلمة مع الفراغ
    els.hWordBuilder.className = 'word-builder';
    els.hWordBuilder.innerHTML = '';
    if (ex.before) {
      const spBefore = document.createElement('span');
      spBefore.className = 'word-part';
      spBefore.textContent = ex.before;
      els.hWordBuilder.appendChild(spBefore);
    }
    const slot = document.createElement('span');
    slot.className = 'drop-slot';
    slot.id = 'h-drop-slot';
    slot.textContent = '؟';
    els.hWordBuilder.appendChild(slot);

    if (ex.after) {
      const spAfter = document.createElement('span');
      spAfter.className = 'word-part';
      spAfter.textContent = ex.after;
      els.hWordBuilder.appendChild(spAfter);
    }

    // الخيارات
    els.hOptions.innerHTML = '';
    const shuffledOptions = shuffle(ex.options);
    shuffledOptions.forEach(opt => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'drag-tile';
      tile.textContent = opt;
      attachDragAndClick(tile, opt, slot, (chosen, tileRef) => {
        checkHarakatAnswer(chosen, ex, slot, tileRef);
      });
      els.hOptions.appendChild(tile);
    });
  }

  function checkHarakatAnswer(chosen, ex, slot, tileRef) {
    if (state.solvedCurrent) return;
    if (chosen === ex.correct) {
      state.solvedCurrent = true;
      state.stars++;
      state.streak++;
      updateStatsUI();

      // إظهار الكلمة كاملة
      els.hWordBuilder.classList.add('solved');
      els.hWordBuilder.innerHTML = `<span class="word-part">${ex.word}</span>`;
      tileRef.classList.add('used');

      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      els.hFeedback.className = 'feedback-box success';
      els.hFeedback.textContent = `${praise} (${ex.word} — ${ex.type})`;
      els.hNextBtn.classList.remove('hidden');

      SoundManager.playSuccess();
      launchConfetti();
      setTimeout(() => SoundManager.speakArabic(ex.word), 450);
    } else {
      state.streak = 0;
      updateStatsUI();
      SoundManager.playError();
      tileRef.classList.add('wrong-flash');
      slot.classList.add('shake');
      els.hFeedback.className = 'feedback-box error';
      els.hFeedback.textContent = 'حاول مرة أخرى يا بطل! 💪 استمع للكلمة أو استخدم التلميح';
      setTimeout(() => {
        tileRef.classList.remove('wrong-flash');
        slot.classList.remove('shake');
      }, 450);
    }
  }

  // ==================== القسم 2: أشكال الحروف ====================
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
    // نعرض أشكال الحرف المختلفة بحيث لا تتكرر بصرياً، مع إضافة شكل مضلل منطقي للحروف الرافسة
    const set = new Set([
      ex.forms.isolated,
      ex.forms.initial,
      ex.forms.medial,
      ex.forms.final
    ]);
    if (ex.nonConnector) {
      // الحروف الرافسة لها شكلان فقط (منفصل ومتصل بما قبله)، نضيف خيارات تعليمية لتدريب الطالب على عدم وصلها بما بعدها
      set.add(ex.letter + 'ـ');
      set.add('ـ' + ex.letter + 'ـ');
    }
    return shuffle(Array.from(set));
  }

  function renderShapeExercise() {
    const ex = state.currentShapeList[state.currentShapeIdx];
    state.solvedCurrent = false;
    els.sBadge.textContent = `تمرين ${state.currentShapeIdx + 1} من ${state.currentShapeList.length} • حرف ${ex.letterName} (${POS_LABELS[ex.pos]})`;
    els.sEmoji.textContent = ex.emoji;
    els.sFeedback.className = 'feedback-box';
    els.sFeedback.textContent = '';
    els.sNextBtn.classList.add('hidden');

    els.sWordBuilder.className = 'word-builder';
    els.sWordBuilder.innerHTML = '';
    if (ex.before) {
      const spBefore = document.createElement('span');
      spBefore.className = 'word-part';
      spBefore.textContent = ex.before;
      els.sWordBuilder.appendChild(spBefore);
    }
    const slot = document.createElement('span');
    slot.className = 'drop-slot';
    slot.id = 's-drop-slot';
    slot.textContent = '؟';
    els.sWordBuilder.appendChild(slot);

    if (ex.after) {
      const spAfter = document.createElement('span');
      spAfter.className = 'word-part';
      spAfter.textContent = ex.after;
      els.sWordBuilder.appendChild(spAfter);
    }

    els.sOptions.innerHTML = '';
    const options = buildShapeOptions(ex);
    options.forEach(opt => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'drag-tile';
      tile.textContent = opt;
      attachDragAndClick(tile, opt, slot, (chosen, tileRef) => {
        checkShapeAnswer(chosen, ex, slot, tileRef);
      });
      els.sOptions.appendChild(tile);
    });
  }

  function checkShapeAnswer(chosen, ex, slot, tileRef) {
    if (state.solvedCurrent) return;
    if (chosen === ex.correctForm) {
      state.solvedCurrent = true;
      state.stars++;
      state.streak++;
      updateStatsUI();

      els.sWordBuilder.classList.add('solved');
      els.sWordBuilder.innerHTML = `<span class="word-part">${ex.word}</span>`;
      tileRef.classList.add('used');

      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      els.sFeedback.className = 'feedback-box success';
      els.sFeedback.textContent = `${praise} (${ex.word} — ${POS_LABELS[ex.pos]})`;
      els.sNextBtn.classList.remove('hidden');

      SoundManager.playSuccess();
      launchConfetti();
      setTimeout(() => SoundManager.speakArabic(ex.word), 450);
    } else {
      state.streak = 0;
      updateStatsUI();
      SoundManager.playError();
      tileRef.classList.add('wrong-flash');
      slot.classList.add('shake');
      els.sFeedback.className = 'feedback-box error';
      els.sFeedback.textContent = ex.nonConnector
        ? 'تذكر! هذا حرف رافس لا يتصل بما بعده 💪 حاول مرة أخرى'
        : 'انظر جيداً لمكان الحرف واتصاله بما قبله وبعده 💪 حاول مرة أخرى';
      setTimeout(() => {
        tileRef.classList.remove('wrong-flash');
        slot.classList.remove('shake');
      }, 450);
    }
  }

  // ==================== القسم 3: سبورة الحروف للمعلم ====================
  function renderBoard() {
    els.boardGrid.innerHTML = '';
    LETTERS_DATA.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-chip' + (state.selectedBoardLetter.id === item.id ? ' active' : '');
      btn.textContent = item.letter;
      btn.addEventListener('click', () => {
        SoundManager.playClick();
        state.selectedBoardLetter = item;
        renderBoard();
        SoundManager.speakArabic(item.name);
      });
      els.boardGrid.appendChild(btn);
    });

    const L = state.selectedBoardLetter;
    const base = L.letter;
    const initBase = L.nonConnector ? base : base + 'ـ';
    const sounds = [
      { text: base + 'َ', label: 'فتحة (قصير)', isMadd: false },
      { text: base + 'ُ', label: 'ضمة (قصير)', isMadd: false },
      { text: base + 'ِ', label: 'كسرة (قصير)', isMadd: false },
      { text: base + 'ْ', label: 'سكون', isMadd: false },
      { text: base === 'أ' ? 'آ' : (L.nonConnector ? base + 'َا' : base + 'َا'), label: 'مد بالألف (طويل)', isMadd: true },
      { text: base + 'ُو', label: 'مد بالواو (طويل)', isMadd: true },
      { text: base + 'ِي', label: 'مد بالياء (طويل)', isMadd: true }
    ];

    els.boardDetail.innerHTML = `
      <div class="detail-header">
        <h2 class="detail-title">حرف ${L.name} (${L.letter}) ${L.nonConnector ? '• حرف رافس' : ''}</h2>
        <button type="button" class="action-chip" id="board-speak-btn">🔊 نطق الحرف</button>
      </div>
      <div class="forms-row">
        <div class="form-box"><div class="big-char">${L.forms.isolated}</div><div class="label">منفصل</div></div>
        <div class="form-box"><div class="big-char">${L.forms.initial}</div><div class="label">أول الكلمة</div></div>
        <div class="form-box"><div class="big-char">${L.forms.medial}</div><div class="label">وسط الكلمة</div></div>
        <div class="form-box"><div class="big-char">${L.forms.final}</div><div class="label">آخر الكلمة</div></div>
      </div>
      <h3 style="margin:0 0 10px; font-size:1.05rem; color:#475569;">اضغط على أي صوت للاستماع والمقارنة بين الحركة والمد:</h3>
      <div class="sounds-grid" id="board-sounds"></div>
    `;

    document.getElementById('board-speak-btn').addEventListener('click', () => {
      SoundManager.speakArabic(`حرف ${L.name}`);
    });

    const soundsEl = document.getElementById('board-sounds');
    sounds.forEach(s => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sound-card' + (s.isMadd ? ' madd' : '');
      card.innerHTML = `<div class="big-sound">${s.text}</div><div class="sound-label">${s.label}</div>`;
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
      els.secHarakat.classList.toggle('hidden', target !== 'harakat');
      els.secShapes.classList.toggle('hidden', target !== 'shapes');
      els.secBoard.classList.toggle('hidden', target !== 'board');
    });
  });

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

  els.hListenBtn.addEventListener('click', () => {
    const ex = state.currentHarakatList[state.currentHarakatIdx];
    SoundManager.speakArabic(ex.word);
  });

  els.hHintBtn.addEventListener('click', () => {
    const ex = state.currentHarakatList[state.currentHarakatIdx];
    els.hFeedback.className = 'feedback-box hint';
    els.hFeedback.textContent = `💡 تلميح: ${ex.hint}`;
  });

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

  els.sListenBtn.addEventListener('click', () => {
    const ex = state.currentShapeList[state.currentShapeIdx];
    SoundManager.speakArabic(ex.word);
  });

  els.sHintBtn.addEventListener('click', () => {
    const ex = state.currentShapeList[state.currentShapeIdx];
    els.sFeedback.className = 'feedback-box hint';
    els.sFeedback.textContent = `💡 تلميح: ${ex.hint}`;
  });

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
    }
  });

  // التهيئة
  populateLetterSelects();
  updateStatsUI();
  rebuildHarakatList();
  rebuildShapeList();
  renderBoard();
})();
