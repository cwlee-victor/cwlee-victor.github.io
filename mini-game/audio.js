(function (global) {
  "use strict";

  let enabled = true;
  let ctx = null;

  function ensureCtx() {
    if (!enabled) return null;
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function tone(freq, dur, type, vol, endFreq) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    g.gain.setValueAtTime(vol || 0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.015);
  }

  const MemeAudio = {
    isEnabled: () => enabled,
    setEnabled: (v) => { enabled = Boolean(v); },
    toggle: () => { enabled = !enabled; if (enabled) tone(560, 0.06, "triangle", 0.06); return enabled; },

    woodblock(pitchScale, isCrit) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const s = pitchScale || 1;
      tone(580 * s, 0.11, "triangle", isCrit ? 0.28 : 0.22, 340 * s);
      tone(1180 * s, 0.045, "sine", isCrit ? 0.16 : 0.1, 740 * s);
      if (isCrit) {
        setTimeout(() => tone(880 * s, 0.15, "sine", 0.11, 1320 * s), 30);
      }
    },
    hit() { tone(700, 0.08, "triangle", 0.11, 420); setTimeout(() => tone(940, 0.09, "sine", 0.09), 40); },
    shield() { tone(320, 0.09, "square", 0.07, 520); },
    dodge() { tone(480, 0.055, "sine", 0.055, 760); },
    freeze() { tone(1200, 0.18, "sine", 0.08, 620); setTimeout(() => tone(1560, 0.14, "triangle", 0.06, 980), 45); },
    magnet() { tone(240, 0.18, "sawtooth", 0.06, 520); },
    kill9() { tone(180, 0.12, "square", 0.09, 60); setTimeout(() => tone(840, 0.08, "triangle", 0.07), 55); },
    poof() { tone(260, 0.09, "sawtooth", 0.05, 110); },
    alert() { tone(660, 0.07, "square", 0.05); setTimeout(() => tone(880, 0.07, "square", 0.05), 80); },
    save() { tone(440, 0.08, "triangle", 0.08); setTimeout(() => tone(660, 0.11, "triangle", 0.08), 65); },
    clip() { tone(900, 0.09, "sine", 0.09, 320); },
    thunder() { tone(120, 0.28, "sawtooth", 0.12, 48); setTimeout(() => tone(85, 0.24, "square", 0.08, 40), 70); },
    realmUp() { [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, 0.14, "triangle", 0.08), i * 65)); },
    win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.13, "triangle", 0.08), i * 65)); },
    boom() { tone(165, 0.24, "sawtooth", 0.11, 55); setTimeout(() => tone(95, 0.28, "square", 0.09, 40), 85); }
  };

  global.MemeAudio = MemeAudio;
})(window);
