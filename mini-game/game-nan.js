(function (global) {
  "use strict";

  const JOB_NAMES = [
    "Cantonese-7B-GRPO",
    "AGI-v0.1-final-FINAL2",
    "MemeGPT-405B-LoRA",
    "StockOracle-99pct-Acc",
    "AutoHomework-3B",
    "BossPleaser-MoE-128B"
  ];

  // 5 escalating training stages
  const STAGES = [
    { min: 0, name: { zh: "Warmup", en: "Warmup" }, half: 17, waveAmp: 9, waveFreq: 0.62 },
    { min: 20, name: { zh: "Pretrain", en: "Pretrain" }, half: 14.5, waveAmp: 15, waveFreq: 0.90 },
    { min: 45, name: { zh: "Mid-Train", en: "Mid-Train" }, half: 13, waveAmp: 18, waveFreq: 1.12 },
    { min: 68, name: { zh: "RLVR", en: "RLVR" }, half: 11, waveAmp: 21, waveFreq: 1.32 },
    { min: 85, name: { zh: "Final Eval", en: "Final Eval" }, half: 9.5, waveAmp: 24, waveFreq: 1.54 }
  ];

  const EXTRA_HAZARDS = [
    {
      kind: "hazard", tag: "data",
      zh: "🧪 數據集混入大量亂碼！", en: "🧪 Corrupted garbage in dataset!",
      b1: { zh: "立刻清洗", en: "Filter Now" },
      cause: { zh: "毒數據污染", en: "Corrupted data" }
    },
    {
      kind: "hazard", tag: "data",
      zh: "⚡ LR Scheduler 正負號寫反咗！", en: "⚡ LR Scheduler sign inverted!",
      b1: { zh: "即刻 Hotfix", en: "Hotfix" },
      cause: { zh: "Scheduler Bug", en: "Scheduler bug" }
    }
  ];

  const BONUS_EVENTS = [
    {
      kind: "bonus", tag: "bonus", bonusType: "ep",
      zh: "🎁 發現零噪聲黃金數據集！", en: "🎁 Found clean gold dataset!",
      b1: { zh: "立刻吞入 (+9 Ep)", en: "Ingest (+9 Ep)" }
    },
    {
      kind: "bonus", tag: "bonus", bonusType: "cool",
      zh: "🧊 機房冷氣開到 16°C！", en: "🧊 Server room AC set to 16°C!",
      b1: { zh: "降溫 (+6 Ep)", en: "Cool Down (+6 Ep)" }
    },
    {
      kind: "bonus", tag: "bonus", bonusType: "flash",
      zh: "⚡ FlashAttention-3 編譯完成！", en: "⚡ FlashAttention-3 compiled!",
      b1: { zh: "啟用加速 (+7 Ep)", en: "Enable (+7 Ep)" }
    }
  ];

  const CHOICE_EVENTS = [
    {
      kind: "choice", tag: "gamble",
      zh: "🎲 博唔博加大 Batch Size？", en: "🎲 Gamble bigger Batch Size?",
      b1: { zh: "博一鋪 (+12 Ep)", en: "Risk (+12 Ep)" },
      b2: { zh: "穩陣繼續", en: "Play Safe" }
    },
    {
      kind: "choice", tag: "gamble",
      zh: "🎲 轉用 FP4 極限量化衝速度？", en: "🎲 Switch to risky FP4 quant?",
      b1: { zh: "衝 FP4 (+14 Ep)", en: "Go FP4 (+14 Ep)" },
      b2: { zh: "保留 BF16", en: "Keep BF16" }
    },
    {
      kind: "choice", tag: "gamble",
      zh: "🎲 臨時將 Learning Rate 翻倍？", en: "🎲 Double Learning Rate mid-run?",
      b1: { zh: "搏命 (+15 Ep)", en: "2× LR (+15 Ep)" },
      b2: { zh: "唔博", en: "Pass" }
    }
  ];

  const RED_LINE = 78;
  const BLUE_LINE = 22;

  function initNanGame(ctx) {
    const Audio = global.MemeAudio;
    const Endings = global.MemeEndings;
    const OS = global.MemeOS;

    let active = false;
    let running = false;
    let holding = false;
    let jobName = JOB_NAMES[Math.floor(Math.random() * JOB_NAMES.length)];

    let heat = 52;
    let vel = 0;
    let epoch = 0;
    let best = 0;
    let timeSec = 0;
    let bandCenter = 52;
    let bandHalf = 17;
    let curve = [];
    let bandHistory = [];

    // 4-Zone Mechanics
    let overheat = 0;
    let freezeGauge = 0;
    let greenStreak = 0;
    let maxGreenStreak = 0;
    let neutralTime = 0;
    let glitchTick = 0;
    let flashCalmUntil = 0;

    let clipCd = 0;
    let clipCount = 0;
    let ckptLeft = 1;
    let ckptUsed = false;
    let ckptTriggered = false;
    let savedCkpt = null;
    let gambled = false;
    let lastGambleAt = -99;
    let lastHazardHit = null;

    let pop = null;
    let popCooldown = 2.0;
    let endState = null;

    let raf = null;
    let lastTs = 0;

    try {
      best = Number(localStorage.getItem("meme_nan_best_v2") || "0") || 0;
    } catch (_) {}

    function L() { return ctx.getLang(); }

    function currentStage() {
      let st = STAGES[0];
      for (let i = STAGES.length - 1; i >= 0; i--) {
        if (epoch >= STAGES[i].min) { st = STAGES[i]; break; }
      }
      return st;
    }

    function showToast(msg, color) {
      const stage = document.getElementById("nan-stage");
      const el = document.createElement("span");
      el.className = "boss-spark";
      el.style.left = "50%";
      el.style.top = "52%";
      el.style.fontSize = "13px";
      el.style.padding = "4px 10px";
      el.style.borderRadius = "999px";
      el.style.background = "var(--surface)";
      el.style.border = "1px solid var(--border)";
      el.style.color = color || "var(--ok)";
      el.textContent = msg;
      stage.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }

    function updateSkillsUi() {
      const clipBtn = document.getElementById("nan-clip-btn");
      const clipTxt = document.getElementById("cd-clip");
      clipBtn.disabled = !running || clipCd > 0;
      clipTxt.textContent = clipCd > 0 ? `${clipCd.toFixed(1)}s` : (L() === "zh" ? "就緒" : "READY");

      const ckBtn = document.getElementById("nan-ckpt-btn");
      const ckTxt = document.getElementById("cd-ckpt");
      ckBtn.disabled = !running || ckptLeft <= 0 || epoch < 10;
      if (savedCkpt) {
        ckTxt.textContent = `Ep ${Math.floor(savedCkpt.epoch)} ✓`;
      } else {
        ckTxt.textContent = ckptLeft > 0
          ? (L() === "zh" ? "1 次存檔" : "1 LEFT")
          : (L() === "zh" ? "已用完" : "USED");
      }
    }

    function renderHud() {
      const st = currentStage();
      const ep = Math.floor(epoch);
      const dist = Math.abs(heat - bandCenter);
      const overheatNoise = overheat > 0.35 ? (Math.random() * 4.5 * overheat) : 0;
      const loss = Math.max(0.01, 3.1 * Math.exp(-epoch / 30) + Math.max(0, dist - bandHalf) * 0.09 + overheatNoise);

      document.getElementById("nan-job-tag").textContent = `run · ${jobName}`;
      document.getElementById("nan-epoch").textContent = `${ep}/100`;
      document.getElementById("nan-stage-name").textContent = st.name[L()];
      document.getElementById("nan-loss").textContent = (heat >= 100 || overheat >= 1) ? "NaN" : loss.toFixed(2);
      document.getElementById("nan-best").textContent = `Ep ${Math.max(best, ep)}`;

      const stageBox = document.getElementById("nan-stage");
      stageBox.classList.remove("hot", "cold", "sweet");
      if (running) {
        if (heat >= RED_LINE || overheat > 0.35) stageBox.classList.add("hot");
        else if (heat <= BLUE_LINE || freezeGauge > 0.35) stageBox.classList.add("cold");
        else if (dist <= bandHalf) stageBox.classList.add("sweet");
      }

      const boostBtn = document.getElementById("nan-boost");
      boostBtn.textContent = L() === "zh"
        ? (holding ? "🔥 催大 LR 中（鬆手降溫）" : "⚡ 按住催大 Learning Rate")
        : (holding ? "🔥 Boosting LR (Release)" : "⚡ Hold to Boost Learning Rate");
      boostBtn.classList.toggle("holding", holding);

      document.getElementById("nan-hint").textContent = L() === "zh"
        ? "綠區疊連勝加速；灰區失速倒退；紅區／藍區逗留超過 2 秒會直接炸爐或凍僵。"
        : "Green builds streak speed; grey drifts backward; lingering >2s in Red/Blue triggers meltdown.";

      updateSkillsUi();
    }

    function drawCanvas() {
      const canvas = document.getElementById("nan-canvas");
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, Math.round(rect.width || 320));
      const h = 186;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const c = canvas.getContext("2d");
      c.scale(dpr, dpr);
      c.clearRect(0, 0, w, h);

      const cs = getComputedStyle(document.documentElement);
      const okCol = cs.getPropertyValue("--ok").trim() || "#15803d";
      const cyanCol = cs.getPropertyValue("--cyan").trim() || "#0891b2";
      const accentCol = cs.getPropertyValue("--accent").trim() || "#1d4ed8";
      const mutedCol = cs.getPropertyValue("--muted").trim() || "#64748b";
      const dangerCol = "#dc2626";
      const yOf = (val) => h - (val / 100) * h;

      if (running && overheat > 0.4) {
        c.translate((Math.random() - 0.5) * 4 * overheat, (Math.random() - 0.5) * 3 * overheat);
      }

      c.save();
      c.globalAlpha = 0.12 + overheat * 0.16;
      c.fillStyle = dangerCol;
      c.fillRect(0, 0, w, yOf(RED_LINE));
      c.globalAlpha = 0.12 + freezeGauge * 0.16;
      c.fillStyle = cyanCol;
      c.fillRect(0, yOf(BLUE_LINE), w, h - yOf(BLUE_LINE));
      c.restore();

      c.save();
      c.setLineDash([4, 4]);
      c.lineWidth = 1;
      c.strokeStyle = dangerCol;
      c.globalAlpha = 0.45;
      c.beginPath(); c.moveTo(0, yOf(RED_LINE)); c.lineTo(w, yOf(RED_LINE)); c.stroke();
      c.strokeStyle = cyanCol;
      c.beginPath(); c.moveTo(0, yOf(BLUE_LINE)); c.lineTo(w, yOf(BLUE_LINE)); c.stroke();
      c.restore();

      if (bandHistory.length > 1) {
        c.save();
        c.globalAlpha = 0.17;
        c.fillStyle = okCol;
        c.beginPath();
        bandHistory.forEach((b, i) => {
          const x = (i / 95) * (w - 16) + 8;
          const y = yOf(Math.min(RED_LINE - 1, b.c + b.h));
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        });
        for (let i = bandHistory.length - 1; i >= 0; i--) {
          const b = bandHistory[i];
          const x = (i / 95) * (w - 16) + 8;
          c.lineTo(x, yOf(Math.max(BLUE_LINE + 1, b.c - b.h)));
        }
        c.closePath();
        c.fill();
        c.restore();
      } else {
        c.save();
        c.globalAlpha = 0.15;
        c.fillStyle = okCol;
        c.fillRect(0, yOf(bandCenter + bandHalf), w, yOf(bandCenter - bandHalf) - yOf(bandCenter + bandHalf));
        c.restore();
      }

      if (overheat > 0.01) {
        c.fillStyle = dangerCol;
        c.fillRect(0, 0, w * Math.min(1, overheat), 4);
      }
      if (freezeGauge > 0.01) {
        c.fillStyle = cyanCol;
        c.fillRect(0, h - 4, w * Math.min(1, freezeGauge), 4);
      }

      c.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      c.fillStyle = dangerCol;
      c.fillText(overheat > 0.02 ? `OVERHEAT ${Math.round(overheat * 100)}%` : "EXPLOSION ZONE", 8, 16);
      c.fillStyle = cyanCol;
      c.fillText(freezeGauge > 0.02 ? `FREEZING ${Math.round(freezeGauge * 100)}%` : "VANISHING ZONE", 8, h - 8);

      const inSweet = Math.abs(heat - bandCenter) <= bandHalf && heat < RED_LINE && heat > BLUE_LINE;
      if (running) {
        let zTxt = "DRIFTING";
        let zCol = mutedCol;
        if (heat >= RED_LINE) { zTxt = "⚠ NaN RISK"; zCol = dangerCol; }
        else if (heat <= BLUE_LINE) { zTxt = "❄ STALLED"; zCol = cyanCol; }
        else if (inSweet) {
          const mult = (1 + Math.min(0.45, greenStreak * 0.12)).toFixed(1);
          zTxt = `LOCKED ×${mult}`;
          zCol = okCol;
        }
        c.fillStyle = zCol;
        c.fillText(zTxt, w - 84, 16);
      }

      const rx = w - 10;
      c.strokeStyle = okCol;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(rx, yOf(Math.min(RED_LINE - 1, bandCenter + bandHalf)));
      c.lineTo(rx, yOf(Math.max(BLUE_LINE + 1, bandCenter - bandHalf)));
      c.stroke();

      if (curve.length > 1) {
        const col = heat >= RED_LINE ? dangerCol : (heat <= BLUE_LINE ? cyanCol : (inSweet ? okCol : accentCol));
        c.strokeStyle = col;
        c.lineWidth = 2.6;
        c.lineJoin = "round";
        c.beginPath();
        curve.forEach((v, i) => {
          const x = (i / 95) * (w - 16) + 8;
          const y = yOf(v);
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        });
        c.stroke();

        const lx = ((curve.length - 1) / 95) * (w - 16) + 8;
        const ly = yOf(curve[curve.length - 1]);
        c.fillStyle = col;
        c.beginPath();
        c.arc(lx, ly, 4.8, 0, Math.PI * 2);
        c.fill();
      }
    }

    function showPopup() {
      const osHazards = OS.get().nanHazards.map(h => Object.assign({ kind: "hazard" }, h));
      const allHazards = osHazards.concat(EXTRA_HAZARDS);
      let pool;
      if (epoch < 14) {
        pool = allHazards.concat(BONUS_EVENTS);
      } else {
        pool = allHazards.concat(BONUS_EVENTS, CHOICE_EVENTS);
      }
      const item = pool[Math.floor(Math.random() * pool.length)];
      const maxTtl = Math.max(2.0, 2.9 - epoch * 0.009);
      pop = { item, ttl: maxTtl, maxTtl };

      const box = document.getElementById("nan-popup");
      box.className = "nan-popup " + (item.kind === "bonus" ? "bonus" : (item.kind === "choice" ? "choice" : ""));
      document.getElementById("nan-pop-msg").textContent = item[L()];
      const b1 = document.getElementById("nan-pop-btn1");
      const b2 = document.getElementById("nan-pop-btn2");
      b1.textContent = item.b1[L()];
      b1.className = "nan-pop-btn" + (item.kind === "bonus" ? " good" : "");
      if (item.b2) {
        b2.textContent = item.b2[L()];
        b2.classList.remove("hidden");
      } else {
        b2.classList.add("hidden");
      }
      Audio.alert();
    }

    function resolvePopup(choiceIdx) {
      if (!pop || !running) return;
      const it = pop.item;
      pop = null;
      document.getElementById("nan-popup").classList.add("hidden");

      if (it.kind === "hazard") {
        epoch = Math.min(100, epoch + 3.0);
        vel *= 0.45;
        Audio.hit();
      } else if (it.kind === "bonus") {
        if (it.bonusType === "cool") {
          epoch = Math.min(100, epoch + 6);
          overheat = 0;
          heat = Math.max(BLUE_LINE + 8, heat - 10);
        } else if (it.bonusType === "flash") {
          epoch = Math.min(100, epoch + 7);
          flashCalmUntil = timeSec + 3.0;
        } else {
          epoch = Math.min(100, epoch + 9);
        }
        Audio.save();
      } else if (it.kind === "choice") {
        if (choiceIdx === 1) {
          gambled = true;
          lastGambleAt = timeSec;
          epoch = Math.min(100, epoch + 13);
          heat += 24;
          vel += 28;
          Audio.hit();
          if (heat >= 100) triggerCrashOrRollback("gamble");
        } else {
          vel *= 0.5;
          Audio.save();
        }
      }
    }

    function resolveEndingIds(won, crashTag) {
      if (won) {
        const earned = [];
        if (clipCount === 0 && !ckptUsed) earned.push("sota_no_skills");
        if (ckptTriggered) earned.push("sota_phoenix");
        if (gambled) earned.push("sota_gambler");
        if (maxGreenStreak >= 5) earned.push("cool_operator");
        if (clipCount >= 3) earned.push("clip_addict");
        earned.push("sota_clean");
        return earned;
      }
      const effectiveTag = ((crashTag === "nan" || crashTag === "overheat") && lastHazardHit && (timeSec - lastHazardHit.at <= 2.4))
        ? lastHazardHit.tag
        : crashTag;

      const earned = [];
      if (effectiveTag === "gpu") earned.push("cause_gpu");
      else if (effectiveTag === "boss") earned.push("cause_boss");
      else if (effectiveTag === "pip") earned.push("cause_pip");
      else if (effectiveTag === "rev2") earned.push("cause_rev2");
      else if (effectiveTag === "data") earned.push("cause_data");
      else if (effectiveTag === "gamble" || (timeSec - lastGambleAt <= 1.8 && (heat >= 100 || overheat >= 1))) earned.push("cause_gamble");
      else if (effectiveTag === "overheat" || (effectiveTag === "nan" && overheat >= 0.72)) earned.push("overheat_melt");
      else if (effectiveTag === "vanish") earned.push("vanish_freeze");
      else if (epoch >= 80) earned.push("nan_sprint");
      else if (epoch < 15) earned.push("nan_early");

      if (clipCount >= 3 && !earned.includes("clip_addict")) earned.push("clip_addict");
      return earned;
    }

    function triggerCrashOrRollback(crashTag) {
      if (savedCkpt) {
        const restoredEp = Math.floor(savedCkpt.epoch);
        epoch = savedCkpt.epoch;
        savedCkpt = null;
        ckptTriggered = true;
        heat = bandCenter;
        vel = 0;
        overheat = 0;
        freezeGauge = 0;
        greenStreak = 0;
        neutralTime = 0;
        pop = null;
        document.getElementById("nan-popup").classList.add("hidden");
        Audio.save();
        showToast(
          L() === "zh" ? `💾 讀檔救命！回到 Ep ${restoredEp}` : `💾 Checkpoint Restored (Ep ${restoredEp})!`,
          "var(--ok)"
        );
        document.getElementById("nan-stage").classList.add("shake");
        setTimeout(() => document.getElementById("nan-stage").classList.remove("shake"), 240);
        updateSkillsUi();
        return;
      }
      finish(false, crashTag);
    }

    function finish(won, crashTag) {
      running = false;
      holding = false;
      if (raf) { cancelAnimationFrame(raf); raf = null; }

      const ep = Math.floor(epoch);
      if (ep > best) {
        best = ep;
        try { localStorage.setItem("meme_nan_best_v2", String(best)); } catch (_) {}
      }

      const earned = resolveEndingIds(won, crashTag);
      const primaryId = earned.find(id => !Endings.isUnlocked("nan", id)) || earned[0] || null;
      earned.forEach(id => {
        if (id !== primaryId) Endings.unlock("nan", id, L(), { toast: false });
      });
      const unlocked = primaryId ? Endings.unlock("nan", primaryId, L()) : null;
      const entry = unlocked ? unlocked.entry : null;

      endState = { won, entry, ep };
      document.getElementById("nan-popup").classList.add("hidden");
      const ov = document.getElementById("nan-overlay");
      ov.classList.remove("hidden");

      if (entry) {
        document.getElementById("nan-ov-title").textContent = `${entry.emoji} ${entry.title[L()]}`;
        document.getElementById("nan-ov-desc").textContent = `${entry.desc[L()]} (Ep ${ep})`;
      } else {
        document.getElementById("nan-ov-title").textContent = L() === "zh" ? "💥 煉丹炸爐（NaN）" : "💥 Diverged to NaN";
        document.getElementById("nan-ov-desc").textContent = L() === "zh"
          ? `停喺 Epoch ${ep}，再試下唔同控溫或者應對方式？`
          : `Stopped at Epoch ${ep}. Try a different strategy next run.`;
      }

      document.getElementById("nan-start-btn").textContent = L() === "zh" ? "再煉一爐 ↻" : "Train Again ↻";
      if (won) Audio.realmUp(); else Audio.boom();
      renderHud();
    }

    function reset(startNow) {
      if (startNow) {
        const pool = JOB_NAMES.filter(n => n !== jobName);
        jobName = pool[Math.floor(Math.random() * pool.length)] || JOB_NAMES[0];
      }
      heat = 52;
      vel = 0;
      epoch = 0;
      timeSec = 0;
      bandCenter = 52;
      bandHalf = 17;
      curve = [52];
      bandHistory = [{ c: 52, h: 17 }];
      overheat = 0;
      freezeGauge = 0;
      greenStreak = 0;
      maxGreenStreak = 0;
      neutralTime = 0;
      glitchTick = 0;
      flashCalmUntil = 0;
      clipCd = 0;
      clipCount = 0;
      ckptLeft = 1;
      ckptUsed = false;
      ckptTriggered = false;
      savedCkpt = null;
      gambled = false;
      lastGambleAt = -99;
      lastHazardHit = null;
      pop = null;
      popCooldown = 2.0;
      holding = false;
      endState = null;
      running = Boolean(startNow);

      document.getElementById("nan-popup").classList.add("hidden");
      document.getElementById("nan-overlay").classList.toggle("hidden", running);
      if (!running) {
        document.getElementById("nan-ov-title").textContent = L() === "zh" ? "極限煉丹爐" : "Don't Hit NaN";
        document.getElementById("nan-ov-desc").textContent = L() === "zh"
          ? "鎖住綠色收斂帶加速衝去 Epoch 100；紅藍危險區逗留過久會直接失控。"
          : "Hold inside the green band to accelerate; lingering in red/blue triggers meltdown.";
        document.getElementById("nan-start-btn").textContent = L() === "zh" ? "開爐訓練 →" : "Start Training →";
      }
      renderHud();
      drawCanvas();
      Endings.renderCodex("nan", L());

      if (running && !raf) {
        lastTs = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      if (!running || !active) { raf = null; return; }
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;
      timeSec += dt;

      const st = currentStage();
      bandHalf = st.half;
      const rawCenter = 50 + Math.sin(timeSec * st.waveFreq) * st.waveAmp + Math.cos(timeSec * st.waveFreq * 0.61) * (st.waveAmp * 0.35);
      bandCenter = Math.max(BLUE_LINE + bandHalf + 3, Math.min(RED_LINE - bandHalf - 3, rawCenter));

      const inRed = heat >= RED_LINE;
      const inBlue = heat <= BLUE_LINE;
      const inGreen = !inRed && !inBlue && Math.abs(heat - bandCenter) <= bandHalf;

      let turbulence = (Math.sin(timeSec * 3.7) * 13 + Math.cos(timeSec * 2.1) * 6) * (timeSec < flashCalmUntil ? 0.35 : 1);
      let driftPull = 0;

      if (inGreen) {
        greenStreak += dt;
        if (greenStreak > maxGreenStreak) maxGreenStreak = greenStreak;
        neutralTime = 0;
        overheat = Math.max(0, overheat - dt * 0.45);
        freezeGauge = Math.max(0, freezeGauge - dt * 0.45);
        turbulence *= 0.72;
        const streakMult = 1 + Math.min(0.45, greenStreak * 0.12);
        epoch += 6.2 * streakMult * dt;
      } else if (inRed) {
        greenStreak = 0;
        neutralTime = 0;
        overheat += dt / 1.9;
        freezeGauge = Math.max(0, freezeGauge - dt * 0.6);
        epoch += 1.2 * dt;
        glitchTick += dt;
        if (overheat > 0.35 && glitchTick > 0.28) {
          glitchTick = 0;
          vel += (Math.random() - 0.5) * 20;
        }
      } else if (inBlue) {
        greenStreak = 0;
        neutralTime = 0;
        freezeGauge += dt / 2.1;
        overheat = Math.max(0, overheat - dt * 0.6);
        epoch = Math.max(0, epoch - 1.8 * dt);
      } else {
        greenStreak = 0;
        neutralTime += dt;
        overheat = Math.max(0, overheat - dt * 0.35);
        freezeGauge = Math.max(0, freezeGauge - dt * 0.35);
        driftPull = heat > bandCenter ? 8 : -8;
        if (neutralTime > 0.6) {
          epoch = Math.max(0, epoch - 0.55 * dt);
        }
      }

      const accel = (holding ? 80 : -72) + turbulence + driftPull;
      vel += accel * dt;
      vel *= Math.pow(0.24, dt);
      heat += vel * dt;

      curve.push(Math.max(0, Math.min(100, heat)));
      bandHistory.push({ c: bandCenter, h: bandHalf });
      if (curve.length > 96) { curve.shift(); bandHistory.shift(); }

      if (clipCd > 0) clipCd = Math.max(0, clipCd - dt);

      if (pop) {
        pop.ttl -= dt;
        document.getElementById("nan-pop-fuse").style.width = `${Math.max(0, (pop.ttl / pop.maxTtl) * 100)}%`;
        if (pop.ttl <= 0) {
          const missed = pop.item;
          pop = null;
          document.getElementById("nan-popup").classList.add("hidden");
          if (missed.kind === "hazard") {
            lastHazardHit = { tag: missed.tag, at: timeSec };
            heat += 38;
            vel += 36;
            Audio.poof();
            if (heat >= 100) {
              drawCanvas();
              triggerCrashOrRollback(missed.tag);
              if (!running) return;
            }
          }
        }
      } else {
        popCooldown -= dt;
        if (popCooldown <= 0) {
          showPopup();
          popCooldown = Math.max(1.7, 3.0 - epoch * 0.013);
        }
      }

      if (epoch >= 100) {
        epoch = 100;
        drawCanvas();
        finish(true, null);
        return;
      }
      if (overheat >= 1) {
        drawCanvas();
        triggerCrashOrRollback("overheat");
        if (!running) return;
      }
      if (heat >= 100) {
        drawCanvas();
        triggerCrashOrRollback("nan");
        if (!running) return;
      }
      if (heat <= 0 || freezeGauge >= 1) {
        drawCanvas();
        triggerCrashOrRollback("vanish");
        if (!running) return;
      }

      renderHud();
      drawCanvas();
      raf = requestAnimationFrame(tick);
    }

    document.getElementById("nan-start-btn").addEventListener("click", () => reset(true));
    document.getElementById("nan-pop-btn1").addEventListener("pointerdown", (e) => { e.preventDefault(); resolvePopup(1); });
    document.getElementById("nan-pop-btn2").addEventListener("pointerdown", (e) => { e.preventDefault(); resolvePopup(2); });

    document.getElementById("nan-clip-btn").addEventListener("click", () => {
      if (!running || clipCd > 0) return;
      clipCd = 6.0;
      clipCount++;
      heat = bandCenter;
      vel = 0;
      overheat = Math.max(0, overheat - 0.5);
      freezeGauge = Math.max(0, freezeGauge - 0.5);
      Audio.clip();
      renderHud();
    });

    document.getElementById("nan-ckpt-btn").addEventListener("click", () => {
      if (!running || ckptLeft <= 0 || epoch < 10) return;
      ckptLeft = 0;
      ckptUsed = true;
      savedCkpt = { epoch };
      Audio.save();
      renderHud();
    });

    const boostBtn = document.getElementById("nan-boost");
    const nanCanvasEl = document.getElementById("nan-canvas");
    function startHold(e) {
      e.preventDefault();
      if (!running) return;
      try {
        if (e.currentTarget && e.currentTarget.setPointerCapture && e.pointerId != null) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      } catch (_) {}
      holding = true;
      renderHud();
    }
    function stopHold() {
      if (holding) { holding = false; renderHud(); }
    }
    boostBtn.addEventListener("pointerdown", startHold);
    boostBtn.addEventListener("contextmenu", (e) => e.preventDefault());
    nanCanvasEl.addEventListener("pointerdown", startHold);
    nanCanvasEl.addEventListener("contextmenu", (e) => e.preventDefault());
    window.addEventListener("pointerup", stopHold);
    window.addEventListener("pointercancel", stopHold);
    window.addEventListener("blur", stopHold);
    window.addEventListener("keydown", (e) => {
      if (!active) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (!running) reset(true);
        else if (!holding) { holding = true; renderHud(); }
      } else if (e.key === "1") {
        document.getElementById("nan-clip-btn").click();
      } else if (e.key === "2") {
        document.getElementById("nan-ckpt-btn").click();
      }
    });
    window.addEventListener("keyup", (e) => {
      if (active && e.code === "Space") stopHold();
    });
    window.addEventListener("resize", () => { if (active) drawCanvas(); });

    reset(false);

    return {
      onLangChange() {
        renderHud();
        Endings.renderCodex("nan", L());
        if (!running && !endState) reset(false);
      },
      redraw: drawCanvas,
      setActive(v) {
        active = v;
        if (!v && running) {
          running = false;
          holding = false;
          if (raf) { cancelAnimationFrame(raf); raf = null; }
          document.getElementById("nan-overlay").classList.remove("hidden");
        } else if (v) {
          requestAnimationFrame(drawCanvas);
        }
      }
    };
  }

  global.initNanGame = initNanGame;
})(window);
