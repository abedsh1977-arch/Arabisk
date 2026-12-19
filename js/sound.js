// إدارة الأصوات والنطق العربي بدون الحاجة لملفات خارجية
const SoundManager = (() => {
  let enabled = true;
  let audioCtx = null;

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
    playTone(523.25, 0.14, 'triangle', 0, 0.22);     // C5
    playTone(659.25, 0.14, 'triangle', 0.11, 0.22);  // E5
    playTone(783.99, 0.16, 'triangle', 0.22, 0.22);  // G5
    playTone(1046.5, 0.35, 'triangle', 0.34, 0.25);  // C6
  }

  function playError() {
    playTone(260, 0.16, 'sine', 0, 0.18);
    playTone(210, 0.22, 'sine', 0.14, 0.18);
  }

  function playClick() {
    playTone(620, 0.05, 'sine', 0, 0.1);
  }

  function speakArabic(text) {
    if (!enabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ar-SA';
      utter.rate = 0.85;
      utter.pitch = 1.05;
      const voices = window.speechSynthesis.getVoices();
      const arVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ar'));
      if (arVoice) utter.voice = arVoice;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // تجاهل أي خطأ في النطق على الأجهزة غير الداعمة
    }
  }

  function toggle() {
    enabled = !enabled;
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  return { playSuccess, playError, playClick, speakArabic, toggle, isEnabled };
})();
