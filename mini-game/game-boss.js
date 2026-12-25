(function (global) {
  "use strict";

  const THEME_KEYS = ["sub", "ot996", "cookie", "oncall", "throttle", "ai_replace"];
  const THEMES = {
    sub: {
      tag: { zh: "自動續費通知", en: "Auto-Renewal Notice" },
      baseTitle: "Billing_AutoRenew",
      q: { zh: "免費試用已到期，即將自動扣款 HK$9,999／月 續訂『空氣 Pro Max 尊享會員』？", en: "Free trial ended. Auto-charge $999/mo for 'Air Pro Max VIP'?" },
      yes: { zh: "立即扣款 HK$9,999", en: "Pay $999 Now" },
      no: { zh: "取消訂閱", en: "Cancel Plan" }
    },
    ot996: {
      tag: { zh: "人事協議確認", en: "HR Agreement" },
      baseTitle: "Voluntary_996_Consent",
      q: { zh: "本人自願無償 996 加班至 2099 年，並自動放棄全部年假與雙糧？", en: "I voluntarily accept unpaid 996 overtime until 2099 and waive all PTO?" },
      yes: { zh: "自願無償加班", en: "Accept Unpaid OT" },
      no: { zh: "我拒絕", en: "Decline" }
    },
    cookie: {
      tag: { zh: "私隱授權請求", en: "Privacy Consent" },
      baseTitle: "Cookie_Soul_Consent",
      q: { zh: "同意將你嘅瀏覽紀錄、私房錢密碼及閒置 GPU 算力全部共享畀廣告商？", en: "Share your full browsing history, bank PIN & GPU compute with 842 ad partners?" },
      yes: { zh: "全部授權同意", en: "Accept All" },
      no: { zh: "拒絕授權", en: "Reject All" }
    },
    oncall: {
      tag: { zh: "緊急值班指派", en: "Pager Escalation" },
      baseTitle: "Weekend_OnCall_Alert",
      q: { zh: "星期六凌晨 3:00 生產環境大炒，確認由你單人通宵救火且無補假？", en: "Prod is down at Sat 3:00 AM. Confirm solo all-nighter with zero comp time?" },
      yes: { zh: "即刻起身搶修", en: "Take Incident" },
      no: { zh: "唔關我事", en: "Not My Bug" }
    },
    throttle: {
      tag: { zh: "體驗調整通知", en: "Account Update" },
      baseTitle: "Bandwidth_Downgrade",
      q: { zh: "偵測到你今日過得太開心，確認立即限速至 56K 並清空全部未儲存草稿？", en: "You look too relaxed today. Confirm 56K throttling & wipe unsaved drafts?" },
      yes: { zh: "確認限速刪檔", en: "Confirm Wipe" },
      no: { zh: "咪搞我", en: "Leave Me Alone" }
    },
    ai_replace: {
      tag: { zh: "架構優化確認", en: "Org Optimization" },
      baseTitle: "AI_Handover_Form",
      q: { zh: "同意立即由 AI 接管你嘅職位，而你留低免費幫佢修 Production Bug？", en: "Approve AI taking your job while you stay unpaid to fix its prod bugs?" },
      yes: { zh: "榮幸之至", en: "My Pleasure" },
      no: { zh: "咪玩嘢", en: "No Way" }
    }
  };

  function initBossGame(ctx) {
    const Audio = global.MemeAudio;
    const Endings = global.MemeEndings;
    const OS = global.MemeOS;

    let themeKey = THEME_KEYS[Math.floor(Math.random() * THEME_KEYS.length)];
    let active = true;
    let running = true;
    let awakened = false;
    let startedAt = 0;
    let elapsed = 0;
    let idleSec = 0;

    let hp = 5;
    let shielded = false;
    let frozenUntil = 0;
    let blockerHp = 0;
    let blockerTimer = 0;
    let hp1ShieldTimer = 0;

    let hitsLanded = 0;
    let decoyHits = 0;
    let skillsUsed = { freeze: 0, magnet: 0, kill9: 0 };
    let lastHoverDodge = 0;

    let bx = 180, by = 190, bvx = 195, bvy = 165;
    let pointerX = -999, pointerY = -999;
    let decoys = [];

    const cds = { freeze: 0, magnet: 0, kill9: 0 };
    const CD_MAX = { freeze: 8, magnet: 7, kill9: 9 };

    let raf = null;
    let lastTs = 0;

    const arena = document.getElementById("boss-arena");
    const winEl = document.getElementById("boss-window");
    const titlebarEl = document.getElementById("boss-titlebar");
    const promptEl = document.getElementById("boss-prompt");
    const initActionsEl = document.getElementById("boss-init-actions");
    const hpRowEl = document.getElementById("boss-hp-row");
    const skillBarEl = document.getElementById("boss-skill-bar");
    const tauntEl = document.getElementById("boss-taunt");
    const targetEl = document.getElementById("boss-target");
    const yesEl = document.getElementById("boss-yes");
    const blockerEl = document.getElementById("boss-blocker");
    const resultEl = document.getElementById("boss-result");

    function L() { return ctx.getLang(); }

    function pickRandomTheme(excludeKey) {
      const pool = THEME_KEYS.filter(k => k !== excludeKey);
      return pool[Math.floor(Math.random() * pool.length)] || THEME_KEYS[0];
    }

    function setTaunt(zh, en) {
      tauntEl.textContent = L() === "zh" ? zh : en;
    }

    function spawnSpark(x, y, txt, color) {
      const sp = document.createElement("span");
      sp.className = "boss-spark";
      sp.textContent = txt;
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      sp.style.color = color || "var(--danger)";
      arena.appendChild(sp);
      setTimeout(() => sp.remove(), 630);
    }

    function shakeWin() {
      winEl.classList.remove("shake");
      void winEl.offsetWidth;
      winEl.classList.add("shake");
    }

    function clearDecoys() {
      decoys.forEach(d => d.el.remove());
      decoys = [];
    }

    function awakenBoss() {
      if (awakened || !running) return;
      awakened = true;
      startedAt = performance.now();
      idleSec = 0;

      const w = Math.max(260, arena.clientWidth || 320);
      const h = Math.max(240, arena.clientHeight || 320);
      if (targetEl.parentElement !== arena) {
        arena.appendChild(targetEl);
      }
      targetEl.className = "boss-actor";
      bx = Math.round(Math.max(24, Math.min(w - 110, w * 0.65)));
      by = Math.round(Math.max(125, Math.min(h - 56, h * 0.68)));
      bvx = (Math.random() < 0.5 ? -1 : 1) * 195;
      bvy = -165;
      targetEl.style.left = `${bx}px`;
      targetEl.style.top = `${by}px`;

      promptEl.classList.add("awakened");
      hpRowEl.classList.remove("hidden");
      skillBarEl.classList.remove("hidden");
      tauntEl.classList.remove("hidden");

      Audio.dodge();
      shakeWin();
      spawnSpark(bx + 36, by, L() === "zh" ? "💨 想拒？走先！" : "💨 Nope!", "var(--danger)");
      setTaunt(
        "粒拒絕掣自己逃走咗！捉住佢打爆 5 格血先取消到！",
        "The Reject button ran away! Break all 5 HP to actually decline!"
      );
      renderHp();
      renderTargetVisual();
      renderSkills();
    }

    function finishWithEnding(endingId, rankLabel, isBad, extraIds, customDesc) {
      running = false;
      clearDecoys();
      blockerEl.classList.add("hidden");
      targetEl.classList.add("hidden");
      resultEl.classList.remove("hidden");
      yesEl.style.transform = "";
      if (isBad) Audio.boom();
      else Audio.win();

      if (Array.isArray(extraIds)) {
        extraIds.forEach(eid => {
          if (eid && eid !== endingId) Endings.unlock("boss", eid, L(), { toast: false });
        });
      }
      const res = Endings.unlock("boss", endingId, L());
      const entry = res ? res.entry : null;
      const tag = res && res.isNew ? " · NEW!" : "";

      document.getElementById("boss-res-title").textContent = entry
        ? `${entry.emoji} ${entry.title[L()]}`
        : "Done";
      document.getElementById("boss-res-body").textContent = customDesc || (entry ? entry.desc[L()] : "");
      document.getElementById("boss-res-rank").textContent = `${rankLabel}${tag}`;
      renderSkills();
    }

    function spawnDecoys(count) {
      clearDecoys();
      const th = THEMES[themeKey];
      const w = Math.max(260, arena.clientWidth || 320);
      const h = Math.max(240, arena.clientHeight || 320);
      for (let i = 0; i < count; i++) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "boss-actor decoy";
        el.textContent = th.no[L()];
        const d = {
          el,
          x: 20 + Math.random() * Math.max(40, w - 120),
          y: 120 + Math.random() * Math.max(40, h - 170),
          vx: (Math.random() < 0.5 ? -1 : 1) * (155 + Math.random() * 110),
          vy: (Math.random() < 0.5 ? -1 : 1) * (135 + Math.random() * 95)
        };
        el.style.left = `${d.x}px`;
        el.style.top = `${d.y}px`;
        el.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          idleSec = 0;
          decoyHits++;
          Audio.poof();
          spawnSpark(d.x + 34, d.y, L() === "zh" ? "假分身 🤡" : "Decoy 🤡", "var(--amber)");
          el.remove();
          decoys = decoys.filter(item => item !== d);
          if (decoyHits >= 3 && running) {
            finishWithEnding("decoy_victim", L() === "zh" ? "連中 3 分身" : "3 Decoys Hit", true);
          }
        });
        arena.appendChild(el);
        decoys.push(d);
      }
    }

    function renderHp() {
      const pips = document.getElementById("boss-hp-pips");
      pips.innerHTML = "";
      for (let i = 0; i < 5; i++) {
        const p = document.createElement("span");
        p.className = "hp-pip" + (i >= hp ? " lost" : "");
        pips.appendChild(p);
      }
      const phaseNames = {
        5: { zh: "HP 5/5 · 逃跑中", en: "HP 5/5 · Fleeing" },
        4: { zh: "HP 4/5 · sudo 藍盾", en: "HP 4/5 · sudo Shield" },
        3: { zh: "HP 3/5 · 五重影分身", en: "HP 3/5 · 5 Clones" },
        2: { zh: "HP 2/5 · 視窗阻擋中", en: "HP 2/5 · Blocked" },
        1: { zh: "HP 1/5 · 縮細暴走！", en: "HP 1/5 · Tiny Panic!" },
        0: { zh: "DEFEATED", en: "DEFEATED" }
      };
      document.getElementById("boss-phase-label").textContent = (phaseNames[hp] || phaseNames[0])[L()];
    }

    function renderTargetVisual() {
      const th = THEMES[themeKey];
      if (!awakened) {
        targetEl.className = "btn btn-sm";
        targetEl.style.left = "";
        targetEl.style.top = "";
        targetEl.style.transform = "";
        targetEl.textContent = th.no[L()];
        yesEl.style.transform = "";
        arena.classList.remove("frozen");
        return;
      }

      const isFrozen = performance.now() < frozenUntil;
      targetEl.classList.toggle("shielded", shielded);
      targetEl.classList.toggle("frozen", isFrozen);
      arena.classList.toggle("frozen", isFrozen);

      const scale = hp === 1 ? 0.76 : (hp === 2 ? 0.88 : 1);
      targetEl.style.transform = `scale(${scale})`;

      // Subtle bait: trap Accept button swells slightly when Boss is desperate!
      yesEl.style.transform = hp === 1 ? "scale(1.1)" : "";

      let label = th.no[L()];
      if (isFrozen) label = `❄️ ${label}`;
      else if (shielded) label = `🛡️ sudo ${label}`;
      else if (hp === 1) label = L() === "zh" ? "😭 抓唔到" : "😭 Catch Me";
      targetEl.textContent = label;
    }

    function renderBlockerText() {
      const os = OS.get();
      document.getElementById("boss-blk-title").textContent = os.blockerTitle[L()];
      document.getElementById("boss-blk-sub").textContent = os.blockerSub[L()];
      document.getElementById("boss-blk-btn").textContent = L() === "zh"
        ? `狂拍打爛 (${Math.max(1, blockerHp)} 下) ✋`
        : `Smack (${Math.max(1, blockerHp)} left) ✋`;
    }

    function renderSkills() {
      [
        ["freeze", "sk-freeze", "cd-freeze"],
        ["magnet", "sk-magnet", "cd-magnet"],
        ["kill9", "sk-kill9", "cd-kill9"]
      ].forEach(([k, btnId, cdId]) => {
        const btn = document.getElementById(btnId);
        const cdEl = document.getElementById(cdId);
        const rem = cds[k];
        btn.disabled = !running || !awakened || rem > 0;
        cdEl.textContent = rem > 0 ? `${rem.toFixed(1)}s` : (L() === "zh" ? "就緒" : "READY");
      });
    }

    function renderText() {
      const th = THEMES[themeKey];
      const os = OS.get();

      titlebarEl.className = "os-titlebar chrome-" + os.chrome;
      const prefix = os.id === "linux" ? "root@host:~/" : "";
      document.getElementById("boss-scenario-tag").textContent = th.tag[L()];
      document.getElementById("boss-win-title").textContent = `${prefix}${th.baseTitle}${os.appExt}`;
      document.getElementById("boss-q").textContent = th.q[L()];
      yesEl.textContent = th.yes[L()];
      document.getElementById("boss-restart-top").textContent = L() === "zh" ? "重開 ↻" : "Reset ↻";
      document.getElementById("boss-replay").textContent = L() === "zh" ? "再玩一次 ↻" : "Play Again ↻";

      renderBlockerText();
      renderHp();
      renderTargetVisual();
      renderSkills();
      Endings.renderCodex("boss", L());
    }

    function reset(isInit) {
      if (!isInit) themeKey = pickRandomTheme(themeKey);
      hp = 5;
      shielded = false;
      frozenUntil = 0;
      blockerHp = 0;
      blockerTimer = 0;
      hp1ShieldTimer = 0;
      running = true;
      awakened = false;
      startedAt = 0;
      elapsed = 0;
      idleSec = 0;
      hitsLanded = 0;
      decoyHits = 0;
      skillsUsed = { freeze: 0, magnet: 0, kill9: 0 };
      cds.freeze = 0;
      cds.magnet = 0;
      cds.kill9 = 0;
      pointerX = -999;
      pointerY = -999;

      clearDecoys();
      blockerEl.classList.add("hidden");
      resultEl.classList.add("hidden");
      hpRowEl.classList.add("hidden");
      skillBarEl.classList.add("hidden");
      tauntEl.classList.add("hidden");
      promptEl.classList.remove("awakened");

      if (targetEl.parentElement !== initActionsEl) {
        initActionsEl.appendChild(targetEl);
      }
      targetEl.classList.remove("hidden");
      document.getElementById("boss-timer").textContent = "";
      renderText();
      startLoop();
    }

    function collectCaptureEndings() {
      const totalSkills = skillsUsed.freeze + skillsUsed.magnet + skillsUsed.kill9;
      const earned = [];
      if (elapsed < 10) earned.push("speedrun_s");
      if (totalSkills === 0) earned.push("pure_hands");
      if (performance.now() < frozenUntil) earned.push("freeze_bully");
      if (skillsUsed.kill9 >= 2) earned.push("kill9_finisher");
      if (skillsUsed.freeze >= 1 && skillsUsed.magnet >= 1 && skillsUsed.kill9 >= 1) earned.push("skill_combo");
      if (skillsUsed.magnet >= 1) earned.push("magnet_capture");
      earned.push("normal_capture");
      return earned;
    }

    function handleTargetHit(e) {
      if (!running) return;
      e.preventDefault();
      e.stopPropagation();
      idleSec = 0;

      if (!awakened) {
        awakenBoss();
        return;
      }

      if (shielded) {
        shielded = false;
        hp1ShieldTimer = 0;
        Audio.shield();
        shakeWin();
        spawnSpark(bx + 36, by, L() === "zh" ? "🛡️ 破盾！" : "🛡️ Shield Broken!", "var(--cyan)");
        setTaunt("sudo 藍盾碎咗！趁佢未再生快補刀！", "sudo shield shattered! Hit before it regens!");
        renderTargetVisual();
        return;
      }

      hp--;
      hitsLanded++;
      Audio.hit();
      shakeWin();
      spawnSpark(bx + 36, by, "-1 HP 💥", "var(--danger)");

      if (hp <= 0) {
        renderHp();
        const earned = collectCaptureEndings();
        const primary = earned.find(id => !Endings.isUnlocked("boss", id)) || earned[0];
        const rank = elapsed < 10 ? "RANK S" : (elapsed < 19 ? "RANK A" : "RANK B");
        finishWithEnding(primary, `${rank} · ${elapsed.toFixed(1)}s`, false, earned);
        return;
      }

      const speedBoost = 1 + (5 - hp) * 0.24;
      bvx = (Math.random() < 0.5 ? -1 : 1) * 205 * speedBoost;
      bvy = (Math.random() < 0.5 ? -1 : 1) * 170 * speedBoost;

      if (hp === 4) {
        shielded = true;
        setTaunt("🛡️ 佢開咗 sudo 藍盾！要打兩下或用 kill -9 強拆！", "🛡️ sudo shield up! Double-hit or kill -9!");
      } else if (hp === 3) {
        spawnDecoys(5);
        setTaunt("🥷 五重影分身！點錯 3 個假分身會當機！", "🥷 5 Shadow Clones! Tap 3 decoys = crash!");
      } else if (hp === 2) {
        clearDecoys();
        blockerHp = 3;
        blockerTimer = 0;
        renderBlockerText();
        blockerEl.classList.remove("hidden");
        Audio.alert();
        setTaunt("⚠️ 佢匿咗喺後面！連拍 3 下打爛或 kill -9！", "⚠️ It's hiding! Smack 3× or kill -9!");
      } else if (hp === 1) {
        hp1ShieldTimer = 0;
        setTaunt("🔥 殘血縮細暴走！4.5 秒唔收頭會再生護盾！", "🔥 Tiny Panic Mode! Finish within 4.5s or shield regens!");
      }

      renderHp();
      renderTargetVisual();
    }

    function useSkill(name) {
      if (!running || !awakened || cds[name] > 0) return;
      idleSec = 0;
      cds[name] = CD_MAX[name];
      skillsUsed[name]++;

      if (name === "freeze") {
        frozenUntil = performance.now() + 1700;
        Audio.freeze();
        spawnSpark(bx + 36, by, "❄️ FROZEN 1.7s", "var(--cyan)");
        setTaunt("❄️ 凍結 1.7 秒！動作要快！", "❄️ Frozen for 1.7s!");
      } else if (name === "magnet") {
        const w = Math.max(260, arena.clientWidth || 320);
        const h = Math.max(240, arena.clientHeight || 320);
        bx = Math.round(w * 0.5 - (targetEl.offsetWidth || 84) * 0.5);
        by = Math.round(h * 0.62);
        bvx *= 0.35;
        bvy *= 0.35;
        Audio.magnet();
        spawnSpark(bx + 36, by, "🧲 PULLED!", "var(--accent)");
        setTaunt("🧲 強制拉返中間兼減速！", "🧲 Pulled to center!");
      } else if (name === "kill9") {
        Audio.kill9();
        shakeWin();
        if (decoys.length) clearDecoys();
        if (blockerHp > 0) { blockerHp = 0; blockerTimer = 0; blockerEl.classList.add("hidden"); }
        if (shielded) { shielded = false; hp1ShieldTimer = 0; }
        spawnSpark(bx + 36, by, "⚡ SIGKILL", "var(--purple)");
        setTaunt("⚡ kill -9 一鍵清分身、破盾兼秒殺阻擋！", "⚡ SIGKILL cleared all obstacles!");
      }

      renderTargetVisual();
      renderSkills();
    }

    function tick(now) {
      if (!active) { raf = null; return; }
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;

      if (running) {
        if (awakened) {
          elapsed = (now - startedAt) / 1000;
          document.getElementById("boss-timer").textContent = `${elapsed.toFixed(1)}s`;
        } else {
          idleSec += dt;
          if (idleSec >= 15) {
            finishWithEnding("afk_zen", L() === "zh" ? "佛系 15.0s" : "AFK 15.0s", false);
          }
        }

        // Hidden blocker timeout ending: ignore the 99% blocker for 7s -> reaches 100%!
        if (awakened && blockerHp > 0) {
          blockerTimer += dt;
          if (blockerTimer >= 7.0) {
            blockerHp = 0;
            finishWithEnding("blocker_timeout", "100% REBOOT", true);
          }
        }

        if (running && awakened && hp === 1 && !shielded && now >= frozenUntil) {
          hp1ShieldTimer += dt;
          if (hp1ShieldTimer >= 4.5) {
            shielded = true;
            hp1ShieldTimer = 0;
            Audio.shield();
            spawnSpark(bx + 32, by, "🛡️ REGEN!", "var(--cyan)");
          }
        }

        let cdChanged = false;
        ["freeze", "magnet", "kill9"].forEach(k => {
          if (cds[k] > 0) { cds[k] = Math.max(0, cds[k] - dt); cdChanged = true; }
        });
        if (cdChanged) renderSkills();

        if (running && awakened && now >= frozenUntil) {
          const w = Math.max(260, arena.clientWidth || 320);
          const h = Math.max(240, arena.clientHeight || 320);
          const bw = targetEl.offsetWidth || 84;
          const bh = targetEl.offsetHeight || 36;
          const minY = 112;
          const maxX = Math.max(12, w - bw - 10);
          const maxY = Math.max(minY + 10, h - bh - 10);

          const cx = bx + bw * 0.5;
          const cy = by + bh * 0.5;
          const dx = cx - pointerX;
          const dy = cy - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 96) {
            const push = (96 - dist) * 5.2 * dt;
            bvx += (dx / dist) * push * 14;
            bvy += (dy / dist) * push * 14;
          }

          if (hp <= 2 && Math.random() < 0.065) {
            bvx += (Math.random() - 0.5) * 210;
            bvy += (Math.random() - 0.5) * 180;
          }

          const cap = hp === 1 ? 330 : (hp === 2 ? 285 : 245);
          const spd = Math.hypot(bvx, bvy) || 1;
          if (spd > cap) { bvx = (bvx / spd) * cap; bvy = (bvy / spd) * cap; }

          bx += bvx * dt;
          by += bvy * dt;

          if (bx < 10) { bx = 10; bvx = Math.abs(bvx); }
          if (bx > maxX) { bx = maxX; bvx = -Math.abs(bvx); }
          if (by < minY) { by = minY; bvy = Math.abs(bvy); }
          if (by > maxY) { by = maxY; bvy = -Math.abs(bvy); }

          targetEl.style.left = `${Math.round(bx)}px`;
          targetEl.style.top = `${Math.round(by)}px`;

          decoys.forEach(d => {
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            if (d.x < 10) { d.x = 10; d.vx = Math.abs(d.vx); }
            if (d.x > maxX) { d.x = maxX; d.vx = -Math.abs(d.vx); }
            if (d.y < minY) { d.y = minY; d.vy = Math.abs(d.vy); }
            if (d.y > maxY) { d.y = maxY; d.vy = -Math.abs(d.vy); }
            d.el.style.left = `${Math.round(d.x)}px`;
            d.el.style.top = `${Math.round(d.y)}px`;
          });
          renderTargetVisual();
        }
      }

      raf = requestAnimationFrame(tick);
    }

    function startLoop() {
      lastTs = performance.now();
      if (!raf && active) raf = requestAnimationFrame(tick);
    }

    arena.addEventListener("pointermove", (e) => {
      const r = arena.getBoundingClientRect();
      pointerX = e.clientX - r.left;
      pointerY = e.clientY - r.top;
    });
    arena.addEventListener("pointerleave", () => { pointerX = -999; pointerY = -999; });

    document.getElementById("boss-restart-top").addEventListener("click", () => reset(false));
    document.getElementById("boss-replay").addEventListener("click", () => reset(false));

    yesEl.addEventListener("click", () => {
      if (!running) return;
      const totalSkills = skillsUsed.freeze + skillsUsed.magnet + skillsUsed.kill9;
      if (!awakened && hitsLanded === 0 && totalSkills === 0 && idleSec <= 3.5) {
        finishWithEnding("peace_instant", L() === "zh" ? "0 反抗 · 光速中伏" : "Instant Trap", true);
      } else {
        finishWithEnding("peace_hesitate", L() === "zh" ? "被迫屈服" : "Surrendered", true);
      }
    });

    document.getElementById("os-btn-r").addEventListener("click", () => {
      if (!running) return;
      const os = OS.get();
      shakeWin();
      finishWithEnding("os_close", os.osCloseTag, false, null, os.closeDesc[L()]);
    });
    document.getElementById("os-btn-y").addEventListener("click", () => {
      if (!running) return;
      const os = OS.get();
      finishWithEnding("os_minimize", os.osMinTag, false, null, os.minDesc[L()]);
    });
    document.getElementById("os-btn-g").addEventListener("click", () => {
      if (!running) return;
      const os = OS.get();
      shakeWin();
      finishWithEnding("os_fullscreen", os.osFullTag, false, null, os.fullDesc[L()]);
    });

    targetEl.addEventListener("pointerdown", handleTargetHit);
    targetEl.addEventListener("contextmenu", (e) => e.preventDefault());
    targetEl.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || !running) return;
      if (!awakened) {
        awakenBoss();
        return;
      }
      if (performance.now() < frozenUntil) return;
      const now = performance.now();
      if (now - lastHoverDodge < 260) return;
      if (Math.random() < 0.48) {
        lastHoverDodge = now;
        Audio.dodge();
        const cap = 300;
        bvx = Math.max(-cap, Math.min(cap, -bvx * 1.15));
        bvy = Math.max(-cap, Math.min(cap, -bvy * 1.15));
      }
    });

    document.getElementById("boss-blk-btn").addEventListener("pointerdown", (e) => {
      e.preventDefault();
      idleSec = 0;
      blockerHp = Math.max(0, blockerHp - 1);
      Audio.hit();
      shakeWin();
      if (blockerHp <= 0) {
        blockerTimer = 0;
        blockerEl.classList.add("hidden");
        setTaunt("✋ 打爛咗阻擋窗！繼續追！", "✋ Smashed the blocker! Keep hunting!");
      } else {
        renderBlockerText();
      }
    });

    document.getElementById("sk-freeze").addEventListener("click", () => useSkill("freeze"));
    document.getElementById("sk-magnet").addEventListener("click", () => useSkill("magnet"));
    document.getElementById("sk-kill9").addEventListener("click", () => useSkill("kill9"));

    window.addEventListener("keydown", (e) => {
      if (!active) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "1") useSkill("freeze");
      else if (e.key === "2") useSkill("magnet");
      else if (e.key === "3") useSkill("kill9");
      else if (e.key === "r" || e.key === "R") reset(false);
    });

    reset(true);

    return {
      onLangChange: renderText,
      setActive(v) {
        active = v;
        if (v) startLoop();
      }
    };
  }

  global.initBossGame = initBossGame;
})(window);
