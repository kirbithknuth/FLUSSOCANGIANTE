window.SynthAudio = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = "sine", gainVal = 0.04) {
    const c = ensureCtx();
    if (!c) return;
    try {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(gainVal, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + duration);
    } catch (_) {}
  }

  return {
    setEnabled(val) {
      enabled = !!val;
    },
    isEnabled() {
      return enabled;
    },
    click() {
      tone(520, 0.045, "triangle", 0.03);
    },
    keyBlip() {
      tone(700 + Math.random() * 220, 0.02, "square", 0.008);
    },
    unlock() {
      tone(440, 0.08, "sine", 0.04);
      setTimeout(() => tone(660, 0.14, "sine", 0.04), 70);
    },
    glitch() {
      tone(140, 0.09, "sawtooth", 0.045);
      setTimeout(() => tone(95, 0.08, "square", 0.035), 45);
    },
    locked() {
      tone(180, 0.09, "square", 0.03);
    }
  };
})();