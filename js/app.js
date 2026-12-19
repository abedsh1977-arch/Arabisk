// تطبيق تعلم العربية مع المس نسرين - الإصدار 4.0
(() => {
  'use strict';

  const STORAGE_PROFILES_KEY = 'nisreen_ar_profiles_v4';
  const STORAGE_ACTIVE_KEY = 'nisreen_ar_active_student_v4';

  const PRAISE_TEMPLATES = [
    { key: 'praise-1', make: (n) => ({ text: `أحسنت يا ${n}! 🌟`, speech: `أحسنت يا ${n}!` }) },
    { key: 'praise-2', make: (n) => ({ text: `ممتاز يا ${n}! المس نسرين فخورة بك! 🏆`, speech: `ممتاز يا ${n}! المس نسرين فخورة بك!` }) },
    { key: 'praise-3', make: (n) => ({ text: `رائع جداً يا ${n}! 🎉`, speech: `رائع جداً يا ${n}!` }) },
    { key: 'praise-1', make: (n) => ({ text: `ذكي ومبدع يا ${n}! ✨`, speech: `ذكي ومبدع يا ${n}!` }) },
    { key: 'praise-2', make: (n) => ({ text: `إجابة صحيحة وجميلة يا ${n}! 👏`, speech: `إجابة صحيحة وجميلة يا ${n}!` }) },
    { key: 'praise-3', make: (n) => ({ text: `بارك الله فيك يا ${n}! ⭐`, speech: `بارك الله فيك يا ${n}!` }) }
  ];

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

  function loadProfiles() {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILES_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveProfiles(profiles) {
    try {
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
    } catch (e) {}
  }

  const state = {
    profiles: loadProfiles(),
    studentName: localStorage.getItem(STORAGE_ACTIVE_KEY) || '',
    activeTab: 'harakat',
    stars: 0,
    streak: 0,
    harakatFilter: 'short',
    harakatLetter: 'all',
    shapeFilter: 'all',
    shapeLetter: 'all',
    lamFilter: 'all',
    stage5Filter: 'all',
    currentHarakatList: [],
    currentHarakatIdx: 0,
    currentShapeList: [],
    currentShapeIdx: 0,
    currentShaddahList: [],
    currentShaddahIdx: 0,
    currentLamList: [],
    currentLamIdx: 0,
    currentStage5List: [],
    currentStage5Idx: 0,
    solvedCurrent: false,
    selectedBoardLetter: LETTERS_DATA[0],
    deferredInstallPrompt: null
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
    installBtn: document.getElementById('install-app-btn'),
    changeStudentBtn: document.getElementById('change-student-btn'),
    currentStudentName: document.getElementById('current-student-name'),
    starsCount: document.getElementById('stars-count'),
    streakCount: document.getElementById('streak-count'),
    certBtn: document.getElementById('cert-btn'),
    soundBtn: document.getElementById('sound-btn'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    sections: {
      harakat: document.getElementById('section-harakat'),
      shapes: document.getElementById('section-shapes'),
      shaddah: document.getElementById('section-shaddah'),
      lam: document.getElementById('section-lam'),
      stage5: document.getElementById('section-stage5'),
      board: document.getElementById('section-board')
    },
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
    shBadge: document.getElementById('sh-badge'),
    shEmoji: document.getElementById('sh-emoji'),
    shWordBuilder: document.getElementById('sh-word-builder'),
    shOptions: document.getElementById('sh-options'),
    shFeedback: document.getElementById('sh-feedback'),
    shNextBtn: document.getElementById('sh-next-btn'),
    shListenBtn: document.getElementById('sh-listen-btn'),
    shHintBtn: document.getElementById('sh-hint-btn'),
    shSpeakLessonBtn: document.getElementById('sh-speak-lesson-btn'),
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
    s5FilterBtns: document.querySelectorAll('[data-s5filter]'),
    s5Badge: document.getElementById('s5-badge'),
    s5Emoji: document.getElementById('s5-emoji'),
    s5WordBuilder: document.getElementById('s5-word-builder'),
    s5Options: document.getElementById('s5-options'),
    s5Feedback: document.getElementById('s5-feedback'),
    s5NextBtn: document.getElementById('s5-next-btn'),
    s5ListenBtn: document.getElementById('s5-listen-btn'),
    s5HintBtn: document.getElementById('s5-hint-btn'),
    s5SpeakLessonBtn: document.getElementById('s5-speak-lesson-btn'),
    boardGrid: document.getElementById('board-letters-grid'),
    boardDetail: document.getElementById('board-detail'),
    studentModal: document.getElementById('student-modal'),
    studentNameForm: document.getElementById('student-name-form'),
    studentNameInput: document.getElementById('student-name-input'),
    savedStudentsWrap: document.getElementById('saved-students-wrap'),
    savedStudentsList: document.getElementById('saved-students-list'),
    closeStudentModalBtn: document.getElementById('close-student-modal-btn'),
    certModal: document.getElementById('cert-modal'),
    certStudentName: document.getElementById('cert-student-name'),
    certBodyText: document.getElementById('cert-body-text'),
    certStarsBadge: document.getElementById('cert-stars-badge'),
    certDateText: document.getElementById('cert-date-text'),
    downloadCertBtn: document.getElementById('download-cert-btn'),
    printCertBtn: document.getElementById('print-cert-btn'),
    closeCertBtn: document.getElementById('close-cert-btn'),
    iosInstallModal: document.getElementById('ios-install-modal'),
    closeIosInstallBtn: document.getElementById('close-ios-install-btn')
  };

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getDisplayName() {
    return state.studentName && state.studentName.trim() ? state.studentName.trim() : 'بطل';
  }

  function syncActiveProfile() {
    const name = state.studentName.trim();
    if (!name) return;
    state.profiles[name] = {
      stars: state.stars,
      streak: state.streak,
      activeTab: state.activeTab,
      updatedAt: Date.now()
    };
    saveProfiles(state.profiles);
    localStorage.setItem(STORAGE_ACTIVE_KEY, name);
  }

  function updateStatsUI() {
    els.starsCount.textContent = String(state.stars);
    els.streakCount.textContent = String(state.streak);
    els.currentStudentName.textContent = state.studentName ? state.studentName : 'اختر اسمك';
    syncActiveProfile();
  }

  function selectStudent(rawName, greet = true) {
    const clean = String(rawName || '').trim().slice(0, 24);
    if (!clean) return;
    state.studentName = clean;
    const existing = state.profiles[clean];
    if (existing) {
      state.stars = Number(existing.stars || 0);
      state.streak = Number(existing.streak || 0);
      if (existing.activeTab && els.sections[existing.activeTab]) {
        switchTab(existing.activeTab);
      }
    } else {
      state.stars = 0;
      state.streak = 0;
    }
    updateStatsUI();
    els.studentModal.classList.add('hidden');
    if (greet) {
      SoundManager.playCustomOrSpeak('welcome', [`أهلاً بك يا ${clean} مع المس نسرين!`]);
    }
  }

  function openStudentModal(allowClose) {
    els.studentNameInput.value = '';
    els.closeStudentModalBtn.classList.toggle('hidden', !allowClose);
    const names = Object.keys(state.profiles);
    if (names.length > 0) {
      els.savedStudentsWrap.classList.remove('hidden');
      els.savedStudentsList.replaceChildren();
      names.forEach(name => {
        const p = state.profiles[name];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'saved-student-btn';
        btn.textContent = `👤 ${name} (⭐ ${p.stars || 0})`;
        btn.addEventListener('click', () => {
          SoundManager.playClick();
          selectStudent(name, true);
        });
        els.savedStudentsList.appendChild(btn);
      });
    } else {
      els.savedStudentsWrap.classList.add('hidden');
    }
    els.studentModal.classList.remove('hidden');
    setTimeout(() => els.studentNameInput.focus(), 60);
  }

  function isAppInstalled() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  function updateInstallButtonVisibility() {
    if (isAppInstalled()) {
      els.installBtn.classList.add('hidden');
    } else {
      els.installBtn.classList.remove('hidden');
    }
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    updateInstallButtonVisibility();
  });

  window.addEventListener('appinstalled', () => {
    state.deferredInstallPrompt = null;
    els.installBtn.classList.add('hidden');
  });

  els.installBtn.addEventListener('click', async () => {
    SoundManager.playClick();
    if (state.deferredInstallPrompt) {
      state.deferredInstallPrompt.prompt();
      const choice = await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      if (choice && choice.outcome === 'accepted') {
        els.installBtn.classList.add('hidden');
      }
    } else {
      els.iosInstallModal.classList.remove('hidden');
    }
  });

  els.closeIosInstallBtn.addEventListener('click', () => {
    els.iosInstallModal.classList.add('hidden');
  });

  function openCertificateModal() {
    const name = getDisplayName();
    const today = new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
    els.certStudentName.textContent = name;
    els.certBodyText.textContent = `تُمنح هذه الشهادة للطالب المبدع «${name}» تقديراً لتفوّقه واجتهاده الرائع في تعلّم اللغة العربية وجمعه ${state.stars} نجمة ذهبية!`;
    els.certStarsBadge.textContent = `⭐ ${state.stars} نجمة`;
    els.certDateText.textContent = today;
    els.certModal.classList.remove('hidden');
  }

  function downloadCertificatePng() {
    const name = getDisplayName();
    const today = new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 820;
    const c = canvas.getContext('2d');

    c.fillStyle = '#fffbeb';
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.strokeStyle = '#d97706';
    c.lineWidth = 22;
    c.strokeRect(26, 26, canvas.width - 52, canvas.height - 52);
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 6;
    c.strokeRect(52, 52, canvas.width - 104, canvas.height - 104);

    c.textAlign = 'center';
    c.fillStyle = '#b45309';
    c.font = 'bold 58px Cairo, Arial, sans-serif';
    c.fillText('🏆 شهادة تفوّق وإبداع 🏆', 600, 155);

    c.fillStyle = '#be185d';
    c.font = 'bold 34px Cairo, Arial, sans-serif';
    c.fillText('تعلم العربية مع المس نسرين', 600, 220);

    c.fillStyle = '#0369a1';
    c.font = 'bold 68px Cairo, Arial, sans-serif';
    c.fillText(name, 600, 350);

    c.fillStyle = '#1e293b';
    c.font = 'bold 34px Cairo, Arial, sans-serif';
    c.fillText('تقديراً لاجتهاده الرائع وتفوّقه في تدريبات اللغة العربية', 600, 445);

    c.fillStyle = '#15803d';
    c.font = 'bold 44px Cairo, Arial, sans-serif';
    c.fillText(`⭐ مجموع النجوم الذهبية: ${state.stars} نجمة ⭐`, 600, 535);

    c.fillStyle = '#78350f';
    c.font = 'bold 30px Cairo, Arial, sans-serif';
    c.fillText(`المعلمة: المس نسرين 🌸          |          التاريخ: ${today}`, 600, 690);

    const link = document.createElement('a');
    link.download = `شهادة-${name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function celebrateCorrect(feedbackEl, detailText, spokenWord) {
    state.stars++;
    state.streak++;
    updateStatsUI();

    const name = getDisplayName();
    const isCertMilestone = state.stars > 0 && state.stars % 10 === 0;
    const isStreakMilestone = state.streak > 0 && (state.streak % 5 === 0 || state.streak === 3);
    const tpl = PRAISE_TEMPLATES[Math.floor(Math.random() * PRAISE_TEMPLATES.length)];
    const praise = tpl.make(name);

    if (isCertMilestone) {
      feedbackEl.className = 'feedback-box milestone';
      feedbackEl.textContent = `🏅 مبارك يا ${name}! جمعت ${state.stars} نجوم واستحقّيت شهادة تفوّق من المس نسرين! (${detailText})`;
      SoundManager.playMilestone();
      launchConfetti(120);
      setTimeout(() => {
        SoundManager.speakSequence([`مبارك يا ${name}! جمعت ${state.stars} نجوم، المس نسرين فخورة بك جداً!`, spokenWord]);
      }, 380);
      setTimeout(() => openCertificateModal(), 1800);
    } else if (isStreakMilestone) {
      feedbackEl.className = 'feedback-box milestone';
      feedbackEl.textContent = `🏆 واو يا ${name}! ${state.streak} إجابات صحيحة متتالية! (${detailText})`;
      SoundManager.playMilestone();
      launchConfetti(100);
      setTimeout(() => {
        SoundManager.speakSequence([`رائع يا ${name}! ${state.streak} إجابات صحيحة متتالية!`, spokenWord]);
      }, 380);
    } else {
      feedbackEl.className = 'feedback-box success';
      feedbackEl.textContent = `${praise.text} (${detailText})`;
      SoundManager.playSuccess();
      launchConfetti(70);
      setTimeout(() => {
        SoundManager.playCustomOrSpeak(tpl.key, [praise.speech, spokenWord]);
      }, 340);
    }
  }

  function handleWrongAttempt(feedbackEl, extraHint, tileRef, shakeTarget) {
    state.streak = 0;
    updateStatsUI();
    const name = getDisplayName();
    SoundManager.playError();
    if (tileRef) tileRef.classList.add('wrong-flash');
    if (shakeTarget) shakeTarget.classList.add('shake');
    feedbackEl.className = 'feedback-box error';
    feedbackEl.textContent = `حاول مرة أخرى يا ${name}! 💪 ${extraHint}`;
    setTimeout(() => {
      SoundManager.playCustomOrSpeak('retry', [`حاول مرة أخرى يا ${name}`]);
    }, 220);
    setTimeout(() => {
      if (tileRef) tileRef.classList.remove('wrong-flash');
      if (shakeTarget) shakeTarget.classList.remove('shake');
    }, 450);
  }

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

  function switchTab(target) {
    state.activeTab = target;
    els.tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === target));
    Object.keys(els.sections).forEach(key => {
      els.sections[key].classList.toggle('hidden', key !== target);
    });
    syncActiveProfile();
  }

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
          handleWrongAttempt(els.hFeedback, 'استمع للكلمة أو استخدم التلميح', tileRef, slot);
        }
      });
      els.hOptions.appendChild(tile);
    });
  }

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
            ? 'هذا حرف رافس لا يتصل بما بعده'
            : 'انظر جيداً لمكان الحرف واتصاله';
          handleWrongAttempt(els.sFeedback, msg, tileRef, slot);
        }
      });
      els.sOptions.appendChild(tile);
    });
  }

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
          handleWrongAttempt(els.shFeedback, 'أين الحرف الذي عليه شدّة (ـّ)؟', tileRef, slot);
        }
      });
      els.shOptions.appendChild(tile);
    });
  }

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
            ? 'هل نطقنا اللام أم أن الحرف بعدها مشدّد؟'
            : 'استمع لصوت اللام الساكنة الواضحة (الْـ)';
          handleWrongAttempt(els.lFeedback, msg, tileRef, els.lWordBuilder);
        }
      });
      els.lOptions.appendChild(tile);
    });
  }

  function rebuildStage5List() {
    let list = STAGE5_EXERCISES.filter(ex => state.stage5Filter === 'all' || ex.subcat === state.stage5Filter);
    if (list.length === 0) list = [...STAGE5_EXERCISES];
    state.currentStage5List = shuffle(list);
    state.currentStage5Idx = 0;
    renderStage5Exercise();
  }

  function renderStage5Exercise() {
    const ex = state.currentStage5List[state.currentStage5Idx];
    state.solvedCurrent = false;
    els.s5Badge.textContent = `تمرين ${state.currentStage5Idx + 1} من ${state.currentStage5List.length} • ${ex.type}`;
    CartoonRenderer.renderInto(els.s5Emoji, ex.emoji, ex.word);
    els.s5Feedback.className = 'feedback-box';
    els.s5Feedback.textContent = '';
    els.s5NextBtn.classList.add('hidden');

    els.s5WordBuilder.className = 'word-builder';
    els.s5WordBuilder.replaceChildren();
    if (ex.before) {
      const spBefore = document.createElement('span');
      spBefore.textContent = ex.before;
      els.s5WordBuilder.appendChild(spBefore);
    }
    const slot = document.createElement('span');
    slot.className = 'drop-slot';
    slot.textContent = '؟';
    els.s5WordBuilder.appendChild(slot);
    if (ex.after) {
      const spAfter = document.createElement('span');
      spAfter.textContent = ex.after;
      els.s5WordBuilder.appendChild(spAfter);
    }

    els.s5Options.replaceChildren();
    shuffle(ex.options).forEach(opt => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'drag-tile';
      tile.textContent = opt;
      attachDragAndClick(tile, opt, slot, (chosen, tileRef) => {
        if (state.solvedCurrent) return;
        if (chosen === ex.correct) {
          state.solvedCurrent = true;
          els.s5WordBuilder.classList.add('solved');
          const full = document.createElement('span');
          full.textContent = ex.word;
          els.s5WordBuilder.replaceChildren(full);
          tileRef.classList.add('used');
          els.s5NextBtn.classList.remove('hidden');
          celebrateCorrect(els.s5Feedback, `${ex.word} — ${ex.type}`, ex.word);
        } else {
          handleWrongAttempt(els.s5Feedback, 'استمع جيداً للكلمة أو اضغط على التلميح', tileRef, slot);
        }
      });
      els.s5Options.appendChild(tile);
    });
  }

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

  els.tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      switchTab(btn.dataset.tab);
    });
  });

  document.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      SoundManager.speakArabic(btn.dataset.speak);
    });
  });

  els.changeStudentBtn.addEventListener('click', () => {
    SoundManager.playClick();
    openStudentModal(Boolean(state.studentName));
  });

  els.studentNameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = els.studentNameInput.value.trim();
    if (!val) return;
    SoundManager.playClick();
    selectStudent(val, true);
  });

  els.closeStudentModalBtn.addEventListener('click', () => {
    els.studentModal.classList.add('hidden');
  });

  els.certBtn.addEventListener('click', () => {
    SoundManager.playClick();
    openCertificateModal();
  });

  els.downloadCertBtn.addEventListener('click', () => {
    SoundManager.playClick();
    downloadCertificatePng();
  });

  els.printCertBtn.addEventListener('click', () => {
    SoundManager.playClick();
    window.print();
  });

  els.closeCertBtn.addEventListener('click', () => {
    els.certModal.classList.add('hidden');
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
  els.hListenBtn.addEventListener('click', () => SoundManager.speakArabic(state.currentHarakatList[state.currentHarakatIdx].word));
  els.hHintBtn.addEventListener('click', () => {
    els.hFeedback.className = 'feedback-box hint';
    els.hFeedback.textContent = `💡 تلميح: ${state.currentHarakatList[state.currentHarakatIdx].hint}`;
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
  els.sListenBtn.addEventListener('click', () => SoundManager.speakArabic(state.currentShapeList[state.currentShapeIdx].word));
  els.sHintBtn.addEventListener('click', () => {
    els.sFeedback.className = 'feedback-box hint';
    els.sFeedback.textContent = `💡 تلميح: ${state.currentShapeList[state.currentShapeIdx].hint}`;
  });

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

  els.s5FilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      SoundManager.playClick();
      state.stage5Filter = btn.dataset.s5filter;
      els.s5FilterBtns.forEach(b => b.classList.toggle('active', b === btn));
      rebuildStage5List();
    });
  });
  els.s5NextBtn.addEventListener('click', () => {
    SoundManager.playClick();
    state.currentStage5Idx = (state.currentStage5Idx + 1) % state.currentStage5List.length;
    renderStage5Exercise();
  });
  els.s5ListenBtn.addEventListener('click', () => SoundManager.speakArabic(state.currentStage5List[state.currentStage5Idx].word));
  els.s5HintBtn.addEventListener('click', () => {
    els.s5Feedback.className = 'feedback-box hint';
    els.s5Feedback.textContent = `💡 تلميح: ${state.currentStage5List[state.currentStage5Idx].hint}`;
  });
  els.s5SpeakLessonBtn.addEventListener('click', () => {
    SoundManager.speakArabic('التنوين نون ساكنة ننطقها في آخر الاسم ولا نكتبها، مثل كتاباً وقلمٌ وبيتٍ. والتاء المربوطة ننطقها هاء عند الوقف وتاء عند الحركة مثل شجرة، أما التاء المفتوحة فننطقها تاء دائماً مثل بيت، والهاء ننطقها هاء دائماً مثل وجه');
  });

  els.soundBtn.addEventListener('click', () => {
    const on = SoundManager.toggle();
    els.soundBtn.textContent = on ? '🔊' : '🔇';
    els.soundBtn.title = on ? 'كتم الصوت' : 'تشغيل الصوت';
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js?v=4.0').catch(() => {});
    });
  }

  populateLetterSelects();
  updateInstallButtonVisibility();
  rebuildHarakatList();
  rebuildShapeList();
  rebuildShaddahList();
  rebuildLamList();
  rebuildStage5List();
  renderBoard();

  if (state.studentName && state.profiles[state.studentName]) {
    selectStudent(state.studentName, false);
  } else {
    updateStatsUI();
    openStudentModal(false);
  }
})();
