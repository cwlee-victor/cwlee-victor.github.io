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
    @keyframes shake {
      0%, 100% { transform: translate(0, 0); }
      20% { transform: translate(-4px, 2px); }
      40% { transform: translate(4px, -3px); }
      60% { transform: translate(-3px, -2px); }
      80% { transform: translate(3px, 2px); }
    }
    @keyframes floatUp {
      0% { transform: translate(-50%, 0) scale(0.9); opacity: 1; }
      100% { transform: translate(-50%, -44px) scale(1.1); opacity: 0; }
    }
    @keyframes fishRipple {
      0% { transform: scale(0.84); opacity: 0.65; }
      100% { transform: scale(1.55); opacity: 0; }
    }

    .aiw-card {
      --danger: #dc2626;
      --danger-soft: rgba(220, 38, 38, 0.12);
      --purple: #7c3aed;
      --purple-soft: rgba(124, 58, 237, 0.12);
      --cyan: #0891b2;
      --cyan-soft: rgba(8, 145, 178, 0.12);
      background: var(--surface, #ffffff);
      border: 1px solid var(--border, #e4e4e7);
      border-radius: 16px;
      padding: 15px;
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
    [data-theme="dark"] .aiw-card {
      --danger: #f87171;
      --danger-soft: rgba(248, 113, 113, 0.14);
      --purple: #a78bfa;
      --purple-soft: rgba(167, 139, 250, 0.14);
      --cyan: #22d3ee;
      --cyan-soft: rgba(34, 211, 238, 0.14);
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
      user-select: none;
      -webkit-user-select: none;
      font-family: inherit;
    }
    .aiw-card .hidden, .aiw-hidden { display: none !important; }
    .aiw-card .shake { animation: shake 220ms ease; }

    /* Header & Unified 5-Game Switcher */
    .aiw-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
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
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      padding: 3px;
      border-radius: 10px;
      border: 1px solid var(--border, #e4e4e7);
      background: var(--bg, #fafaf9);
      gap: 2px;
    }
    .aiw-tab {
      border: 0;
      background: transparent;
      color: var(--muted, #64748b);
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 10.5px;
      font-weight: 700;
      padding: 6px 2px;
      border-radius: 7px;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-align: center;
    }
    .aiw-tab:hover { color: var(--fg, #0f172a); }
    .aiw-tab.active {
      background: var(--surface, #ffffff);
      color: var(--fg, #0f172a);
      box-shadow: var(--shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.08));
    }
    .aiw-panel {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    /* Subbar & Chips */
    .aiw-subbar, .aiw-card .row-between {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      min-height: 26px;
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
    .aiw-status.win .aiw-status-pill { background: var(--ok-soft); color: var(--ok); }
    .aiw-status.lose .aiw-status-pill { background: var(--amber-soft); color: var(--amber); }
    .aiw-controls { display: inline-flex; align-items: center; gap: 5px; }
    .aiw-chip, .aiw-card .chip {
      height: 26px;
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
    .aiw-chip:hover, .aiw-card .chip:hover { color: var(--fg); border-color: var(--border-strong); }
    .aiw-chip.on {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }
    .aiw-chip.cta {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    [data-theme="dark"] .aiw-chip.cta { color: #0b0f17; }

    /* ============================================================
       GAME 1: INFINITY 3x3
       ============================================================ */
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
    }
    .aiw-cell:hover:not(:disabled) {
      border-color: var(--accent);
      transform: translateY(-1px);
      box-shadow: 0 3px 10px var(--accent-soft);
    }
    .aiw-cell:active:not(:disabled) { transform: scale(0.96); }
    .aiw-cell:disabled { cursor: default; }
    .aiw-cell.is-x { border-color: var(--accent-border); background: var(--accent-soft); }
    .aiw-cell.is-o { border-color: var(--border-strong); background: var(--surface-subtle); }
    .aiw-cell.expiring { border-style: dashed; animation: aiw-pulse-ring 1.7s ease-in-out infinite; }
    .aiw-cell.win-cell { border-color: var(--ok); background: var(--ok-soft); animation: aiw-win-bounce 260ms ease both; opacity: 1 !important; }
    .aiw-cell.lose-cell { border-color: var(--amber); background: var(--amber-soft); animation: aiw-win-bounce 260ms ease both; opacity: 1 !important; }
    .aiw-svg-mark { width: 34px; height: 34px; display: block; }
    .aiw-svg-mark.fresh { animation: aiw-pop 210ms cubic-bezier(0.22, 1, 0.36, 1) both; }
    .aiw-cell.is-x .aiw-svg-mark { color: var(--accent); }
    .aiw-cell.is-o .aiw-svg-mark { color: var(--fg-secondary); }
    .aiw-cell.win-cell .aiw-svg-mark { color: var(--ok); }
    .aiw-cell.lose-cell .aiw-svg-mark { color: var(--amber); }
    .aiw-fade-tag {
      position: absolute;
      top: 4px;
      right: 5px;
      font-family: var(--font-mono);
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--muted);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 4px;
      padding: 0 4px;
      line-height: 1.45;
    }
    .aiw-peek {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      color: var(--muted);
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
      background: var(--surface-subtle);
      overflow: hidden;
    }
    .aiw-peek-fill { height: 100%; border-radius: 999px; background: var(--border-strong); transition: width 180ms ease; }
    .aiw-cell.peek-best { border-color: var(--accent-border); background: color-mix(in srgb, var(--accent) 6%, var(--surface)); }
    .aiw-cell.peek-best .aiw-peek { color: var(--accent); opacity: 1; }
    .aiw-cell.peek-best .aiw-peek-fill { background: var(--accent); }
    .aiw-cell.peek-win .aiw-peek { color: var(--ok); font-weight: 800; }
    .aiw-cell.peek-win .aiw-peek-fill { background: var(--ok); }

    /* ============================================================
       GAME 2: MIND READER
       ============================================================ */
    .aiw-mr-stage {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 13px;
      padding: 11px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .aiw-progress-track { height: 3px; border-radius: 999px; background: var(--surface-subtle); overflow: hidden; }
    .aiw-progress-fill { height: 100%; width: 0%; border-radius: 999px; background: var(--accent); transition: width 180ms ease; }
    .aiw-mr-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
    .aiw-kpi {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 9px;
      padding: 7px 9px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .aiw-kpi-label {
      font-family: var(--font-mono);
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .aiw-kpi-val { font-family: var(--font-mono); font-size: 15px; font-weight: 800; color: var(--fg); }
    .aiw-kpi-val.ai-lead { color: var(--amber); }
    .aiw-kpi-val.human-lead { color: var(--ok); }
    .aiw-canvas-wrap {
      background: var(--surface);
      border: 1px solid var(--border);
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
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--muted);
    }
    .aiw-spark { width: 100%; height: 68px; display: block; }
    .aiw-mr-feedback {
      font-family: var(--font-mono);
      font-size: 11.5px;
      padding: 7px 10px;
      border-radius: 9px;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--fg-secondary);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 34px;
    }
    .aiw-mr-feedback.flash { animation: aiw-flash 140ms ease; }
    .aiw-mr-feedback.hit { border-color: var(--amber-soft); background: var(--amber-soft); color: var(--amber); }
    .aiw-mr-feedback.miss { border-color: var(--ok-soft); background: var(--ok-soft); color: var(--ok); }
    .aiw-fb-badge { font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 999px; background: var(--surface); white-space: nowrap; }
    .aiw-mr-btns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .aiw-choice-btn {
      height: 44px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--fg);
      font-family: var(--font-mono);
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 100ms ease, border-color 140ms ease, background 140ms ease;
    }
    .aiw-choice-btn:hover { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); transform: translateY(-1px); }
    .aiw-choice-btn:active { transform: scale(0.97); }
    .aiw-experts-strip { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
    .aiw-exp-pill {
      font-family: var(--font-mono);
      font-size: 10px;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--muted);
    }
    .aiw-exp-pill.top { border-color: var(--accent-border); background: var(--accent-soft); color: var(--accent); font-weight: 700; }
    .aiw-history { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; min-height: 16px; }
    .aiw-pip {
      width: 15px;
      height: 15px;
      border-radius: 4px;
      font-family: var(--font-mono);
      font-size: 9px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .aiw-pip.hit { background: var(--amber-soft); color: var(--amber); }
    .aiw-pip.miss { background: var(--ok-soft); color: var(--ok); }

    /* ============================================================
       GAME 3: RUNAWAY REJECT BOSS (SCOPED TO .aiw-card)
       ============================================================ */
    .aiw-card .os-window {
      border-radius: 12px;
      border: 1px solid var(--border-strong);
      overflow: hidden;
      background: var(--bg);
      display: flex;
      flex-direction: column;
    }
    .aiw-card .os-titlebar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 10px;
      background: var(--surface-subtle);
      border-bottom: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--muted);
      gap: 6px;
    }
    .aiw-card .os-titlebar.chrome-win { flex-direction: row-reverse; }
    .aiw-card .os-titlebar.chrome-win .os-lights { gap: 4px; }
    .aiw-card .os-titlebar.chrome-win .os-light,
    .aiw-card .os-titlebar.chrome-linux .os-light,
    .aiw-card .os-titlebar.chrome-mobile .os-light {
      width: 20px;
      height: 17px;
      border-radius: 4px;
      background: var(--surface);
      border: 1px solid var(--border-strong);
      color: var(--fg-secondary);
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .aiw-card .os-titlebar.chrome-win .os-light.r:hover { background: #ef4444; color: #fff; border-color: #ef4444; }
    .aiw-card .os-titlebar.chrome-linux { background: #0f172a; color: #4ade80; border-bottom-color: #1e293b; }
    .aiw-card .os-titlebar.chrome-linux .os-light { background: #1e293b; color: #94a3b8; border-color: #334155; }
    .aiw-card .os-lights { display: inline-flex; gap: 5px; align-items: center; }
    .aiw-card .os-light {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      border: 0;
      padding: 0;
      cursor: pointer;
      font-size: 0;
      transition: transform 120ms ease;
    }
    .aiw-card .os-light:hover { transform: scale(1.18); }
    .aiw-card .os-light.r { background: #ef4444; }
    .aiw-card .os-light.y { background: #f59e0b; }
    .aiw-card .os-light.g { background: #22c55e; }
    .aiw-card .os-hp-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 7px 10px;
      border-bottom: 1px dashed var(--border);
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      background: var(--surface);
    }
    .aiw-card .hp-pips { display: inline-flex; gap: 4px; }
    .aiw-card .hp-pip { width: 18px; height: 7px; border-radius: 999px; background: var(--danger); transition: all 180ms ease; }
    .aiw-card .hp-pip.lost { background: var(--surface-subtle); opacity: 0.45; }
    .aiw-card .boss-arena {
      position: relative;
      height: 288px;
      overflow: hidden;
      background-image: radial-gradient(color-mix(in srgb, var(--border-strong) 55%, transparent) 1px, transparent 1px);
      background-size: 16px 16px;
      background-color: var(--bg);
      transition: background-color 220ms ease;
    }
    .aiw-card .boss-arena.frozen { background-color: color-mix(in srgb, var(--cyan) 12%, var(--bg)); }
    .aiw-card .boss-prompt-card {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: calc(100% - 22px);
      max-width: 340px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 14px;
      box-shadow: var(--shadow-md);
      z-index: 2;
      transition: top 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 260ms cubic-bezier(0.22, 1, 0.36, 1), padding 220ms ease;
    }
    .aiw-card .boss-prompt-card.awakened {
      top: 10px;
      transform: translateX(-50%);
      padding: 9px 11px;
      background: color-mix(in srgb, var(--surface) 92%, transparent);
      backdrop-filter: blur(6px);
    }
    .aiw-card .boss-prompt-q { margin: 0 0 9px; font-size: 13px; font-weight: 800; line-height: 1.38; color: var(--fg); }
    .aiw-card .boss-yes-row { display: flex; align-items: center; justify-content: flex-end; gap: 7px; flex-wrap: wrap; }
    .aiw-card .boss-prompt-card.awakened .boss-yes-row { justify-content: flex-start; }
    .aiw-card .boss-actor {
      position: absolute;
      z-index: 6;
      height: 34px;
      padding: 0 11px;
      border-radius: 9px;
      border: 1.5px solid var(--danger);
      background: var(--surface);
      color: var(--danger);
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      box-shadow: var(--shadow-md);
      white-space: nowrap;
      will-change: left, top, transform;
    }
    .aiw-card .boss-actor.shielded { border-color: var(--cyan); box-shadow: 0 0 0 4px var(--cyan-soft), var(--shadow-md); }
    .aiw-card .boss-actor.frozen { border-color: var(--cyan); background: var(--cyan-soft); color: var(--cyan); }
    .aiw-card .boss-actor.decoy { border-style: dashed; opacity: 0.9; }
    .aiw-card .boss-blocker {
      position: absolute;
      inset: 50px 14px 14px;
      z-index: 9;
      background: color-mix(in srgb, var(--surface) 96%, transparent);
      border: 2px solid var(--amber);
      border-radius: 11px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
      box-shadow: var(--shadow-md);
    }
    .aiw-card .boss-spark {
      position: absolute;
      font-family: var(--font-mono);
      font-size: 11.5px;
      font-weight: 800;
      pointer-events: none;
      z-index: 12;
      animation: floatUp 620ms ease-out forwards;
    }
    .aiw-card .boss-result {
      position: absolute;
      inset: 12px;
      z-index: 15;
      background: color-mix(in srgb, var(--surface) 96%, transparent);
      backdrop-filter: blur(6px);
      border: 1.5px dashed var(--ok);
      border-radius: 11px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
    }
    .aiw-card .boss-result h3 { margin: 0; font-size: 16px; color: var(--ok); }
    .aiw-card .boss-result p { margin: 0; font-size: 12px; color: var(--fg-secondary); }
    .aiw-card .rank-pill {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--ok-soft);
      color: var(--ok);
    }
    .aiw-card .skill-bar { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
    .aiw-card .skill-btn {
      height: 40px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1px;
    }
    .aiw-card .skill-btn:not(:disabled) { border-color: var(--accent-border); background: var(--accent-soft); color: var(--accent); }
    .aiw-card .skill-btn:disabled { opacity: 0.48; cursor: not-allowed; }
    .aiw-card .skill-cd { font-size: 9px; color: var(--muted); }
    .aiw-card .taunt-bar {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      padding: 6px 9px;
      border-radius: 8px;
      background: var(--amber-soft);
      color: var(--amber);
      text-align: center;
    }

    /* ============================================================
       GAME 4: CYBER WOODEN FISH (SCOPED TO .aiw-card)
       ============================================================ */
    .aiw-card .altar-hud { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .aiw-card .realm-badge {
      padding: 3px 9px;
      border-radius: 999px;
      font-family: var(--font-mono);
      font-size: 10.5px;
      font-weight: 800;
      background: var(--purple-soft);
      color: var(--purple);
    }
    .aiw-card .realm-progress-wrap { display: flex; flex-direction: column; gap: 4px; }
    .aiw-card .realm-bar { height: 5px; border-radius: 999px; background: var(--surface-subtle); overflow: hidden; }
    .aiw-card .realm-fill { height: 100%; width: 0%; background: linear-gradient(90deg, var(--accent), var(--purple)); transition: width 180ms ease; }
    .aiw-card .fish-altar {
      position: relative;
      height: 244px;
      border-radius: 13px;
      border: 1px solid var(--border);
      background: radial-gradient(circle at 50% 55%, var(--accent-soft), var(--bg) 72%);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transition: background 320ms ease, border-color 220ms ease;
    }
    .aiw-card .fish-altar.realm-1 { background: radial-gradient(circle at 50% 55%, var(--cyan-soft), var(--bg) 72%); }
    .aiw-card .fish-altar.realm-2 { background: radial-gradient(circle at 50% 55%, var(--amber-soft), var(--bg) 72%); }
    .aiw-card .fish-altar.realm-3 { background: radial-gradient(circle at 50% 55%, var(--purple-soft), var(--bg) 72%); }
    .aiw-card .fish-altar.realm-4 { background: radial-gradient(circle at 50% 55%, var(--ok-soft), var(--bg) 72%); }
    .aiw-card .fish-altar.tribulation { border-color: var(--danger); background: radial-gradient(circle at 50% 50%, var(--danger-soft), #14080e 80%); }
    .aiw-card .fish-orbit-layer { position: absolute; inset: 0; pointer-events: none; }
    .aiw-card .fish-bot-dot {
      position: absolute;
      left: 50%;
      top: 52%;
      width: 10px;
      height: 10px;
      margin: -5px 0 0 -5px;
      border-radius: 999px;
      background: var(--accent);
      box-shadow: 0 0 8px var(--accent);
    }
    .aiw-card .fish-crit-ring {
      position: absolute;
      width: 154px;
      height: 154px;
      border-radius: 999px;
      border: 3px solid #f59e0b;
      box-shadow: 0 0 14px rgba(245, 158, 11, 0.45);
      pointer-events: none;
      opacity: 0;
      transform: scale(1.65);
    }
    .aiw-card .fish-crit-target {
      position: absolute;
      width: 146px;
      height: 146px;
      border-radius: 999px;
      border: 1.5px dashed color-mix(in srgb, var(--amber) 45%, transparent);
      pointer-events: none;
    }
    .aiw-card .fish-ripple {
      position: absolute;
      width: 136px;
      height: 136px;
      border-radius: 999px;
      border: 2px solid var(--accent);
      opacity: 0;
      pointer-events: none;
    }
    .aiw-card .fish-ripple.go { animation: fishRipple 360ms ease-out; }
    .aiw-card .fish-btn {
      position: relative;
      z-index: 3;
      width: 150px;
      height: 122px;
      border: 0;
      background: transparent;
      cursor: pointer;
      padding: 0;
      transition: transform 80ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .aiw-card .fish-btn.knocked { transform: scale(0.9, 0.85); }
    .aiw-card .fish-mallet {
      position: absolute;
      right: calc(50% - 96px);
      top: 34px;
      width: 52px;
      height: 52px;
      z-index: 4;
      pointer-events: none;
      transform-origin: 85% 85%;
      transform: rotate(24deg);
      transition: transform 70ms ease-out;
    }
    .aiw-card .fish-mallet.hit { transform: rotate(-18deg); }
    .aiw-card .fish-float {
      position: absolute;
      top: 42%;
      z-index: 6;
      font-family: var(--font-mono);
      font-size: 12.5px;
      font-weight: 800;
      color: var(--accent);
      pointer-events: none;
      white-space: nowrap;
      animation: floatUp 820ms ease-out forwards;
    }
    .aiw-card .fish-float.crit { color: #f59e0b; font-size: 15px; }
    .aiw-card .fish-float.bad { color: var(--danger); font-size: 13.5px; }
    .aiw-card .fish-trib-bar {
      position: absolute;
      left: 10px;
      right: 10px;
      top: 8px;
      z-index: 8;
      background: color-mix(in srgb, var(--surface) 95%, transparent);
      border: 1.5px solid var(--danger);
      border-radius: 9px;
      padding: 7px 9px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .aiw-card .fish-trib-top { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10.5px; font-weight: 800; color: var(--danger); }
    .aiw-card .fish-event {
      min-height: 24px;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      padding: 4px 8px;
      text-align: center;
    }
    .aiw-card .fish-event.good { background: var(--ok-soft); color: var(--ok); }
    .aiw-card .fish-event.bad { background: var(--danger-soft); color: var(--danger); }
    .aiw-card .fish-shop { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
    .aiw-card .fish-upg {
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      border-radius: 9px;
      padding: 7px 8px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 2px;
      text-align: left;
      opacity: 0.52;
      transition: all 140ms ease;
    }
    .aiw-card .fish-upg.can-buy { opacity: 1; border-color: var(--accent-border); background: var(--accent-soft); }
    .aiw-card .fish-upg-name { font-size: 11px; font-weight: 800; }
    .aiw-card .fish-upg-meta { font-family: var(--font-mono); font-size: 10px; color: var(--muted); }
    .aiw-card .fish-end-modal {
      position: absolute;
      inset: 10px;
      z-index: 12;
      background: color-mix(in srgb, var(--surface) 96%, transparent);
      backdrop-filter: blur(6px);
      border: 1.5px solid var(--purple);
      border-radius: 11px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-align: center;
    }
    .aiw-card .fish-end-modal h3 { margin: 0; font-size: 15px; color: var(--purple); }
    .aiw-card .fish-end-modal p { margin: 0; font-size: 11.5px; color: var(--fg-secondary); }
    .aiw-card .fish-end-btns { display: inline-flex; gap: 7px; margin-top: 3px; }

    /* ============================================================
       GAME 5: DON'T HIT NaN (SCOPED TO .aiw-card)
       ============================================================ */
    .aiw-card .nan-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
    .aiw-card .kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 6px 7px; }
    .aiw-card .kpi-l { font-family: var(--font-mono); font-size: 9px; font-weight: 700; color: var(--muted); text-transform: uppercase; }
    .aiw-card .kpi-v { font-family: var(--font-mono); font-size: 12.5px; font-weight: 800; white-space: nowrap; }
    .aiw-card .nan-stage {
      position: relative;
      border-radius: 12px;
      border: 1.5px solid var(--border);
      background: var(--bg);
      overflow: hidden;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }
    .aiw-card .nan-stage.hot { border-color: var(--danger); box-shadow: 0 0 0 3px var(--danger-soft); }
    .aiw-card .nan-stage.cold { border-color: var(--cyan); box-shadow: 0 0 0 3px var(--cyan-soft); }
    .aiw-card .nan-stage.sweet { border-color: var(--ok); }
    .aiw-card .nan-canvas { width: 100%; height: 186px; display: block; cursor: pointer; touch-action: none; }
    .aiw-card .nan-popup {
      position: absolute;
      left: 8px;
      right: 8px;
      top: 8px;
      background: var(--surface);
      border: 1.5px solid var(--danger);
      border-radius: 10px;
      padding: 8px 10px;
      box-shadow: var(--shadow-md);
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 6;
    }
    .aiw-card .nan-popup.bonus { border-color: var(--ok); }
    .aiw-card .nan-popup.choice { border-color: var(--purple); }
    .aiw-card .nan-pop-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
    .aiw-card .nan-pop-msg { font-size: 12px; font-weight: 800; color: var(--fg); }
    .aiw-card .nan-pop-btns { display: inline-flex; gap: 5px; }
    .aiw-card .nan-pop-btn {
      border: 0;
      border-radius: 7px;
      background: var(--danger);
      color: #ffffff;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;
      padding: 5px 9px;
      cursor: pointer;
      white-space: nowrap;
    }
    .aiw-card .nan-pop-btn.good { background: var(--ok); }
    .aiw-card .nan-pop-btn.alt { background: var(--surface-subtle); color: var(--fg); border: 1px solid var(--border); }
    .aiw-card .nan-fuse-track { height: 4px; border-radius: 999px; background: var(--surface-subtle); overflow: hidden; }
    .aiw-card .nan-fuse-fill { height: 100%; width: 100%; background: var(--danger); }
    .aiw-card .nan-overlay {
      position: absolute;
      inset: 0;
      background: color-mix(in srgb, var(--surface) 90%, transparent);
      backdrop-filter: blur(5px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 14px;
      text-align: center;
      z-index: 8;
    }
    .aiw-card .nan-overlay h3 { margin: 0; font-size: 16px; }
    .aiw-card .nan-overlay p { margin: 0; font-size: 12px; color: var(--fg-secondary); max-width: 300px; }
    .aiw-card .nan-controls-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .aiw-card .nan-boost {
      width: 100%;
      height: 48px;
      border-radius: 11px;
      border: 1.5px solid var(--accent-border);
      background: var(--accent-soft);
      color: var(--accent);
      font-family: var(--font-mono);
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      touch-action: none;
      -webkit-touch-callout: none;
      transition: transform 80ms ease, background 100ms ease;
    }
    .aiw-card .nan-boost.holding { background: var(--accent); color: #ffffff; transform: scale(0.985); }
    [data-theme="dark"] .aiw-card .nan-boost.holding { color: #0b0f17; }

    /* Shared Footer, Hint, Codex & Floating Toast */
    .aiw-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding-top: 8px;
      border-top: 1px dashed var(--border);
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--muted);
    }
    .aiw-hint, .aiw-card .hint {
      font-family: var(--font-sans);
      font-size: 11.5px;
      color: var(--muted);
      margin: 0;
      line-height: 1.45;
    }
    .aiw-card .codex-wrap { border-top: 1px dashed var(--border); padding-top: 9px; display: flex; flex-direction: column; gap: 8px; }
    .aiw-card .codex-toggle {
      width: 100%;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      border-radius: 9px;
      padding: 7px 10px;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .aiw-card .codex-arrow { color: var(--accent); font-size: 10.5px; }
    .aiw-card .codex-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; max-height: 220px; overflow-y: auto; }
    .aiw-card .codex-item {
      border: 1px dashed var(--border);
      background: var(--bg);
      border-radius: 9px;
      padding: 7px 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      opacity: 0.75;
    }
    .aiw-card .codex-item.unlocked { border-style: solid; border-color: var(--accent-border); background: var(--accent-soft); opacity: 1; }
    .aiw-card .codex-top { display: flex; align-items: center; justify-content: space-between; font-family: var(--font-mono); font-size: 9.5px; color: var(--muted); }
    .aiw-card .codex-emoji { font-size: 13px; }
    .aiw-card .codex-name { font-size: 11px; font-weight: 800; color: var(--fg); line-height: 1.25; }
    .aiw-card .codex-desc { font-size: 10px; color: var(--fg-secondary); line-height: 1.35; }

    .ending-toast {
      position: fixed;
      left: 50%;
      bottom: 18px;
      transform: translate(-50%, 16px);
      opacity: 0;
      z-index: 90;
      background: var(--fg);
      color: var(--bg);
      border-radius: 14px;
      padding: 10px 16px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
      display: flex;
      align-items: center;
      gap: 10px;
      max-width: calc(100vw - 28px);
      transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
      pointer-events: none;
    }
    .ending-toast.show { transform: translate(-50%, 0); opacity: 1; }
    .et-emoji { font-size: 22px; line-height: 1; }
    .et-tag { font-family: var(--font-mono); font-size: 10px; font-weight: 800; opacity: 0.78; }
    .et-title { font-size: 13.5px; font-weight: 800; line-height: 1.2; }

    @media print {
      .aiw-card, .ending-toast { display: none !important; }
    }
  `;

  const TEXT = {
    en: {
      title: "Playground",
      tabTtt: "3×3 AI",
      tabMr: "Mind",
      tabBoss: "Reject",
      tabFish: "Fish",
      tabNan: "NaN",
      soundTitle: "Toggle sound",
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
      title: "互動遊樂場",
      tabTtt: "三子 AI",
      tabMr: "讀心 AI",
      tabBoss: "拒絕掣",
      tabFish: "木魚",
      tabNan: "煉丹",
      soundTitle: "開關音效",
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
        if (xQ.includes(cell)) { xCnt++; if (cell === xExp) xHasExp = true; }
        else if (oQ.includes(cell)) { oCnt++; if (cell === oExp) oHasExp = true; }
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
          const val = getWinLine(noq) ? 100 - ply : alphabeta(xq, noq, depth - 1, alpha, beta, false, ply + 1);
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
          const val = getWinLine(nxq) ? -100 + ply : alphabeta(nxq, oq, depth - 1, alpha, beta, true, ply + 1);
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
        val = getWinLine(noq) ? 100 : alphabeta(xQ, noq, Math.max(0, maxDepth - 1), -Infinity, Infinity, false, 1);
      } else {
        const nxq = applyPiece(xQ, mv);
        val = getWinLine(nxq) ? -100 : alphabeta(nxq, oQ, Math.max(0, maxDepth - 1), -Infinity, Infinity, true, 1);
      }
      scored.push({ move: mv, val });
    }
    return { scored, nodes, ms: Math.max(0.1, performance.now() - t0).toFixed(1) };
  }

  function softmaxProbs(scored, maximize) {
    if (!scored.length) return new Map();
    const raw = scored.map(s => maximize ? s.val : -s.val);
    const maxV = Math.max.apply(null, raw);
    const exps = raw.map(v => Math.exp(Math.max(-20, (v - maxV) / 10)));
    const sum = exps.reduce((a, b) => a + b, 0) || 1;
    const map = new Map();
    scored.forEach((s, idx) => {
      map.set(s.move, { prob: exps[idx] / sum, val: raw[idx], isWin: raw[idx] >= 90 });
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
      return rec ? (rec[1] + 0.6) / (rec[0] + rec[1] + 1.2) : 0.5;
    }

    function updateTable(tbl, key, actual) {
      let rec = tbl[key];
      if (!rec) { rec = [0, 0]; tbl[key] = rec; }
      rec[0] *= decay;
      rec[1] *= decay;
      rec[actual] += 1;
    }

    function getRunKey() {
      if (!history.length) return "none";
      const last = history[history.length - 1];
      let len = 1;
      for (let i = history.length - 2; i >= 0; i--) {
        if (history[i] === last) len++; else break;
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
      let wSum = 0, pRight = 0;
      for (let i = 0; i < experts.length; i++) {
        wSum += experts[i].weight;
        pRight += experts[i].weight * preds[i];
      }
      pRight = wSum > 0 ? pRight / wSum : 0.5;
      const choice = Math.abs(pRight - 0.5) < 0.004 ? (Math.random() < 0.5 ? 0 : 1) : (pRight >= 0.5 ? 1 : 0);
      locked = { choice, pRight, conf: choice === 1 ? pRight : 1 - pRight, preds };
      return locked;
    }
    lockNext();

    function getRankedExperts() {
      const sum = experts.reduce((a, e) => a + e.weight, 0) || 1;
      return experts.map(e => ({ id: e.id, name: e.name, weight: e.weight / sum })).sort((a, b) => b.weight - a.weight);
    }

    function step(actual) {
      const current = locked;
      const hit = current.choice === actual ? 1 : 0;
      let wSum = 0;
      for (let i = 0; i < experts.length; i++) {
        const p = current.preds[i];
        experts[i].weight *= Math.exp(-eta * (actual === 1 ? (1 - p) : p));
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
      return { predicted: current.choice, actual, hit: hit === 1, round: outcomes.length, hits, acc, nextConf: nextLocked.conf, topExpert: ranked[0], ranked };
    }

    return {
      step,
      getLocked: () => locked,
      getRankedExperts,
      getState: () => ({ round: outcomes.length, hits: outcomes.reduce((a, b) => a + b, 0), outcomes: outcomes.slice(), accCurve: accCurve.slice(), conf: locked.conf })
    };
  }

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
    const hasMemeGames = Boolean(global.initBossGame && global.initFishGame && global.initNanGame && global.MemeAudio && global.MemeEndings);
    let lang = opts.lang === "zh" ? "zh" : "en";
    let activeTab = opts.defaultGame || "ttt";
    let soundOn = false;

    if (global.MemeAudio) global.MemeAudio.setEnabled(false);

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

    const memeTabsHtml = hasMemeGames ? `
      <button type="button" class="aiw-tab" role="tab" data-tab="boss"></button>
      <button type="button" class="aiw-tab" role="tab" data-tab="fish"></button>
      <button type="button" class="aiw-tab" role="tab" data-tab="nan"></button>
    ` : "";

    const memePanelsHtml = hasMemeGames ? `
      <!-- Panel 3: Runaway Reject Boss -->
      <div data-panel="boss" class="aiw-panel aiw-hidden">
        <div class="row-between">
          <span id="boss-scenario-tag" style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--muted);"></span>
          <button id="boss-restart-top" type="button" class="chip">Reset ↻</button>
        </div>
        <div id="boss-window" class="os-window">
          <div id="boss-titlebar" class="os-titlebar">
            <span class="os-lights">
              <button id="os-btn-r" type="button" class="os-light r" title="Close">×</button>
              <button id="os-btn-y" type="button" class="os-light y" title="Minimize">─</button>
              <button id="os-btn-g" type="button" class="os-light g" title="Fullscreen">□</button>
            </span>
            <span id="boss-win-title"></span>
            <span id="boss-timer"></span>
          </div>
          <div id="boss-hp-row" class="os-hp-row hidden">
            <span id="boss-phase-label"></span>
            <div id="boss-hp-pips" class="hp-pips"></div>
          </div>
          <div id="boss-arena" class="boss-arena">
            <div id="boss-prompt" class="boss-prompt-card">
              <p id="boss-q" class="boss-prompt-q"></p>
              <div id="boss-init-actions" class="boss-yes-row">
                <button id="boss-yes" type="button" class="btn btn-primary btn-sm"></button>
                <button id="boss-target" type="button" class="btn btn-sm"></button>
              </div>
            </div>
            <div id="boss-blocker" class="boss-blocker hidden">
              <strong id="boss-blk-title" style="font-size:13.5px;"></strong>
              <small id="boss-blk-sub" style="color:var(--muted);font-size:11.5px;"></small>
              <button id="boss-blk-btn" type="button" class="btn btn-primary btn-sm"></button>
            </div>
            <div id="boss-result" class="boss-result hidden">
              <h3 id="boss-res-title"></h3>
              <p id="boss-res-body"></p>
              <span id="boss-res-rank" class="rank-pill"></span>
              <button id="boss-replay" type="button" class="btn btn-primary btn-sm"></button>
            </div>
          </div>
        </div>
        <div id="boss-skill-bar" class="skill-bar hidden">
          <button id="sk-freeze" type="button" class="skill-btn"><span>❄️ Freeze</span><span class="skill-cd" id="cd-freeze">READY</span></button>
          <button id="sk-magnet" type="button" class="skill-btn"><span>🧲 Magnet</span><span class="skill-cd" id="cd-magnet">READY</span></button>
          <button id="sk-kill9" type="button" class="skill-btn"><span>⚡ kill -9</span><span class="skill-cd" id="cd-kill9">READY</span></button>
        </div>
        <div id="boss-taunt" class="taunt-bar hidden"></div>
        <div id="boss-codex"></div>
      </div>

      <!-- Panel 4: Cyber Wooden Fish -->
      <div data-panel="fish" class="aiw-panel aiw-hidden">
        <div class="row-between">
          <span id="fish-skin-tag" style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--muted);"></span>
          <button id="fish-reset" type="button" class="chip">Reset</button>
        </div>
        <div class="altar-hud">
          <div>
            <span id="fish-score" style="font-family:var(--font-mono);font-size:28px;font-weight:800;line-height:1;">0</span>
            <span id="fish-unit" style="font-size:11.5px;font-weight:700;color:var(--muted);margin-left:4px;"></span>
          </div>
          <span id="fish-realm" class="realm-badge"></span>
        </div>
        <div class="realm-progress-wrap">
          <div class="row-between" style="font-family:var(--font-mono);font-size:10px;color:var(--muted);">
            <span id="fish-rate"></span>
            <span id="fish-next-realm"></span>
          </div>
          <div class="realm-bar"><div id="fish-realm-fill" class="realm-fill"></div></div>
        </div>
        <div id="fish-altar" class="fish-altar">
          <div id="fish-orbits" class="fish-orbit-layer"></div>
          <div class="fish-crit-target"></div>
          <div id="fish-crit-ring" class="fish-crit-ring"></div>
          <div id="fish-ripple" class="fish-ripple"></div>
          <div id="fish-trib" class="fish-trib-bar hidden">
            <div class="fish-trib-top">
              <span id="fish-trib-msg"></span>
              <span id="fish-trib-cnt"></span>
            </div>
            <div class="nan-fuse-track"><div id="fish-trib-fuse" class="nan-fuse-fill"></div></div>
          </div>
          <button id="fish-btn" class="fish-btn" type="button" aria-label="Knock wooden fish">
            <svg viewBox="0 0 180 140" width="150" height="122" fill="none">
              <path d="M26 78 C26 36, 62 18, 98 20 C138 22, 160 44, 160 76 C160 106, 134 122, 92 122 C54 122, 26 106, 26 78 Z" fill="var(--surface)" stroke="var(--fg)" stroke-width="5"/>
              <path d="M98 78 L158 74" stroke="var(--fg)" stroke-width="5" stroke-linecap="round"/>
              <circle cx="96" cy="78" r="7.5" fill="var(--accent)"/>
              <path d="M54 50 C68 42, 86 42, 102 48" stroke="var(--muted)" stroke-width="3.5" stroke-linecap="round"/>
              <circle cx="58" cy="70" r="4.5" fill="var(--fg)"/>
            </svg>
          </button>
          <svg id="fish-mallet" class="fish-mallet" viewBox="0 0 64 64" fill="none">
            <line x1="16" y1="16" x2="54" y2="54" stroke="var(--fg)" stroke-width="5" stroke-linecap="round"/>
            <circle cx="16" cy="16" r="10" fill="var(--accent)" stroke="var(--fg)" stroke-width="3.5"/>
          </svg>
          <div id="fish-end-modal" class="fish-end-modal hidden">
            <div id="fish-end-emoji" style="font-size:24px;line-height:1;"></div>
            <h3 id="fish-end-title"></h3>
            <p id="fish-end-desc"></p>
            <div class="fish-end-btns">
              <button id="fish-end-keep" type="button" class="btn btn-primary btn-sm"></button>
              <button id="fish-end-reborn" type="button" class="btn btn-sm"></button>
            </div>
          </div>
        </div>
        <div id="fish-event" class="fish-event"></div>
        <div id="fish-shop" class="fish-shop"></div>
        <p id="fish-hint" class="hint"></p>
        <div id="fish-codex"></div>
      </div>

      <!-- Panel 5: Don't Hit NaN -->
      <div data-panel="nan" class="aiw-panel aiw-hidden">
        <div class="row-between">
          <span id="nan-job-tag" style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:var(--muted);"></span>
        </div>
        <div class="nan-kpis">
          <div class="kpi"><div class="kpi-l">Epoch</div><div id="nan-epoch" class="kpi-v">0/100</div></div>
          <div class="kpi"><div class="kpi-l">Stage</div><div id="nan-stage-name" class="kpi-v">Warmup</div></div>
          <div class="kpi"><div class="kpi-l">Loss</div><div id="nan-loss" class="kpi-v">3.20</div></div>
          <div class="kpi"><div class="kpi-l">Best</div><div id="nan-best" class="kpi-v">Ep 0</div></div>
        </div>
        <div id="nan-stage" class="nan-stage">
          <canvas id="nan-canvas" class="nan-canvas"></canvas>
          <div id="nan-popup" class="nan-popup hidden">
            <div class="nan-pop-row">
              <span id="nan-pop-msg" class="nan-pop-msg"></span>
              <div class="nan-pop-btns">
                <button id="nan-pop-btn1" type="button" class="nan-pop-btn"></button>
                <button id="nan-pop-btn2" type="button" class="nan-pop-btn alt hidden"></button>
              </div>
            </div>
            <div class="nan-fuse-track"><div id="nan-pop-fuse" class="nan-fuse-fill"></div></div>
          </div>
          <div id="nan-overlay" class="nan-overlay">
            <h3 id="nan-ov-title"></h3>
            <p id="nan-ov-desc"></p>
            <button id="nan-start-btn" type="button" class="btn btn-primary btn-sm"></button>
          </div>
        </div>
        <div class="nan-controls-row">
          <button id="nan-clip-btn" type="button" class="skill-btn"><span>🧊 Grad Clip</span><span class="skill-cd" id="cd-clip">READY</span></button>
          <button id="nan-ckpt-btn" type="button" class="skill-btn"><span>💾 Save Ckpt</span><span class="skill-cd" id="cd-ckpt">1 LEFT</span></button>
        </div>
        <button id="nan-boost" type="button" class="nan-boost"></button>
        <p id="nan-hint" class="hint"></p>
        <div id="nan-codex"></div>
      </div>
    ` : "";

    container.innerHTML = `
      <aside class="aiw-card" aria-label="Interactive Mini-Game Playground">
        <div class="aiw-head">
          <div class="aiw-title-wrap">
            <span class="aiw-dot"></span>
            <span data-aiw="title"></span>
          </div>
          <div class="aiw-head-right">
            <button type="button" class="aiw-icon-btn" data-action="sound" aria-label="Sound">🔇</button>
          </div>
        </div>

        <div class="aiw-tabs" role="tablist" style="${hasMemeGames ? "" : "grid-template-columns:repeat(2,minmax(0,1fr));"}">
          <button type="button" class="aiw-tab" role="tab" data-tab="ttt"></button>
          <button type="button" class="aiw-tab" role="tab" data-tab="mr"></button>
          ${memeTabsHtml}
        </div>

        <!-- Panel 1: Infinity 3x3 -->
        <div data-panel="ttt" class="aiw-panel">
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
        <div data-panel="mr" class="aiw-panel aiw-hidden">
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
              <div class="aiw-kpi"><span class="aiw-kpi-label" data-aiw="mrAccLabel"></span><span class="aiw-kpi-val" data-aiw="mrAccVal">—</span></div>
              <div class="aiw-kpi"><span class="aiw-kpi-label" data-aiw="mrRoundLabel"></span><span class="aiw-kpi-val" data-aiw="mrRoundVal">0 / 20</span></div>
              <div class="aiw-kpi"><span class="aiw-kpi-label" data-aiw="mrConfLabel"></span><span class="aiw-kpi-val" data-aiw="mrConfVal">50%</span></div>
            </div>
            <div class="aiw-canvas-wrap">
              <div class="aiw-canvas-head"><span data-aiw="mrChartTitle"></span><span>50%</span></div>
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
          <div class="aiw-foot"><span data-aiw="mrTele"></span></div>
        </div>

        ${memePanelsHtml}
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

    // Mount embedded meme games (paused initially unless activeTab matches!)
    let gBoss = null, gFish = null, gNan = null;
    if (hasMemeGames) {
      const memeCtx = {
        getLang: () => lang,
        isActive: (name) => activeTab === name
      };
      gBoss = global.initBossGame(memeCtx);
      gFish = global.initFishGame(memeCtx);
      gNan = global.initNanGame(memeCtx);
      gBoss.setActive(activeTab === "boss");
      gFish.setActive(activeTab === "fish");
      gNan.setActive(activeTab === "nan");
    }

    function t() { return TEXT[lang] || TEXT.en; }

    function resetTtt() {
      if (tttTimer) { clearTimeout(tttTimer); tttTimer = null; }
      xQueue = []; oQueue = []; lastPlacedCell = -1;
      tttTurn = "X"; tttWinner = null; tttWinLine = null;
      tttThinking = false; tttLastTele = null;
      renderTtt();
    }

    function handleHumanCellClick(idx) {
      if (tttWinner || tttThinking || tttTurn !== "X") return;
      if (xQueue.includes(idx) || oQueue.includes(idx)) return;

      xQueue = applyPiece(xQueue, idx);
      lastPlacedCell = idx;
      const win = getWinLine(xQueue);
      if (win) {
        tttWinner = "X"; tttWinLine = win; tttWins++;
        if (soundOn) sfx.win();
        renderTtt();
        return;
      }
      if (soundOn) sfx.tap();
      tttTurn = "O"; tttThinking = true;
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
            r -= probs.get(res.scored[i].move).prob;
            if (r <= 0) { chosen = res.scored[i]; break; }
          }
        }
        tttLastTele = { evalScore: Math.max(-1, Math.min(1, chosen.val / 100)), nodes: res.nodes, ms: res.ms };
        oQueue = applyPiece(oQueue, chosen.move);
        lastPlacedCell = chosen.move;
        const aiWin = getWinLine(oQueue);
        if (aiWin) { tttWinner = "O"; tttWinLine = aiWin; tttLosses++; if (soundOn) sfx.lose(); }
        else { tttTurn = "X"; if (soundOn) sfx.ai(); }
        tttThinking = false;
        renderTtt();
      }, 160);
    }

    function renderTtt() {
      const dict = t();
      const statusEl = q('[data-aiw="tttStatus"]');
      statusEl.className = "aiw-status";
      if (tttWinner === "X") { statusEl.classList.add("win"); statusEl.innerHTML = `<span class="aiw-status-pill">${dict.tttYouWin}</span>`; }
      else if (tttWinner === "O") { statusEl.classList.add("lose"); statusEl.innerHTML = `<span class="aiw-status-pill">${dict.tttAiWin}</span>`; }
      else statusEl.textContent = tttThinking ? dict.tttAiTurn : dict.tttYourTurn;

      const peekBtn = q('[data-action="ttt-peek"]');
      peekBtn.textContent = dict.tttPeek; peekBtn.classList.toggle("on", tttPeek);
      const diffBtn = q('[data-action="ttt-diff"]');
      diffBtn.textContent = tttHard ? dict.tttModeHard : dict.tttModeEasy; diffBtn.classList.toggle("on", tttHard);
      const resetBtn = q('[data-action="ttt-reset"]');
      resetBtn.textContent = tttWinner ? dict.tttRematch : dict.tttReset; resetBtn.classList.toggle("cta", Boolean(tttWinner));

      q('[data-aiw="tttHint"]').textContent = dict.tttHint;
      q('[data-aiw="tttScore"]').textContent = dict.tttScore(tttWins, tttLosses);
      q('[data-aiw="tttTele"]').textContent = tttLastTele
        ? dict.tttTele(tttLastTele.evalScore, tttLastTele.nodes, tttLastTele.ms)
        : dict.tttTeleInit(tttHard ? 6 : 2);

      let peekMap = null, bestMove = -1, maxProb = 0.01;
      if (tttPeek && !tttWinner && !tttThinking && tttTurn === "X") {
        const peekRes = searchRoot(xQueue, oQueue, false, xQueue.length === 0 && oQueue.length === 0 ? 3 : 4);
        peekMap = softmaxProbs(peekRes.scored, false);
        peekMap.forEach((info, mv) => { if (info.prob > maxProb) { maxProb = info.prob; bestMove = mv; } });
      }

      const xExp = !tttWinner && xQueue.length === 3 ? xQueue[0] : -1;
      const oExp = !tttWinner && oQueue.length === 3 ? oQueue[0] : -1;

      for (let i = 0; i < 9; i++) {
        const el = cellEls[i];
        const isX = xQueue.includes(i), isO = oQueue.includes(i);
        el.className = "aiw-cell";
        el.disabled = Boolean(tttWinner || tttThinking || isX || isO);
        el.innerHTML = "";
        if (isX || isO) {
          el.classList.add(isX ? "is-x" : "is-o");
          if (tttWinLine && tttWinLine.includes(i)) el.classList.add(tttWinner === "X" ? "win-cell" : "lose-cell");
          else if ((isX && i === xExp) || (isO && i === oExp)) el.classList.add("expiring");
          el.innerHTML = isX ? svgX(i === lastPlacedCell) : svgO(i === lastPlacedCell);
          if (!tttWinner && ((isX && i === xExp) || (isO && i === oExp))) {
            const tag = document.createElement("span");
            tag.className = "aiw-fade-tag"; tag.textContent = dict.tttFade;
            el.appendChild(tag);
          }
        } else if (peekMap && peekMap.has(i)) {
          const info = peekMap.get(i);
          if (i === bestMove) el.classList.add("peek-best");
          if (info.isWin) el.classList.add("peek-win");
          const barPct = Math.max(10, Math.min(100, Math.round((info.prob / maxProb) * 100)));
          el.innerHTML = `<span class="aiw-peek">${info.isWin ? "WIN" : Math.round(info.prob * 100) + "%"}</span><span class="aiw-peek-bar"><span class="aiw-peek-fill" style="width:${barPct}%"></span></span>`;
        }
      }
    }

    function resetMr() { mrEngine = createMindReaderEngine(); mrLast = null; renderMr(); }
    function handleMrChoice(actual) {
      mrLast = mrEngine.step(actual);
      if (soundOn) {
        if (mrLast.round === 20) { mrLast.acc > 0.55 ? sfx.lose() : sfx.win(); }
        else { mrLast.hit ? sfx.ai() : sfx.tap(); }
      }
      renderMr();
    }

    function drawSparkline() {
      if (!canvasEl) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvasEl.getBoundingClientRect();
      const w = Math.max(180, Math.round(rect.width || 280));
      const h = 68;
      canvasEl.width = w * dpr; canvasEl.height = h * dpr;
      const ctx = canvasEl.getContext("2d");
      ctx.scale(dpr, dpr); ctx.clearRect(0, 0, w, h);

      const cs = getComputedStyle(container);
      const borderCol = cs.getPropertyValue("--border-strong").trim() || "#cbd5e1";
      const accentCol = cs.getPropertyValue("--accent").trim() || "#1d4ed8";
      const okCol = cs.getPropertyValue("--ok").trim() || "#15803d";
      const amberCol = cs.getPropertyValue("--amber").trim() || "#b45309";
      const surfaceCol = cs.getPropertyValue("--surface").trim() || "#ffffff";

      const padX = 6, padY = 8;
      const midY = Math.round(padY + 0.5 * (h - padY * 2)) + 0.5;
      ctx.save(); ctx.strokeStyle = borderCol; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(padX, midY); ctx.lineTo(w - padX, midY); ctx.stroke(); ctx.restore();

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

      ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = lineCol;
      ctx.beginPath(); ctx.moveTo(coords[0].x, h - padY);
      coords.forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(coords[coords.length - 1].x, h - padY); ctx.closePath(); ctx.fill(); ctx.restore();

      ctx.strokeStyle = lineCol; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.beginPath(); coords.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)); ctx.stroke();

      const end = coords[coords.length - 1];
      ctx.fillStyle = surfaceCol; ctx.beginPath(); ctx.arc(end.x, end.y, 4.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = lineCol; ctx.beginPath(); ctx.arc(end.x, end.y, 3.2, 0, Math.PI * 2); ctx.fill();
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
      q('[data-aiw="mrProgress"]').style.width = `${Math.min(100, (st.round / 20) * 100)}%`;

      const accEl = q('[data-aiw="mrAccVal"]');
      accEl.className = "aiw-kpi-val";
      if (st.round === 0) accEl.textContent = "—";
      else {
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
        if (pct > 55) { statusEl.classList.add("lose"); statusEl.innerHTML = `<span class="aiw-status-pill">${dict.mrVerdictAi(pct)}</span>`; }
        else if (pct < 45) { statusEl.classList.add("win"); statusEl.innerHTML = `<span class="aiw-status-pill">${dict.mrVerdictHuman(pct)}</span>`; }
        else statusEl.innerHTML = `<span class="aiw-status-pill">${dict.mrVerdictTie(pct)}</span>`;
      } else statusEl.textContent = dict.mrPrompt;

      const fbEl = q('[data-aiw="mrFeedback"]');
      fbEl.className = "aiw-mr-feedback";
      if (!mrLast) fbEl.textContent = dict.mrPrompt;
      else {
        const uSym = mrLast.actual === 0 ? "←" : "→", aSym = mrLast.predicted === 0 ? "←" : "→";
        fbEl.classList.add(mrLast.hit ? "hit" : "miss", "flash");
        fbEl.innerHTML = `<span>${dict.mrDuel(uSym, aSym)}</span><span class="aiw-fb-badge">${mrLast.hit ? dict.mrHitBadge : dict.mrMissBadge}</span>`;
      }

      const ranked = mrLast ? mrLast.ranked : mrEngine.getRankedExperts();
      q('[data-aiw="mrExperts"]').innerHTML = ranked.slice(0, 3).map((e, idx) =>
        `<span class="aiw-exp-pill${idx === 0 && st.round > 0 ? " top" : ""}">${e.name[lang] || e.name.en} ${Math.round(e.weight * 100)}%</span>`
      ).join("");
      q('[data-aiw="mrHistory"]').innerHTML = st.outcomes.slice(-18).map(h =>
        `<span class="aiw-pip ${h ? "hit" : "miss"}">${h ? "✓" : "×"}</span>`
      ).join("");
      q('[data-aiw="mrTele"]').textContent = st.round > 0 ? dict.mrTele(st.round) : dict.mrTeleInit;
      requestAnimationFrame(drawSparkline);
    }

    function renderAll() {
      const dict = t();
      q('[data-aiw="title"]').textContent = dict.title;
      const sndBtn = q('[data-action="sound"]');
      sndBtn.title = dict.soundTitle;
      sndBtn.textContent = soundOn ? "🔊" : "🔇";
      sndBtn.classList.toggle("on", soundOn);

      const labels = { ttt: dict.tabTtt, mr: dict.tabMr, boss: dict.tabBoss, fish: dict.tabFish, nan: dict.tabNan };
      container.querySelectorAll(".aiw-tab").forEach(btn => {
        const id = btn.getAttribute("data-tab");
        btn.textContent = labels[id] || id;
        btn.classList.toggle("active", activeTab === id);
        btn.setAttribute("aria-selected", String(activeTab === id));
      });
      container.querySelectorAll("[data-panel]").forEach(panel => {
        panel.classList.toggle("aiw-hidden", panel.getAttribute("data-panel") !== activeTab);
      });

      if (gBoss) gBoss.setActive(activeTab === "boss");
      if (gFish) gFish.setActive(activeTab === "fish");
      if (gNan) gNan.setActive(activeTab === "nan");

      renderTtt();
      renderMr();
      if (gBoss) gBoss.onLangChange();
      if (gFish) gFish.onLangChange();
      if (gNan) gNan.onLangChange();
    }

    container.querySelectorAll(".aiw-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-tab");
        renderAll();
      });
    });

    q('[data-action="sound"]').addEventListener("click", () => {
      soundOn = !soundOn;
      if (global.MemeAudio) global.MemeAudio.setEnabled(soundOn);
      if (soundOn) sfx.tap();
      renderAll();
    });
    q('[data-action="ttt-peek"]').addEventListener("click", () => { tttPeek = !tttPeek; renderTtt(); });
    q('[data-action="ttt-diff"]').addEventListener("click", () => { tttHard = !tttHard; renderTtt(); });
    q('[data-action="ttt-reset"]').addEventListener("click", resetTtt);
    q('[data-action="mr-reset"]').addEventListener("click", resetMr);

    container.querySelectorAll("[data-choice]").forEach(btn => {
      btn.addEventListener("click", () => handleMrChoice(Number(btn.getAttribute("data-choice"))));
    });

    function onKeyDown(e) {
      if (activeTab !== "mr") return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") handleMrChoice(0);
      else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") handleMrChoice(1);
    }
    window.addEventListener("keydown", onKeyDown);

    const themeObs = new MutationObserver(() => {
      if (activeTab === "mr") drawSparkline();
      if (activeTab === "nan" && gNan) gNan.redraw();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", () => {
      if (activeTab === "mr") drawSparkline();
      if (activeTab === "nan" && gNan) gNan.redraw();
    });

    renderAll();

    return {
      setLang(nextLang) {
        lang = nextLang === "zh" ? "zh" : "en";
        renderAll();
      },
      setGame(game) {
        const map = { "mind-reader": "mr", ttt: "ttt", mr: "mr", boss: "boss", fish: "fish", nan: "nan" };
        activeTab = map[game] || "ttt";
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
