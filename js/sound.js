// محرك الصوتيات والنطق العربي المحسّن - الإصدار 5.0 (يعالج مشكلة عدم نطق بعض الكلمات)
const SoundManager = (() => {
  'use strict';
  let enabled = true;
  let audioCtx = null;
  let activeAudio = null;
  let cachedVoices = [];
  let utteranceQueue = []; // منع جامع القمامة من إيقاف النطق
  let speakTimer = null;
  const customAudioAvailable = {};

  function refreshVoices() {
    if ('speechSynthesis' in window) {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length > 0) cachedVoices = list;
    }
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function getCtx() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function stopAllSpeech() {
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
    utteranceQueue = [];
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function playTone(freq, duration, type = 'sine', startTimeOffset = 0, volume = 0.18) {
    if (!enabled) return;
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startTimeOffset);
    gain.gain.setValueAtTime(volume, ctx.currentTime + startTimeOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTimeOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + startTimeOffset);
    osc.stop(ctx.currentTime + startTimeOffset + duration);
  }

  function playSuccess() {
    playTone(523.25, 0.14, 'triangle', 0, 0.22);
    playTone(659.25, 0.14, 'triangle', 0.11, 0.22);
    playTone(783.99, 0.16, 'triangle', 0.22, 0.22);
    playTone(1046.5, 0.35, 'triangle', 0.34, 0.25);
  }

  function playMilestone() {
    playTone(523.25, 0.12, 'triangle', 0, 0.24);
    playTone(659.25, 0.12, 'triangle', 0.10, 0.24);
    playTone(783.99, 0.12, 'triangle', 0.20, 0.24);
    playTone(1046.5, 0.16, 'triangle', 0.30, 0.26);
    playTone(1318.5, 0.40, 'triangle', 0.44, 0.28);
  }

  function playError() {
    playTone(260, 0.16, 'sine', 0, 0.18);
    playTone(210, 0.24, 'sine', 0.15, 0.18);
  }

  function playClick() {
    playTone(620, 0.05, 'sine', 0, 0.09);
  }

  function cleanArabicForTTS(text) {
    // إزالة التطويل (ـ) والرموز التعبيرية التي قد تربك محرك النطق في بعض الهواتف
    return String(text || '')
      .replace(/\u0640/g, '')
      .replace(/[^\u0600-\u06FF0-9\s،؟!.]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getArabicVoice() {
    refreshVoices();
    const list = cachedVoices.length ? cachedVoices : (('speechSynthesis' in window && window.speechSynthesis.getVoices()) || []);
    return (
      list.find(v => v.lang && v.lang.toLowerCase() === 'ar-sa') ||
      list.find(v => v.lang && v.lang.toLowerCase().startsWith('ar')) ||
      null
    );
  }

  function speakSequence(phrases) {
    if (!enabled || !('speechSynthesis' in window) || !Array.isArray(phrases)) return;
    const cleaned = phrases.map(cleanArabicForTTS).filter(Boolean);
    if (cleaned.length === 0) return;

    stopAllSpeech();
    // تأخير 70ms بعد cancel() يحل مشكلة صمت بعض الكلمات على Chrome وAndroid وSafari
    speakTimer = setTimeout(() => {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        const arVoice = getArabicVoice();
        cleaned.forEach((phrase, idx) => {
          const utter = new SpeechSynthesisUtterance(phrase);
          utter.lang = arVoice ? arVoice.lang : 'ar-SA';
          utter.rate = idx === 0 && cleaned.length > 1 ? 0.92 : 0.82;
          utter.pitch = idx === 0 && cleaned.length > 1 ? 1.1 : 1.02;
          utter.volume = 1;
          if (arVoice) utter.voice = arVoice;
          utter.onend = () => {
            utteranceQueue = utteranceQueue.filter(u => u !== utter);
          };
          utter.onerror = () => {
            utteranceQueue = utteranceQueue.filter(u => u !== utter);
          };
          utteranceQueue.push(utter);
          window.speechSynthesis.speak(utter);
        });
      } catch (e) {}
    }, 70);
  }

  function speakArabic(text) {
    speakSequence([text]);
  }

  function playCustomOrSpeak(fileKey, fallbackPhrases) {
    if (!enabled) return;
    const src = `audio/${fileKey}.mp3`;
    if (customAudioAvailable[fileKey] === false) {
      speakSequence(fallbackPhrases);
      return;
    }
    stopAllSpeech();
    const audio = new Audio(src);
    audio.preload = 'none';
    activeAudio = audio;
    audio.addEventListener('ended', () => {
      customAudioAvailable[fileKey] = true;
      if (fallbackPhrases.length > 1) {
        speakArabic(fallbackPhrases[fallbackPhrases.length - 1]);
      }
    }, { once: true });
    audio.addEventListener('error', () => {
      customAudioAvailable[fileKey] = false;
      activeAudio = null;
      speakSequence(fallbackPhrases);
    }, { once: true });
    audio.play().catch(() => {
      customAudioAvailable[fileKey] = false;
      activeAudio = null;
      speakSequence(fallbackPhrases);
    });
  }

  function getDiagnostics() {
    const supported = 'speechSynthesis' in window;
    const arVoice = getArabicVoice();
    return {
      supported,
      voiceName: arVoice ? `${arVoice.name} (${arVoice.lang})` : 'الصوت الافتراضي للنظام (ar-SA)',
      enabled
    };
  }

  function toggle() {
    enabled = !enabled;
    if (!enabled) stopAllSpeech();
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  return {
    playSuccess,
    playMilestone,
    playError,
    playClick,
    speakArabic,
    speakSequence,
    playCustomOrSpeak,
    stopAllSpeech,
    getDiagnostics,
    toggle,
    isEnabled
  };
})();
