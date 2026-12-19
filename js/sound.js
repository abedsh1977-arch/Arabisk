// إدارة الأصوات والنطق العربي التشجيعي ودعم تسجيلات المس نسرين (الإصدار 4.0)
const SoundManager = (() => {
  'use strict';
  let enabled = true;
  let audioCtx = null;
  let activeAudio = null;
  const customAudioAvailable = {};

  function getCtx() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function stopAllSpeech() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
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

  function getArabicVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ar')) || null;
  }

  function speakArabic(text) {
    if (!enabled || !('speechSynthesis' in window) || !text) return;
    stopAllSpeech();
    try {
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = 'ar-SA';
      utter.rate = 0.88;
      utter.pitch = 1.08;
      const arVoice = getArabicVoice();
      if (arVoice) utter.voice = arVoice;
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  function speakSequence(phrases) {
    if (!enabled || !('speechSynthesis' in window) || !Array.isArray(phrases) || phrases.length === 0) return;
    stopAllSpeech();
    try {
      const arVoice = getArabicVoice();
      phrases.filter(Boolean).forEach((phrase, idx) => {
        const utter = new SpeechSynthesisUtterance(String(phrase));
        utter.lang = 'ar-SA';
        utter.rate = idx === 0 ? 0.94 : 0.82;
        utter.pitch = idx === 0 ? 1.12 : 1.02;
        if (arVoice) utter.voice = arVoice;
        window.speechSynthesis.speak(utter);
      });
    } catch (e) {}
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
    toggle,
    isEnabled
  };
})();
