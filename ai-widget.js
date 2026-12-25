(function (global) {
  "use strict";

  const STYLE_ID = "portfolio-ai-widget-styles";

  const CSS = `
    @keyframes aiw-pop {
      0% { transform: scale(0.72); opacity: 0.25; }
      65% { transform: scale(1.06); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes aiw-pulse-ring {
      0%, 100% { opacity: 0.48; }
      50% { opacity: 0.78; }
    }
    @keyframes aiw-win-bounce {
      0% { transform: scale(0.95); }
      50% { transform: scale(1.04); }
      100% { transform: scale(1); }
    }
    @keyframes aiw-flash {
      0% { transform: scale(0.985); }
      100% { transform: scale(1); }
    }

    .aiw-card {
      background: var(--surface, #ffffff);
      border: 1px solid var(--border, #e4e4e7);
      border-radius: 16px;
      padding: 16px;
      box-shadow: var(--shadow-md, 0 8px 24px rgba(15, 23, 42, 0.06));
      display: flex;
      flex-direction: column;
      gap: 11px;
      position: relative;
      overflow: hidden;
      font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, "Inter", sans-serif);
      color: var(--fg, #0f172a);
      -webkit-tap-highlight-color: transparent;
    }
    .aiw-card::before {
      content: "";
      position: absolute;
      inset: 0 0 auto 0;
      height: 2.5px;
      background: linear-gradient(90deg, var(--accent, #1d4ed8), #6366f1);
    }
    .aiw-card button {
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }

    /* Header */
    .aiw-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .aiw-title-wrap {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted, #64748b);
    }
    .aiw-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--accent, #1d4ed8);
      box-shadow: 0 0 0 3px var(--accent-soft, rgba(29, 78, 216, 0.1));
      flex-shrink: 0;
    }
    .aiw-head-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .aiw-icon-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--border, #e4e4e7);
      background: var(--bg, #fafaf9);
      color: var(--muted, #64748b);
      font-size: 12px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 140ms ease;
      padding: 0;
    }
    .aiw-icon-btn:hover {
      color: var(--fg, #0f172a);
      border-color: var(--border-strong, #d4d4d8);
    }
    .aiw-icon-btn.on {
      color: var(--accent, #1d4ed8);
      border-color: var(--accent-border, rgba(29, 78, 216, 0.28));
      background: var(--accent-soft, rgba(29, 78, 216, 0.08));
    }
    .aiw-tabs {
      display: inline-flex;
      padding: 2px;
      border-radius: 9px;
      border: 1px solid var(--border, #e4e4e7);
      background: var(--bg, #fafaf9);
      gap: 2px;
    }
    .aiw-tab {
      border: 0;
      background: transparent;
      color: var(--muted, #64748b);
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 11px;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 7px;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease;
      white-space: nowrap;
    }
    .aiw-tab:hover { color: var(--fg, #0f172a); }
    .aiw-tab.active {
      background: var(--surface, #ffffff);
      color: var(--fg, #0f172a);
      box-shadow: var(--shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.06));
    }

    /* Subbar */
    .aiw-subbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      min-height: 28px;
    }
    .aiw-status {
      font-size: 12.5px;
      font-weight: 700;
      color: var(--fg, #0f172a);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .aiw-status-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 700;
    }
    .aiw-status.win .aiw-status-pill {
      background: var(--ok-soft, rgba(21, 128, 61, 0.1));
      color: var(--ok, #15803d);
    }
    .aiw-status.lose .aiw-status-pill {
      background: var(--amber-soft, rgba(180, 83, 9, 0.1));
      color: var(--amber, #b45309);
    }
    .aiw-controls {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .aiw-chip {
      height: 27px;
      padding: 0 9px;
      border-radius: 8px;
      border: 1px solid var(--border, #e4e4e7);
      background: var(--bg, #fafaf9);
      color: var(--muted, #64748b);
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 10.5px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: all 140ms ease;
    }
    .aiw-chip:hover {
      color: var(--fg, #0f172a);
      border-color: var(--border-strong, #d4d4d8);
    }
    .aiw-chip.on {
      background: var(--accent-soft, rgba(29, 78, 216, 0.08));
      border-color: var(--accent-border, rgba(29, 78, 216, 0.28));
      color: var(--accent, #1d4ed8);
    }
    .aiw-chip.cta {
      background: var(--accent, #1d4ed8);
      border-color: var(--accent, #1d4ed8);
      color: #ffffff;
    }
    [data-theme="dark"] .aiw-chip.cta { color: #0b0f17; }

    /* Game 1: Infinity 3x3 */
    .aiw-board {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      background: var(--bg, #fafaf9);
      border: 1px solid var(--border, #e4e4e7);
      border-radius: 13px;
      padding: 10px;
    }
    .aiw-cell {
      aspect-ratio: 1 / 1;
      border-radius: 11px;
      border: 1px solid var(--border, #e4e4e7);
      background: var(--surface, #ffffff);
      color: var(--fg, #0f172a);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      padding: 0;
      overflow: hidden;
      transition: border-color 140ms ease, transform 110ms ease, background 140ms ease, box-shadow 140ms ease;
      user-select: none;
    }
    .aiw-cell:hover:not(:disabled) {
      border-color: var(--accent, #1d4ed8);
      transform: translateY(-1px);
      box-shadow: 0 3px 10px var(--accent-soft, rgba(29, 78, 216, 0.1));
    }
    .aiw-cell:active:not(:disabled) {
      transform: scale(0.96);
    }
    .aiw-cell:disabled { cursor: default; }
    .aiw-cell.is-x {
      border-color: var(--accent-border, rgba(29, 78, 216, 0.28));
      background: var(--accent-soft, rgba(29, 78, 216, 0.08));
    }
    .aiw-cell.is-o {
      border-color: var(--border-strong, #d4d4d8);
      background: var(--surface-subtle, #f4f4f5);
    }
    .aiw-cell.expiring {
      border-style: dashed;
      animation: aiw-pulse-ring 1.7s ease-in-out infinite;
    }
    .aiw-cell.win-cell {
      border-color: var(--ok, #15803d);
      background: var(--ok-soft, rgba(21, 128, 61, 0.12));
      animation: aiw-win-bounce 260ms ease both;
      opacity: 1 !important;
    }
    .aiw-cell.lose-cell {
      border-color: var(--amber, #b45309);
      background: var(--amber-soft, rgba(180, 83, 9, 0.12));
      animation: aiw-win-bounce 260ms ease both;
      opacity: 1 !important;
    }
    .aiw-svg-mark {
      width: 34px;
      height: 34px;
      display: block;
    }
    .aiw-svg-mark.fresh {
      animation: aiw-pop 210ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .aiw-cell.is-x .aiw-svg-mark { color: var(--accent, #1d4ed8); }
    .aiw-cell.is-o .aiw-svg-mark { color: var(--fg-secondary, #334155); }
    .aiw-cell.win-cell .aiw-svg-mark { color: var(--ok, #15803d); }
    .aiw-cell.lose-cell .aiw-svg-mark { color: var(--amber, #b45309); }

    .aiw-fade-tag {
      position: absolute;
      top: 4px;
      right: 5px;
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: var(--muted, #64748b);
      background: var(--surface, #ffffff);
      border: 1px solid var(--border, #e4e4e7);
      border-radius: 4px;
      padding: 0 4px;
      line-height: 1.45;
    }
    .aiw-peek {
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 11px;
      font-weight: 700;
      color: var(--muted, #64748b);
      opacity: 0.86;
      z-index: 1;
    }
    .aiw-peek-bar {
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: 6px;
      height: 3px;
      border-radius: 999px;
      background: var(--surface-subtle, #f4f4f5);
      overflow: hidden;
    }
    .aiw-peek-fill {
      height: 100%;
      border-radius: 999px;
      background: var(--border-strong, #cbd5e1);
      transition: width 180ms ease;
    }
    .aiw-cell.peek-best {
      border-color: var(--accent-border, rgba(29, 78, 216, 0.36));
      background: color-mix(in srgb, var(--accent, #1d4ed8) 6%, var(--surface, #ffffff));
    }
    .aiw-cell.peek-best .aiw-peek {
      color: var(--accent, #1d4ed8);
      opacity: 1;
    }
    .aiw-cell.peek-best .aiw-peek-fill {
      background: var(--accent, #1d4ed8);
    }
    .aiw-cell.peek-win .aiw-peek {
      color: var(--ok, #15803d);
      font-weight: 800;
    }
    .aiw-cell.peek-win .aiw-peek-fill {
      background: var(--ok, #15803d);
    }

    /* Game 2: Mind Reader */
    .aiw-mr-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .aiw-mr-stage {
      background: var(--bg, #fafaf9);
      border: 1px solid var(--border, #e4e4e7);
      border-radius: 13px;
      padding: 11px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .aiw-progress-track {
      height: 3px;
      border-radius: 999px;
      background: var(--surface-subtle, #f4f4f5);
      overflow: hidden;
    }
    .aiw-progress-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: var(--accent, #1d4ed8);
      transition: width 180ms ease, background 180ms ease;
    }
    .aiw-mr-metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 7px;
    }
    .aiw-kpi {
      background: var(--surface, #ffffff);
      border: 1px solid var(--border, #e4e4e7);
      border-radius: 9px;
      padding: 7px 9px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .aiw-kpi-label {
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--muted, #64748b);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .aiw-kpi-val {
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 15px;
      font-weight: 800;
      color: var(--fg, #0f172a);
    }
    .aiw-kpi-val.ai-lead { color: var(--amber, #b45309); }
    .aiw-kpi-val.human-lead { color: var(--ok, #15803d); }

    .aiw-canvas-wrap {
      background: var(--surface, #ffffff);
      border: 1px solid var(--border, #e4e4e7);
      border-radius: 9px;
      padding: 8px 10px 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .aiw-canvas-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 10px;
      color: var(--muted, #64748b);
    }
    .aiw-spark {
      width: 100%;
      height: 68px;
      display: block;
    }
    .aiw-mr-feedback {
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 11.5px;
      padding: 7px 10px;
      border-radius: 9px;
      background: var(--surface, #ffffff);
      border: 1px solid var(--border, #e4e4e7);
      color: var(--fg-secondary, #334155);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 34px;
    }
    .aiw-mr-feedback.flash {
      animation: aiw-flash 140ms ease;
    }
    .aiw-mr-feedback.hit {
      border-color: var(--amber-soft, rgba(180, 83, 9, 0.3));
      background: var(--amber-soft, rgba(180, 83, 9, 0.1));
      color: var(--amber, #b45309);
    }
    .aiw-mr-feedback.miss {
      border-color: var(--ok-soft, rgba(21, 128, 61, 0.3));
      background: var(--ok-soft, rgba(21, 128, 61, 0.1));
      color: var(--ok, #15803d);
    }
    .aiw-fb-badge {
      font-size: 10px;
      font-weight: 800;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--surface, #ffffff);
      white-space: nowrap;
    }
    .aiw-mr-btns {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .aiw-choice-btn {
      height: 44px;
      border-radius: 10px;
      border: 1px solid var(--border, #e4e4e7);
      background: var(--surface, #ffffff);
      color: var(--fg, #0f172a);
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 100ms ease, border-color 140ms ease, background 140ms ease, box-shadow 140ms ease;
    }
    .aiw-choice-btn:hover {
      border-color: var(--accent, #1d4ed8);
      background: var(--accent-soft, rgba(29, 78, 216, 0.08));
      color: var(--accent, #1d4ed8);
      transform: translateY(-1px);
    }
    .aiw-choice-btn:active {
      transform: scale(0.97);
    }
    .aiw-experts-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      align-items: center;
    }
    .aiw-exp-pill {
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 10px;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--surface, #ffffff);
      border: 1px solid var(--border, #e4e4e7);
      color: var(--muted, #64748b);
    }
    .aiw-exp-pill.top {
      border-color: var(--accent-border, rgba(29, 78, 216, 0.3));
      background: var(--accent-soft, rgba(29, 78, 216, 0.08));
      color: var(--accent, #1d4ed8);
      font-weight: 700;
    }
    .aiw-history {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: wrap;
      min-height: 16px;
    }
    .aiw-pip {
      width: 15px;
      height: 15px;
      border-radius: 4px;
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 9px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .aiw-pip.hit {
      background: var(--amber-soft, rgba(180, 83, 9, 0.14));
      color: var(--amber, #b45309);
    }
    .aiw-pip.miss {
      background: var(--ok-soft, rgba(21, 128, 61, 0.14));
      color: var(--ok, #15803d);
    }

    /* Footer Telemetry & Rule Hint */
    .aiw-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding-top: 8px;
      border-top: 1px dashed var(--border, #e4e4e7);
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 10.5px;
      color: var(--muted, #64748b);
    }
    .aiw-hint {
      font-family: var(--font-sans, sans-serif);
      font-size: 11.5px;
      color: var(--muted, #64748b);
      margin: 0;
      line-height: 1.45;
    }
    .aiw-hidden { display: none !important; }

    @media print {
      .aiw-card { display: none !important; }
    }
  `;

  const TEXT = {
    en: {
      title: "AI Playground",
      tabTtt: "3×3 AI",
      tabMr: "Mind Reader",
      soundTitle: "Toggle subtle sound",
      tttHint: "Max 3 pieces each — placing a 4th vanishes your oldest. Zero draws.",
      tttYourTurn: "Your turn (×)",
      tttAiTurn: "AI searching...",
      tttYouWin: "You beat the AI!",
      tttAiWin: "AI wins this round",
      tttFade: "out",
      tttPeek: "Peek",
      tttModeHard: "Minimax",
      tttModeEasy: "Casual",
      tttReset: "Reset",
      tttRematch: "Rematch ↻",
      tttScore: (w, l) => `You ${w} · AI ${l}`,
      tttTeleInit: (d) => `α-β depth ${d} · ready`,
      tttTele: (ev, nodes, ms) => `eval ${ev >= 0 ? "+" : ""}${ev.toFixed(2)} · ${nodes} nodes · ${ms}ms`,
      mrHint: "Try to be truly random for 20 rounds. Online Hedge ensemble adapts every click.",
      mrAcc: "AI Hit Rate",
      mrRound: "Round",
      mrConf: "Locked Conf",
      mrChartTitle: "AI accuracy vs 50% random",
      mrPrompt: "Locked · pick ← or →",
      mrDuel: (u, a) => `You ${u}  ·  AI ${a}`,
      mrHitBadge: "AI HIT",
      mrMissBadge: "FOOLED",
      mrLeft: "← Left",
      mrRight: "Right →",
      mrVerdictAi: (acc) => `AI read you (${acc}%)`,
      mrVerdictTie: (acc) => `Dead even (${acc}%)`,
      mrVerdictHuman: (acc) => `True entropy (${acc}%)`,
      mrTeleInit: "6 online experts · Hedge η=0.35",
      mrTele: (r) => `Hedge MWU · η=0.35 · ${r} updates`
    },
    zh: {
      title: "AI 微實驗",
      tabTtt: "三子 AI",
      tabMr: "讀心 AI",
      soundTitle: "開關輕量音效",
      tttHint: "每人最多留 3 隻棋，落第 4 隻時最舊嗰隻消失，永遠唔會和局。",
      tttYourTurn: "輪到你落子 (×)",
      tttAiTurn: "AI 搜尋中...",
      tttYouWin: "你贏咗 AI！",
      tttAiWin: "呢局 AI 勝出",
      tttFade: "將消",
      tttPeek: "透視",
      tttModeHard: "Minimax",
      tttModeEasy: "輕鬆",
      tttReset: "重開",
      tttRematch: "再玩 ↻",
      tttScore: (w, l) => `你 ${w} · AI ${l}`,
      tttTeleInit: (d) => `α-β 深度 ${d} · 待命`,
      tttTele: (ev, nodes, ms) => `估值 ${ev >= 0 ? "+" : ""}${ev.toFixed(2)} · ${nodes} 節點 · ${ms}ms`,
      mrHint: "試下連續 20 回合「扮完全隨機」，線上 Hedge 模型每步即時學習你習慣。",
      mrAcc: "AI 命中率",
      mrRound: "回合",
      mrConf: "鎖定信心",
      mrChartTitle: "AI 命中率 vs 50% 隨機基準",
      mrPrompt: "已鎖定預判 · 撳 ← 或 →",
      mrDuel: (u, a) => `你 ${u}  ·  AI ${a}`,
      mrHitBadge: "AI 估中",
      mrMissBadge: "你贏佢",
      mrLeft: "← 左",
      mrRight: "右 →",
      mrVerdictAi: (acc) => `AI 睇穿咗你（${acc}%）`,
      mrVerdictTie: (acc) => `勢均力敵（${acc}%）`,
      mrVerdictHuman: (acc) => `真正隨機！（${acc}%）`,
      mrTeleInit: "6 線上專家 · Hedge η=0.35",
      mrTele: (r) => `線上 Hedge · η=0.35 · 已更新 ${r} 次`
    }
  };

  // Minimal Web Audio tactile synth (muted by default)
  function createSoundFx() {
    let ctx = null;
    function tone(freq, dur, type, gainVal) {
      try {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return;
        if (!ctx) ctx = new AC();
        if (ctx.state === "suspended") ctx.resume();
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        g.gain.setValueAtTime(gainVal || 0.04, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + dur);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + dur);
      } catch (_) {}
    }
    return {
      tap: () => tone(520, 0.055, "triangle", 0.035),
      ai: () => tone(380, 0.06, "sine", 0.03),
      win: () => { tone(523, 0.09, "triangle", 0.045); setTimeout(() => tone(659, 0.14, "triangle", 0.045), 75); },
      lose: () => { tone(330, 0.09, "sine", 0.04); setTimeout(() => tone(262, 0.14, "sine", 0.04), 85); }
    };
  }

  function svgX(fresh) {
    return `<svg class="aiw-svg-mark${fresh ? " fresh" : ""}" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><line x1="9" y1="9" x2="27" y2="27"/><line x1="27" y1="9" x2="9" y2="27"/></svg>`;
  }

  function svgO(fresh) {
    return `<svg class="aiw-svg-mark${fresh ? " fresh" : ""}" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="3.4"><circle cx="18" cy="18" r="9.5"/></svg>`;
  }

  // =========================================================================
  // GAME 1 ENGINE: INFINITY 3x3 ALPHA-BETA MINIMAX
  // =========================================================================
  const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  const MOVE_ORDER = [4, 0, 2, 6, 8, 1, 3, 5, 7];

  function getWinLine(q) {
    if (q.length < 3) return null;
    const a = q[0], b = q[1], c = q[2];
    for (let i = 0; i < 8; i++) {
      const L = LINES[i];
      if ((a === L[0] || b === L[0] || c === L[0]) &&
          (a === L[1] || b === L[1] || c === L[1]) &&
          (a === L[2] || b === L[2] || c === L[2])) {
        return L;
      }
    }
    return null;
  }

  function applyPiece(q, move) {
    return q.length === 3 ? [q[1], q[2], move] : q.concat(move);
  }

  function evalHeuristic(xQ, oQ) {
    let score = 0;
    const xExp = xQ.length === 3 ? xQ[0] : -1;
    const oExp = oQ.length === 3 ? oQ[0] : -1;

    for (let i = 0; i < 8; i++) {
      const L = LINES[i];
      let xCnt = 0, oCnt = 0, xHasExp = false, oHasExp = false;
      for (let k = 0; k < 3; k++) {
        const cell = L[k];
        if (xQ.includes(cell)) {
          xCnt++;
          if (cell === xExp) xHasExp = true;
        } else if (oQ.includes(cell)) {
          oCnt++;
          if (cell === oExp) oHasExp = true;
        }
      }
      if (oCnt === 2 && xCnt === 0) score += oHasExp ? 5 : 14;
      else if (xCnt === 2 && oCnt === 0) score -= xHasExp ? 5 : 14;
      else if (oCnt === 1 && xCnt === 0) score += oHasExp ? 1 : 2.5;
      else if (xCnt === 1 && oCnt === 0) score -= xHasExp ? 1 : 2.5;
    }
    if (oQ.includes(4) && oExp !== 4) score += 3;
    if (xQ.includes(4) && xExp !== 4) score -= 3;
    return score;
  }

  function legalMoves(xQ, oQ) {
    const out = [];
    for (let i = 0; i < 9; i++) {
      const c = MOVE_ORDER[i];
      if (!xQ.includes(c) && !oQ.includes(c)) out.push(c);
    }
    return out;
  }

  function searchRoot(xQ, oQ, isOTurn, maxDepth) {
    const t0 = performance.now();
    let nodes = 0;
    const moves = legalMoves(xQ, oQ);
    const scored = [];

    function alphabeta(xq, oq, depth, alpha, beta, maximizingO, ply) {
      nodes++;
      if (depth === 0) return evalHeuristic(xq, oq);

      const mvs = legalMoves(xq, oq);
      if (maximizingO) {
        let best = -Infinity;
        for (let i = 0; i < mvs.length; i++) {
          const mv = mvs[i];
          const noq = applyPiece(oq, mv);
          const val = getWinLine(noq)
            ? 100 - ply
            : alphabeta(xq, noq, depth - 1, alpha, beta, false, ply + 1);
          if (val > best) best = val;
          if (best > alpha) alpha = best;
          if (beta <= alpha) break;
        }
        return best;
      } else {
        let best = Infinity;
        for (let i = 0; i < mvs.length; i++) {
          const mv = mvs[i];
          const nxq = applyPiece(xq, mv);
          const val = getWinLine(nxq)
            ? -100 + ply
            : alphabeta(nxq, oq, depth - 1, alpha, beta, true, ply + 1);
          if (val < best) best = val;
          if (best < beta) beta = best;
          if (beta <= alpha) break;
        }
        return best;
      }
    }

    for (let i = 0; i < moves.length; i++) {
      const mv = moves[i];
      let val;
      if (isOTurn) {
        const noq = applyPiece(oQ, mv);
        val = getWinLine(noq)
          ? 100
          : alphabeta(xQ, noq, Math.max(0, maxDepth - 1), -Infinity, Infinity, false, 1);
      } else {
        const nxq = applyPiece(xQ, mv);
        val = getWinLine(nxq)
          ? -100
          : alphabeta(nxq, oQ, Math.max(0, maxDepth - 1), -Infinity, Infinity, true, 1);
      }
      scored.push({ move: mv, val });
    }

    const ms = Math.max(0.1, performance.now() - t0).toFixed(1);
    return { scored, nodes, ms };
  }

  function softmaxProbs(scored, maximize) {
    if (!scored.length) return new Map();
    const raw = scored.map(s => maximize ? s.val : -s.val);
    const maxV = Math.max.apply(null, raw);
    const temp = 10;
    const exps = raw.map(v => Math.exp(Math.max(-20, (v - maxV) / temp)));
    const sum = exps.reduce((a, b) => a + b, 0) || 1;
    const map = new Map();
    scored.forEach((s, idx) => {
      map.set(s.move, {
        prob: exps[idx] / sum,
        val: raw[idx],
        isWin: raw[idx] >= 90
      });
    });
    return map;
  }

  // =========================================================================
  // GAME 2 ENGINE: ONLINE MULTI-EXPERT PREDICTOR (HEDGE / MWU)
  // =========================================================================
  function createMindReaderEngine() {
    const experts = [
      { id: "freq", name: { en: "freq", zh: "頻率" }, weight: 1, c0: 1, c1: 1 },
      { id: "m1", name: { en: "markov-1", zh: "1階馬可夫" }, weight: 1, table: Object.create(null) },
      { id: "m2", name: { en: "markov-2", zh: "2階馬可夫" }, weight: 1, table: Object.create(null) },
      { id: "m3", name: { en: "markov-3", zh: "3階馬可夫" }, weight: 1, table: Object.create(null) },
      { id: "wsls", name: { en: "win-stay", zh: "勝負反應" }, weight: 1, table: Object.create(null) },
      { id: "run", name: { en: "streak", zh: "連擊反轉" }, weight: 1, table: Object.create(null) }
    ];

    const history = [];
    const outcomes = [];
    const accCurve = [];
    const eta = 0.35;
    const decay = 0.90;

    function readTable(tbl, key) {
      const rec = tbl[key];
      if (!rec) return 0.5;
      return (rec[1] + 0.6) / (rec[0] + rec[1] + 1.2);
    }

    function updateTable(tbl, key, actual) {
      let rec = tbl[key];
      if (!rec) {
        rec = [0, 0];
        tbl[key] = rec;
      }
      rec[0] *= decay;
      rec[1] *= decay;
      rec[actual] += 1;
    }

    function getRunKey() {
      if (history.length === 0) return "none";
      const last = history[history.length - 1];
      let len = 1;
      for (let i = history.length - 2; i >= 0; i--) {
        if (history[i] === last) len++;
        else break;
      }
      return `${last}_${Math.min(len, 4)}`;
    }

    function expertPredicts() {
      const n = history.length;
      return [
        experts[0].c1 / (experts[0].c0 + experts[0].c1),
        n >= 1 ? readTable(experts[1].table, String(history[n - 1])) : 0.5,
        n >= 2 ? readTable(experts[2].table, `${history[n - 2]}${history[n - 1]}`) : 0.5,
        n >= 3 ? readTable(experts[3].table, `${history[n - 3]}${history[n - 2]}${history[n - 1]}`) : 0.5,
        n >= 1 ? readTable(experts[4].table, `${history[n - 1]}_${outcomes[outcomes.length - 1]}`) : 0.5,
        n >= 1 ? readTable(experts[5].table, getRunKey()) : 0.5
      ];
    }

    let locked = null;

    function lockNext() {
      const preds = expertPredicts();
      let wSum = 0;
      let pRight = 0;
      for (let i = 0; i < experts.length; i++) {
        wSum += experts[i].weight;
        pRight += experts[i].weight * preds[i];
      }
      pRight = wSum > 0 ? pRight / wSum : 0.5;
      let choice;
      if (Math.abs(pRight - 0.5) < 0.004) {
        choice = Math.random() < 0.5 ? 0 : 1;
      } else {
        choice = pRight >= 0.5 ? 1 : 0;
      }
      const conf = choice === 1 ? pRight : 1 - pRight;
      locked = { choice, pRight, conf, preds };
      return locked;
    }

    lockNext();

    function getRankedExperts() {
      const sum = experts.reduce((a, e) => a + e.weight, 0) || 1;
      return experts
        .map(e => ({ id: e.id, name: e.name, weight: e.weight / sum }))
        .sort((a, b) => b.weight - a.weight);
    }

    function step(actual) {
      const current = locked;
      const hit = current.choice === actual ? 1 : 0;

      let wSum = 0;
      for (let i = 0; i < experts.length; i++) {
        const p = current.preds[i];
        const loss = actual === 1 ? (1 - p) : p;
        experts[i].weight *= Math.exp(-eta * loss);
        wSum += experts[i].weight;
      }
      for (let i = 0; i < experts.length; i++) {
        experts[i].weight = Math.max(0.03, experts[i].weight / (wSum || 1));
      }

      const n = history.length;
      experts[0].c0 = experts[0].c0 * decay + (actual === 0 ? 1 : 0);
      experts[0].c1 = experts[0].c1 * decay + (actual === 1 ? 1 : 0);
      if (n >= 1) updateTable(experts[1].table, String(history[n - 1]), actual);
      if (n >= 2) updateTable(experts[2].table, `${history[n - 2]}${history[n - 1]}`, actual);
      if (n >= 3) updateTable(experts[3].table, `${history[n - 3]}${history[n - 2]}${history[n - 1]}`, actual);
      if (n >= 1) updateTable(experts[4].table, `${history[n - 1]}_${outcomes[outcomes.length - 1]}`, actual);
      if (n >= 1) updateTable(experts[5].table, getRunKey(), actual);

      history.push(actual);
      outcomes.push(hit);
      const hits = outcomes.reduce((a, b) => a + b, 0);
      const acc = hits / outcomes.length;
      accCurve.push(acc);

      const nextLocked = lockNext();
      const ranked = getRankedExperts();

      return {
        predicted: current.choice,
        actual,
        hit: hit === 1,
        round: outcomes.length,
        hits,
        acc,
        nextConf: nextLocked.conf,
        topExpert: ranked[0],
        ranked
      };
    }

    return {
      step,
      getLocked: () => locked,
      getRankedExperts,
      getState: () => ({
        round: outcomes.length,
        hits: outcomes.reduce((a, b) => a + b, 0),
        outcomes: outcomes.slice(),
        accCurve: accCurve.slice(),
        conf: locked.conf
      })
    };
  }

  // =========================================================================
  // WIDGET MOUNT
  // =========================================================================
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function mountPortfolioAIWidget(container, options) {
    if (!container) return null;
    injectStyles();

    const opts = options || {};
    const sfx = createSoundFx();
    let lang = opts.lang === "zh" ? "zh" : "en";
    let activeTab = opts.defaultGame === "mind-reader" ? "mr" : "ttt";
    let soundOn = false;

    // Game 1 State
    let xQueue = [];
    let oQueue = [];
    let lastPlacedCell = -1;
    let tttTurn = "X";
    let tttWinner = null;
    let tttWinLine = null;
    let tttPeek = true;
    let tttHard = true;
    let tttThinking = false;
    let tttTimer = null;
    let tttWins = 0;
    let tttLosses = 0;
    let tttLastTele = null;

    // Game 2 State
    let mrEngine = createMindReaderEngine();
    let mrLast = null;

    container.innerHTML = `
      <aside class="aiw-card" aria-label="Interactive AI Mini-Games">
        <div class="aiw-head">
          <div class="aiw-title-wrap">
            <span class="aiw-dot"></span>
            <span data-aiw="title"></span>
          </div>
          <div class="aiw-head-right">
            <button type="button" class="aiw-icon-btn" data-action="sound" aria-label="Sound">♪</button>
            <div class="aiw-tabs" role="tablist">
              <button type="button" class="aiw-tab" role="tab" data-tab="ttt"></button>
              <button type="button" class="aiw-tab" role="tab" data-tab="mr"></button>
            </div>
          </div>
        </div>

        <!-- Panel 1: Infinity 3x3 -->
        <div data-panel="ttt" style="display:flex;flex-direction:column;gap:10px;">
          <div class="aiw-subbar">
            <span class="aiw-status" data-aiw="tttStatus"></span>
            <div class="aiw-controls">
              <button type="button" class="aiw-chip" data-action="ttt-peek"></button>
              <button type="button" class="aiw-chip" data-action="ttt-diff"></button>
              <button type="button" class="aiw-chip" data-action="ttt-reset"></button>
            </div>
          </div>
          <div class="aiw-board" data-aiw="board"></div>
          <p class="aiw-hint" data-aiw="tttHint"></p>
          <div class="aiw-foot">
            <span data-aiw="tttScore"></span>
            <span data-aiw="tttTele"></span>
          </div>
        </div>

        <!-- Panel 2: Mind Reader -->
        <div data-panel="mr" class="aiw-mr-wrap aiw-hidden">
          <div class="aiw-subbar">
            <span class="aiw-status" data-aiw="mrStatus"></span>
            <div class="aiw-controls">
              <button type="button" class="aiw-chip" data-action="mr-reset"></button>
            </div>
          </div>
          <div class="aiw-mr-stage">
            <div class="aiw-progress-track">
              <div class="aiw-progress-fill" data-aiw="mrProgress"></div>
            </div>
            <div class="aiw-mr-metrics">
              <div class="aiw-kpi">
                <span class="aiw-kpi-label" data-aiw="mrAccLabel"></span>
                <span class="aiw-kpi-val" data-aiw="mrAccVal">—</span>
              </div>
              <div class="aiw-kpi">
                <span class="aiw-kpi-label" data-aiw="mrRoundLabel"></span>
                <span class="aiw-kpi-val" data-aiw="mrRoundVal">0 / 20</span>
              </div>
              <div class="aiw-kpi">
                <span class="aiw-kpi-label" data-aiw="mrConfLabel"></span>
                <span class="aiw-kpi-val" data-aiw="mrConfVal">50%</span>
              </div>
            </div>
            <div class="aiw-canvas-wrap">
              <div class="aiw-canvas-head">
                <span data-aiw="mrChartTitle"></span>
                <span>50%</span>
              </div>
              <canvas class="aiw-spark" data-aiw="mrCanvas"></canvas>
            </div>
            <div class="aiw-mr-feedback" data-aiw="mrFeedback"></div>
            <div class="aiw-mr-btns">
              <button type="button" class="aiw-choice-btn" data-choice="0"></button>
              <button type="button" class="aiw-choice-btn" data-choice="1"></button>
            </div>
            <div class="aiw-experts-strip" data-aiw="mrExperts"></div>
            <div class="aiw-history" data-aiw="mrHistory"></div>
          </div>
          <p class="aiw-hint" data-aiw="mrHint"></p>
          <div class="aiw-foot">
            <span data-aiw="mrTele"></span>
          </div>
        </div>
      </aside>
    `;

    const q = sel => container.querySelector(sel);
    const boardEl = q('[data-aiw="board"]');
    const canvasEl = q('[data-aiw="mrCanvas"]');

    const cellEls = [];
    for (let i = 0; i < 9; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "aiw-cell";
      btn.setAttribute("data-idx", String(i));
      btn.addEventListener("click", () => handleHumanCellClick(i));
      boardEl.appendChild(btn);
      cellEls.push(btn);
    }

    function t() {
      return TEXT[lang] || TEXT.en;
    }

    // ---- Game 1 Render & Logic ----
    function resetTtt() {
      if (tttTimer) {
        clearTimeout(tttTimer);
        tttTimer = null;
      }
      xQueue = [];
      oQueue = [];
      lastPlacedCell = -1;
      tttTurn = "X";
      tttWinner = null;
      tttWinLine = null;
      tttThinking = false;
      tttLastTele = null;
      renderTtt();
    }

    function handleHumanCellClick(idx) {
      if (tttWinner || tttThinking || tttTurn !== "X") return;
      if (xQueue.includes(idx) || oQueue.includes(idx)) return;

      xQueue = applyPiece(xQueue, idx);
      lastPlacedCell = idx;
      const win = getWinLine(xQueue);
      if (win) {
        tttWinner = "X";
        tttWinLine = win;
        tttWins++;
        if (soundOn) sfx.win();
        renderTtt();
        return;
      }

      if (soundOn) sfx.tap();
      tttTurn = "O";
      tttThinking = true;
      renderTtt();

      tttTimer = setTimeout(() => {
        tttTimer = null;
        const depth = tttHard ? 6 : 2;
        const res = searchRoot(xQueue, oQueue, true, depth);
        let chosen = res.scored[0];

        if (tttHard) {
          const bestVal = Math.max.apply(null, res.scored.map(s => s.val));
          const ties = res.scored.filter(s => Math.abs(s.val - bestVal) < 0.001);
          chosen = ties[Math.floor(Math.random() * ties.length)];
        } else {
          const probs = softmaxProbs(res.scored, true);
          let r = Math.random();
          for (let i = 0; i < res.scored.length; i++) {
            const p = probs.get(res.scored[i].move).prob;
            r -= p;
            if (r <= 0) {
              chosen = res.scored[i];
              break;
            }
          }
        }

        const normEval = Math.max(-1, Math.min(1, chosen.val / 100));
        tttLastTele = { evalScore: normEval, nodes: res.nodes, ms: res.ms };

        oQueue = applyPiece(oQueue, chosen.move);
        lastPlacedCell = chosen.move;
        const aiWin = getWinLine(oQueue);
        if (aiWin) {
          tttWinner = "O";
          tttWinLine = aiWin;
          tttLosses++;
          if (soundOn) sfx.lose();
        } else {
          tttTurn = "X";
          if (soundOn) sfx.ai();
        }
        tttThinking = false;
        renderTtt();
      }, 160);
    }

    function renderTtt() {
      const dict = t();
      const statusEl = q('[data-aiw="tttStatus"]');
      statusEl.className = "aiw-status";
      if (tttWinner === "X") {
        statusEl.classList.add("win");
        statusEl.innerHTML = `<span class="aiw-status-pill">${dict.tttYouWin}</span>`;
      } else if (tttWinner === "O") {
        statusEl.classList.add("lose");
        statusEl.innerHTML = `<span class="aiw-status-pill">${dict.tttAiWin}</span>`;
      } else if (tttThinking) {
        statusEl.textContent = dict.tttAiTurn;
      } else {
        statusEl.textContent = dict.tttYourTurn;
      }

      const peekBtn = q('[data-action="ttt-peek"]');
      peekBtn.textContent = dict.tttPeek;
      peekBtn.classList.toggle("on", tttPeek);

      const diffBtn = q('[data-action="ttt-diff"]');
      diffBtn.textContent = tttHard ? dict.tttModeHard : dict.tttModeEasy;
      diffBtn.classList.toggle("on", tttHard);

      const resetBtn = q('[data-action="ttt-reset"]');
      resetBtn.textContent = tttWinner ? dict.tttRematch : dict.tttReset;
      resetBtn.classList.toggle("cta", Boolean(tttWinner));

      q('[data-aiw="tttHint"]').textContent = dict.tttHint;
      q('[data-aiw="tttScore"]').textContent = dict.tttScore(tttWins, tttLosses);
      q('[data-aiw="tttTele"]').textContent = tttLastTele
        ? dict.tttTele(tttLastTele.evalScore, tttLastTele.nodes, tttLastTele.ms)
        : dict.tttTeleInit(tttHard ? 6 : 2);

      let peekMap = null;
      let bestMove = -1;
      let maxProb = 0.01;
      if (tttPeek && !tttWinner && !tttThinking && tttTurn === "X") {
        const previewDepth = xQueue.length === 0 && oQueue.length === 0 ? 3 : 4;
        const peekRes = searchRoot(xQueue, oQueue, false, previewDepth);
        peekMap = softmaxProbs(peekRes.scored, false);
        peekMap.forEach((info, mv) => {
          if (info.prob > maxProb) {
            maxProb = info.prob;
            bestMove = mv;
          }
        });
      }

      const xExpiring = !tttWinner && xQueue.length === 3 ? xQueue[0] : -1;
      const oExpiring = !tttWinner && oQueue.length === 3 ? oQueue[0] : -1;

      for (let i = 0; i < 9; i++) {
        const el = cellEls[i];
        const isX = xQueue.includes(i);
        const isO = oQueue.includes(i);
        el.className = "aiw-cell";
        el.disabled = Boolean(tttWinner || tttThinking || isX || isO);
        el.innerHTML = "";

        if (isX || isO) {
          el.classList.add(isX ? "is-x" : "is-o");
          if (tttWinLine && tttWinLine.includes(i)) {
            el.classList.add(tttWinner === "X" ? "win-cell" : "lose-cell");
          } else if ((isX && i === xExpiring) || (isO && i === oExpiring)) {
            el.classList.add("expiring");
          }

          el.innerHTML = isX ? svgX(i === lastPlacedCell) : svgO(i === lastPlacedCell);

          if (!tttWinner && ((isX && i === xExpiring) || (isO && i === oExpiring))) {
            const tag = document.createElement("span");
            tag.className = "aiw-fade-tag";
            tag.textContent = dict.tttFade;
            el.appendChild(tag);
          }
        } else if (peekMap && peekMap.has(i)) {
          const info = peekMap.get(i);
          if (i === bestMove) el.classList.add("peek-best");
          if (info.isWin) el.classList.add("peek-win");
          const barPct = Math.max(10, Math.min(100, Math.round((info.prob / maxProb) * 100)));
          el.innerHTML = `
            <span class="aiw-peek">${info.isWin ? "WIN" : Math.round(info.prob * 100) + "%"}</span>
            <span class="aiw-peek-bar"><span class="aiw-peek-fill" style="width:${barPct}%"></span></span>
          `;
        }
      }
    }

    // ---- Game 2 Render & Logic ----
    function resetMr() {
      mrEngine = createMindReaderEngine();
      mrLast = null;
      renderMr();
    }

    function handleMrChoice(actual) {
      mrLast = mrEngine.step(actual);
      if (soundOn) {
        if (mrLast.round === 20) {
          if (mrLast.acc > 0.55) sfx.lose();
          else sfx.win();
        } else {
          mrLast.hit ? sfx.ai() : sfx.tap();
        }
      }
      renderMr();
    }

    function drawSparkline() {
      if (!canvasEl) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvasEl.getBoundingClientRect();
      const w = Math.max(180, Math.round(rect.width || 280));
      const h = 68;
      canvasEl.width = w * dpr;
      canvasEl.height = h * dpr;
      const ctx = canvasEl.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const cs = getComputedStyle(container);
      const borderCol = cs.getPropertyValue("--border-strong").trim() || "#cbd5e1";
      const accentCol = cs.getPropertyValue("--accent").trim() || "#1d4ed8";
      const okCol = cs.getPropertyValue("--ok").trim() || "#15803d";
      const amberCol = cs.getPropertyValue("--amber").trim() || "#b45309";
      const surfaceCol = cs.getPropertyValue("--surface").trim() || "#ffffff";

      const padX = 6;
      const padY = 8;
      const midY = Math.round(padY + 0.5 * (h - padY * 2)) + 0.5;

      // 50% dashed baseline
      ctx.save();
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(padX, midY);
      ctx.lineTo(w - padX, midY);
      ctx.stroke();
      ctx.restore();

      const st = mrEngine.getState();
      const pts = st.accCurve;
      if (!pts.length) return;

      const maxX = Math.max(20, pts.length);
      const lastAcc = pts[pts.length - 1];
      const lineCol = lastAcc > 0.52 ? amberCol : (lastAcc < 0.48 ? okCol : accentCol);

      const coords = pts.map((acc, idx) => ({
        x: padX + ((idx + 1) / maxX) * (w - padX * 2),
        y: padY + (1 - acc) * (h - padY * 2)
      }));

      // Soft translucent fill under curve (safe for any CSS color format)
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = lineCol;
      ctx.beginPath();
      ctx.moveTo(coords[0].x, h - padY);
      coords.forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(coords[coords.length - 1].x, h - padY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Main line
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      coords.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      // Terminal dot with crisp halo
      const end = coords[coords.length - 1];
      ctx.fillStyle = surfaceCol;
      ctx.beginPath();
      ctx.arc(end.x, end.y, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = lineCol;
      ctx.beginPath();
      ctx.arc(end.x, end.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    function renderMr() {
      const dict = t();
      const st = mrEngine.getState();

      const resetBtn = q('[data-action="mr-reset"]');
      resetBtn.textContent = st.round >= 20 ? dict.tttRematch : dict.tttReset;
      resetBtn.classList.toggle("cta", st.round >= 20);

      q('[data-aiw="mrAccLabel"]').textContent = dict.mrAcc;
      q('[data-aiw="mrRoundLabel"]').textContent = dict.mrRound;
      q('[data-aiw="mrConfLabel"]').textContent = dict.mrConf;
      q('[data-aiw="mrChartTitle"]').textContent = dict.mrChartTitle;
      q('[data-aiw="mrHint"]').textContent = dict.mrHint;
      q('[data-choice="0"]').textContent = dict.mrLeft;
      q('[data-choice="1"]').textContent = dict.mrRight;

      // Progress bar (0..20 rounds)
      const progEl = q('[data-aiw="mrProgress"]');
      const progPct = Math.min(100, (st.round / 20) * 100);
      progEl.style.width = `${progPct}%`;

      const accEl = q('[data-aiw="mrAccVal"]');
      accEl.className = "aiw-kpi-val";
      if (st.round === 0) {
        accEl.textContent = "—";
      } else {
        const pct = Math.round((st.hits / st.round) * 100);
        accEl.textContent = `${pct}%`;
        if (pct > 52) accEl.classList.add("ai-lead");
        else if (pct < 48) accEl.classList.add("human-lead");
      }

      q('[data-aiw="mrRoundVal"]').textContent = st.round <= 20 ? `${st.round} / 20` : `${st.round}`;
      q('[data-aiw="mrConfVal"]').textContent = `${Math.round(st.conf * 100)}%`;

      const statusEl = q('[data-aiw="mrStatus"]');
      statusEl.className = "aiw-status";
      if (st.round >= 20) {
        const pct = Math.round((st.hits / st.round) * 100);
        if (pct > 55) {
          statusEl.classList.add("lose");
          statusEl.innerHTML = `<span class="aiw-status-pill">${dict.mrVerdictAi(pct)}</span>`;
        } else if (pct < 45) {
          statusEl.classList.add("win");
          statusEl.innerHTML = `<span class="aiw-status-pill">${dict.mrVerdictHuman(pct)}</span>`;
        } else {
          statusEl.innerHTML = `<span class="aiw-status-pill">${dict.mrVerdictTie(pct)}</span>`;
        }
      } else {
        statusEl.textContent = dict.mrPrompt;
      }

      const fbEl = q('[data-aiw="mrFeedback"]');
      fbEl.className = "aiw-mr-feedback";
      if (!mrLast) {
        fbEl.textContent = dict.mrPrompt;
      } else {
        const uSym = mrLast.actual === 0 ? "←" : "→";
        const aSym = mrLast.predicted === 0 ? "←" : "→";
        fbEl.classList.add(mrLast.hit ? "hit" : "miss", "flash");
        fbEl.innerHTML = `
          <span>${dict.mrDuel(uSym, aSym)}</span>
          <span class="aiw-fb-badge">${mrLast.hit ? dict.mrHitBadge : dict.mrMissBadge}</span>
        `;
      }

      const expEl = q('[data-aiw="mrExperts"]');
      const ranked = mrLast ? mrLast.ranked : mrEngine.getRankedExperts();
      expEl.innerHTML = ranked.slice(0, 3).map((e, idx) =>
        `<span class="aiw-exp-pill${idx === 0 && st.round > 0 ? " top" : ""}">${e.name[lang] || e.name.en} ${Math.round(e.weight * 100)}%</span>`
      ).join("");

      const histEl = q('[data-aiw="mrHistory"]');
      const recent = st.outcomes.slice(-18);
      histEl.innerHTML = recent.map(h =>
        `<span class="aiw-pip ${h ? "hit" : "miss"}" title="${h ? "AI Hit" : "AI Miss"}">${h ? "✓" : "×"}</span>`
      ).join("");

      q('[data-aiw="mrTele"]').textContent = st.round > 0
        ? dict.mrTele(st.round)
        : dict.mrTeleInit;

      requestAnimationFrame(drawSparkline);
    }

    // ---- Shared Render & Tab Switch ----
    function renderAll() {
      const dict = t();
      q('[data-aiw="title"]').textContent = dict.title;
      const sndBtn = q('[data-action="sound"]');
      sndBtn.title = dict.soundTitle;
      sndBtn.classList.toggle("on", soundOn);

      const tabTtt = q('[data-tab="ttt"]');
      const tabMr = q('[data-tab="mr"]');
      tabTtt.textContent = dict.tabTtt;
      tabMr.textContent = dict.tabMr;
      tabTtt.classList.toggle("active", activeTab === "ttt");
      tabMr.classList.toggle("active", activeTab === "mr");
      tabTtt.setAttribute("aria-selected", String(activeTab === "ttt"));
      tabMr.setAttribute("aria-selected", String(activeTab === "mr"));

      q('[data-panel="ttt"]').classList.toggle("aiw-hidden", activeTab !== "ttt");
      q('[data-panel="mr"]').classList.toggle("aiw-hidden", activeTab !== "mr");

      renderTtt();
      renderMr();
    }

    // Event bindings
    container.querySelectorAll(".aiw-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-tab");
        renderAll();
      });
    });

    q('[data-action="sound"]').addEventListener("click", () => {
      soundOn = !soundOn;
      if (soundOn) sfx.tap();
      renderAll();
    });
    q('[data-action="ttt-peek"]').addEventListener("click", () => {
      tttPeek = !tttPeek;
      renderTtt();
    });
    q('[data-action="ttt-diff"]').addEventListener("click", () => {
      tttHard = !tttHard;
      renderTtt();
    });
    q('[data-action="ttt-reset"]').addEventListener("click", resetTtt);
    q('[data-action="mr-reset"]').addEventListener("click", resetMr);

    container.querySelectorAll("[data-choice]").forEach(btn => {
      btn.addEventListener("click", () => {
        handleMrChoice(Number(btn.getAttribute("data-choice")));
      });
    });

    function onKeyDown(e) {
      if (activeTab !== "mr") return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        handleMrChoice(0);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        handleMrChoice(1);
      }
    }
    window.addEventListener("keydown", onKeyDown);

    const themeObs = new MutationObserver(() => {
      if (activeTab === "mr") drawSparkline();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", () => {
      if (activeTab === "mr") drawSparkline();
    });

    renderAll();

    return {
      setLang(nextLang) {
        lang = nextLang === "zh" ? "zh" : "en";
        renderAll();
      },
      setGame(game) {
        activeTab = game === "mind-reader" ? "mr" : "ttt";
        renderAll();
      },
      destroy() {
        window.removeEventListener("keydown", onKeyDown);
        themeObs.disconnect();
        if (tttTimer) clearTimeout(tttTimer);
      }
    };
  }

  global.mountPortfolioAIWidget = mountPortfolioAIWidget;
})(window);
