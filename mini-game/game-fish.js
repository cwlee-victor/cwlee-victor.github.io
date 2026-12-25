(function (global) {
  "use strict";

  const SKIN_KEYS = ["merit", "loss", "oom", "noot", "hair", "salary"];
  const SKINS = {
    merit: { tab: { zh: "功德", en: "Merit" }, unit: { zh: "功德", en: "Merit" }, pop: (n) => ({ zh: `功德 +${n}`, en: `Merit +${n}` }) },
    loss: { tab: { zh: "煉丹", en: "Loss-" }, unit: { zh: "煉丹值", en: "Conv." }, pop: (n) => ({ zh: `Loss -0.0${n}`, en: `Loss -0.0${n}` }) },
    oom: { tab: { zh: "防 OOM", en: "No-OOM" }, unit: { zh: "顯存盾", en: "VRAM" }, pop: (n) => ({ zh: `防 OOM +${n}`, en: `VRAM +${n}` }) },
    noot: { tab: { zh: "唔加班", en: "No-OT" }, unit: { zh: "收工值", en: "Chill" }, pop: (n) => ({ zh: `準時走 +${n}`, en: `6PM +${n}` }) },
    hair: { tab: { zh: "防脫髮", en: "Hair+" }, unit: { zh: "髮量", en: "Hair" }, pop: (n) => ({ zh: `髮量 +${n}`, en: `Hair +${n}` }) },
    salary: { tab: { zh: "加薪", en: "Raise+" }, unit: { zh: "人工值", en: "Comp" }, pop: (n) => ({ zh: `人工 +${n}%`, en: `Raise +${n}%` }) }
  };

  const REALMS = [
    { min: 0, aura: 0, zh: "煉氣 · 實習調參", en: "Tier 1 · Intern Tuner" },
    { min: 60, aura: 1, zh: "築基 · 跑通 Demo", en: "Tier 2 · Demo Builder" },
    { min: 180, aura: 2, zh: "金丹 · 刷爆 Bench", en: "Tier 3 · Bench Crusher" },
    { min: 360, aura: 3, zh: "元嬰 · 頂會 Oral", en: "Tier 4 · NeurIPS Oral" },
    { min: 560, aura: 3, zh: "化神 · 開源破萬星", en: "Tier 5 · 10k GitHub Stars" },
    { min: 780, aura: 4, zh: "合體 · 算力自由", en: "Tier 6 · Compute Sovereign" },
    { min: 1000, aura: 4, zh: "大乘 · 飛升 SOTA", en: "Tier 7 · Ascended SOTA" }
  ];

  const ENCOUNTERS = [
    { kind: "tea", zh: "🧋 同事請飲凍檸茶！未來 6 秒敲擊雙倍！", en: "🧋 Free Iced Lemon Tea! 2× tap power for 6s!" },
    { kind: "bonus", delta: 24, zh: "⚡ 機房執到一張閒置 A100！（+24）", en: "⚡ Found an idle A100! (+24)" },
    { kind: "bonus", delta: 18, zh: "🐛 冇改 Code 但個 Bug 自己好返咗！（+18）", en: "🐛 Bug fixed itself mysteriously! (+18)" },
    { kind: "mystery", zh: "🎰 盲盒奇遇！", en: "🎰 Mystery Box!" },
    { kind: "debuff", delta: -7, zh: "📉 突然斷 Wi-Fi 卡了一下（-7）", en: "📉 Random Wi-Fi hiccup (-7)" }
  ];

  const UPGRADES = [
    { id: "tap", baseCost: 35, zh: "雙倍指力 (+1/敲)", en: "Tap Power (+1/tap)" },
    { id: "crit", baseCost: 55, zh: "金光暴擊 (+×2)", en: "Crit Ring (+×2)" },
    { id: "intern", baseCost: 45, zh: "實習生浮游炮 (+1/s)", en: "Intern Orbit (+1/s)" },
    { id: "h100", baseCost: 170, zh: "H100 算力炮 (+6/s)", en: "H100 Orbit (+6/s)" },
    { id: "shield", baseCost: 75, zh: "渡劫護盾 (需求-25%)", en: "Storm Shield (-25%)" },
    { id: "incense", baseCost: 90, zh: "香火倍增 (高連擊+1×)", en: "Combo Boost (+1×)" }
  ];

  function initFishGame(ctx) {
    const Audio = global.MemeAudio;
    const Endings = global.MemeEndings;
    const OS = global.MemeOS;

    let active = false;
    let skin = SKIN_KEYS[Math.floor(Math.random() * SKIN_KEYS.length)];
    let score = 0;
    let lifetime = 0;
    let combo = 0;
    let lastTap = 0;
    let realmIdx = 0;
    let owned = { tap: 0, crit: 0, intern: 0, h100: 0, shield: 0, incense: 0 };

    let critCount = 0;
    let muteTaps = 0;
    let skinsUsed = new Set();
    let teaBuffUntil = 0;
    let knocksToEncounter = 14;

    let critActive = false;
    let critScale = 1.65;
    let critCooldown = 2.4;

    let trib = null;
    let nextTribAt = 55;

    let orbitAngle = 0;
    let autoAccum = 0;
    let raf = null;
    let lastTs = 0;

    try {
      const saved = JSON.parse(localStorage.getItem("meme_fish_v2") || "null");
      if (saved && typeof saved.score === "number") {
        score = saved.score;
        lifetime = saved.lifetime || saved.score;
        if (saved.owned) owned = Object.assign(owned, saved.owned);
        if (Array.isArray(saved.skinsUsed)) saved.skinsUsed.forEach(s => skinsUsed.add(s));
        realmIdx = computeRealm(lifetime);
        nextTribAt = Math.max(55, lifetime + 65);
      }
    } catch (_) {}

    function L() { return ctx.getLang(); }

    function save() {
      try {
        localStorage.setItem("meme_fish_v2", JSON.stringify({
          score,
          lifetime,
          owned,
          skinsUsed: Array.from(skinsUsed)
        }));
      } catch (_) {}
    }

    function morphRandomSkin() {
      const unseen = SKIN_KEYS.filter(k => !skinsUsed.has(k) && k !== skin);
      const pool = unseen.length ? unseen : SKIN_KEYS.filter(k => k !== skin);
      skin = pool[Math.floor(Math.random() * pool.length)] || SKIN_KEYS[0];
    }

    function computeRealm(val) {
      let idx = 0;
      for (let i = REALMS.length - 1; i >= 0; i--) {
        if (val >= REALMS[i].min) { idx = i; break; }
      }
      return idx;
    }

    function autoRate() {
      return (owned.intern || 0) * 1 + (owned.h100 || 0) * 6;
    }

    function baseTapPower() {
      return 1 + (owned.tap || 0);
    }

    function critMultiplier() {
      return 5 + (owned.crit || 0) * 2;
    }

    function setEvent(text, kind) {
      const el = document.getElementById("fish-event");
      el.textContent = text;
      el.className = "fish-event" + (kind ? " " + kind : "");
    }

    function spawnFloat(text, cls) {
      const altar = document.getElementById("fish-altar");
      const el = document.createElement("span");
      el.className = "fish-float" + (cls ? " " + cls : "");
      el.textContent = text;
      const jitter = Math.round((Math.random() - 0.5) * 96);
      el.style.left = `calc(50% + ${jitter}px)`;
      altar.appendChild(el);
      setTimeout(() => el.remove(), 830);
    }

    function triggerEndingIfNew(id) {
      if (Endings.isUnlocked("fish", id)) return;
      const res = Endings.unlock("fish", id, L());
      if (!res) return;
      const e = res.entry;
      document.getElementById("fish-end-emoji").textContent = e.emoji;
      document.getElementById("fish-end-title").textContent = e.title[L()];
      document.getElementById("fish-end-desc").textContent = e.desc[L()];
      document.getElementById("fish-end-keep").textContent = L() === "zh" ? "繼續修仙" : "Keep Going";
      document.getElementById("fish-end-reborn").textContent = L() === "zh" ? "轉世重開 ↻" : "Reincarnate ↻";
      document.getElementById("fish-end-modal").classList.remove("hidden");
    }

    function checkAllEndings() {
      if (lifetime >= 30) triggerEndingIfNew("first_merit");
      if (critCount >= 3) triggerEndingIfNew("rhythm_god");
      if (combo >= 30) triggerEndingIfNew("speed_demon");
      if (combo >= 60) triggerEndingIfNew("broken_fish");
      if (lifetime >= 60 && (owned.intern || 0) === 0 && (owned.h100 || 0) === 0) triggerEndingIfNew("pure_manual");
      if ((owned.intern || 0) >= 1 && (owned.h100 || 0) >= 1) triggerEndingIfNew("capitalist");
      if (skinsUsed.size >= 4) triggerEndingIfNew("skin_collector");
      if (muteTaps >= 15) triggerEndingIfNew("mute_zen");
      if (lifetime >= 180) triggerEndingIfNew("realm_jindan");
      if (lifetime >= 450) triggerEndingIfNew("realm_yuanying");
      if (lifetime >= 1000) triggerEndingIfNew("ascend_sota");
    }

    function triggerRandomEncounter() {
      // Bias slightly toward Tea buff if tea_buff_crit not yet unlocked so players encounter it naturally
      const pickTea = !Endings.isUnlocked("fish", "tea_buff_crit") && Math.random() < 0.42;
      const ev = pickTea ? ENCOUNTERS[0] : ENCOUNTERS[Math.floor(Math.random() * ENCOUNTERS.length)];
      if (ev.kind === "tea") {
        teaBuffUntil = Date.now() + 6000;
        Audio.save();
        setEvent(ev[L()], "good");
        spawnFloat("🧋 2× BUFF!", "crit");
      } else if (ev.kind === "bonus") {
        score += ev.delta;
        lifetime += ev.delta;
        Audio.save();
        setEvent(ev[L()], "good");
        spawnFloat(`+${ev.delta}!`, "crit");
      } else if (ev.kind === "mystery") {
        const roll = Math.random() < 0.72 ? (12 + Math.floor(Math.random() * 28)) : -8;
        score = Math.max(0, score + roll);
        if (roll > 0) lifetime += roll;
        setEvent(
          L() === "zh"
            ? (roll > 0 ? `🎰 盲盒開出大獎 +${roll}！` : `🎰 盲盒開出空歡喜 ${roll}`)
            : (roll > 0 ? `🎰 Mystery Box Jackpot +${roll}!` : `🎰 Mystery Box dud ${roll}`),
          roll > 0 ? "good" : "bad"
        );
        spawnFloat(roll > 0 ? `+${roll}!` : `${roll}`, roll > 0 ? "crit" : "bad");
      } else {
        score = Math.max(0, score + ev.delta);
        Audio.poof();
        setEvent(ev[L()], "bad");
        spawnFloat(`${ev.delta}`, "bad");
      }
    }

    function startTribulation() {
      const pool = OS.get().tribulations;
      const item = pool[Math.floor(Math.random() * pool.length)];
      const rawNeed = 16 + Math.min(4, realmIdx) * 4;
      const shieldCut = Math.min(0.6, (owned.shield || 0) * 0.25);
      const need = Math.max(8, Math.round(rawNeed * (1 - shieldCut)));
      trib = { item, need, got: 0, ttl: 4.2, maxTtl: 4.2 };
      Audio.thunder();
      document.getElementById("fish-altar").classList.add("tribulation");
      document.getElementById("fish-trib").classList.remove("hidden");
      document.getElementById("fish-trib-msg").textContent = item[L()];
      document.getElementById("fish-trib-cnt").textContent = `0 / ${need}`;
      document.getElementById("fish-altar").classList.add("shake");
      setTimeout(() => document.getElementById("fish-altar").classList.remove("shake"), 240);
    }

    function endTribulation(survived) {
      document.getElementById("fish-altar").classList.remove("tribulation");
      document.getElementById("fish-trib").classList.add("hidden");
      trib = null;
      nextTribAt = lifetime + 85 + realmIdx * 28;

      if (survived) {
        const reward = 45 + realmIdx * 18;
        score += reward;
        lifetime += reward;
        morphRandomSkin();
        Audio.realmUp();
        spawnFloat(`✨ 渡劫成功 +${reward}!`, "crit");
        setEvent(
          L() === "zh" ? `✨ 渡劫成功！形態變幻為【${SKINS[skin].tab.zh}】，+${reward}！` : `✨ Tribulation Cleared! Shifted to [${SKINS[skin].tab.en}] (+${reward})!`,
          "good"
        );
        triggerEndingIfNew("trib_survivor");
        if ((owned.shield || 0) >= 1) triggerEndingIfNew("shield_monk");
      } else {
        const loss = Math.min(score, 25);
        score = Math.max(0, score - loss);
        Audio.boom();
        spawnFloat(`💥 被劈焦 -${loss}`, "bad");
        setEvent(
          L() === "zh" ? `💥 手速唔夠被天雷劈黑（-${loss}）！` : `💥 Too slow! Zapped by lightning (-${loss})!`,
          "bad"
        );
        triggerEndingIfNew("trib_fried");
      }
      checkRealmAdvance();
      checkAllEndings();
      save();
      render();
    }

    function checkRealmAdvance() {
      const nextIdx = computeRealm(lifetime);
      if (nextIdx > realmIdx) {
        realmIdx = nextIdx;
        morphRandomSkin();
        Audio.realmUp();
        setEvent(
          L() === "zh" ? `🌟 突破【${REALMS[realmIdx].zh}】· 形態切換為【${SKINS[skin].tab.zh}】！` : `🌟 Ascended: ${REALMS[realmIdx].en}!`,
          "good"
        );
      }
    }

    function knock() {
      const now = Date.now();
      combo = (now - lastTap < 440) ? combo + 1 : 1;
      lastTap = now;
      skinsUsed.add(skin);
      if (!Audio.isEnabled()) muteTaps++;

      const teaActive = now < teaBuffUntil;

      let isCrit = false;
      if (critActive && critScale >= 0.91 && critScale <= 1.12) {
        isCrit = true;
        critCount++;
        critActive = false;
        critCooldown = 2.8 + Math.random() * 1.4;
        document.getElementById("fish-crit-ring").style.opacity = "0";
        if (teaActive) triggerEndingIfNew("tea_buff_crit");
      }

      const incenseBonus = owned.incense || 0;
      const comboMult = combo >= 40 ? (3 + incenseBonus) : (combo >= 18 ? (2 + incenseBonus) : 1);
      const gain = baseTapPower() * (isCrit ? critMultiplier() : comboMult) * (teaActive ? 2 : 1);
      score += gain;
      lifetime += gain;

      Audio.woodblock(1 + Math.min(0.28, combo * 0.005), isCrit);

      const btn = document.getElementById("fish-btn");
      const mallet = document.getElementById("fish-mallet");
      const ripple = document.getElementById("fish-ripple");
      btn.classList.remove("knocked");
      mallet.classList.remove("hit");
      ripple.classList.remove("go");
      void btn.offsetWidth;
      btn.classList.add("knocked");
      mallet.classList.add("hit");
      ripple.classList.add("go");

      if (isCrit) {
        document.getElementById("fish-altar").classList.add("shake");
        setTimeout(() => document.getElementById("fish-altar").classList.remove("shake"), 200);
        spawnFloat(L() === "zh" ? `⚡ 天人合一 +${gain}!` : `⚡ PERFECT CRIT +${gain}!`, "crit");
        setEvent(
          L() === "zh" ? `⚡ 金光暴擊 ×${critMultiplier()}！（+${gain}）` : `⚡ Rhythm Crit ×${critMultiplier()}! (+${gain})`,
          "good"
        );
      } else {
        spawnFloat(SKINS[skin].pop(gain)[L()], (comboMult >= 3 || teaActive) ? "crit" : "");
      }

      if (trib) {
        trib.got++;
        document.getElementById("fish-trib-cnt").textContent = `${trib.got} / ${trib.need}`;
        if (trib.got >= trib.need) {
          endTribulation(true);
          return;
        }
      } else if (lifetime >= nextTribAt) {
        startTribulation();
      } else {
        knocksToEncounter--;
        if (knocksToEncounter <= 0) {
          knocksToEncounter = 14 + Math.floor(Math.random() * 8);
          triggerRandomEncounter();
        }
      }

      checkRealmAdvance();
      checkAllEndings();
      save();
      render();
    }

    function renderOrbitBots() {
      const layer = document.getElementById("fish-orbits");
      const totalDots = Math.min(10, (owned.intern || 0) + (owned.h100 || 0) * 2);
      if (layer.children.length !== totalDots) {
        layer.innerHTML = "";
        for (let i = 0; i < totalDots; i++) {
          const d = document.createElement("span");
          d.className = "fish-bot-dot";
          if (i >= (owned.intern || 0)) d.style.background = "var(--cyan)";
          layer.appendChild(d);
        }
      }
      const rx = 104, ry = 82;
      for (let i = 0; i < layer.children.length; i++) {
        const a = orbitAngle + (i / layer.children.length) * Math.PI * 2;
        layer.children[i].style.transform = `translate(${(Math.cos(a) * rx).toFixed(1)}px, ${(Math.sin(a) * ry).toFixed(1)}px)`;
      }
    }

    function render() {
      const sk = SKINS[skin];
      const teaTag = Date.now() < teaBuffUntil ? " · 🧋 2×" : "";
      document.getElementById("fish-skin-tag").textContent = L() === "zh"
        ? `當前形態 · ${sk.tab.zh}${teaTag}`
        : `Form · ${sk.tab.en}${teaTag}`;
      document.getElementById("fish-score").textContent = String(score);
      document.getElementById("fish-unit").textContent = sk.unit[L()];
      document.getElementById("fish-realm").textContent = REALMS[realmIdx][L()];
      document.getElementById("fish-rate").textContent = L() === "zh"
        ? `自動 +${autoRate()}/s · 指力 ${baseTapPower()} · Combo ${combo}`
        : `Auto +${autoRate()}/s · Tap ${baseTapPower()} · Combo ${combo}`;

      const nextRealm = REALMS[realmIdx + 1];
      if (nextRealm) {
        const prevMin = REALMS[realmIdx].min;
        const pct = Math.min(100, Math.max(0, ((lifetime - prevMin) / (nextRealm.min - prevMin)) * 100));
        document.getElementById("fish-realm-fill").style.width = `${pct}%`;
        document.getElementById("fish-next-realm").textContent = L() === "zh"
          ? `下個境界：${lifetime}/${nextRealm.min}`
          : `Next Tier: ${lifetime}/${nextRealm.min}`;
      } else {
        document.getElementById("fish-realm-fill").style.width = "100%";
        document.getElementById("fish-next-realm").textContent = L() === "zh" ? "已達最高境界 ✨" : "MAX ASCENDED ✨";
      }

      const altar = document.getElementById("fish-altar");
      altar.classList.remove("realm-0", "realm-1", "realm-2", "realm-3", "realm-4");
      altar.classList.add(`realm-${REALMS[realmIdx].aura}`);

      document.getElementById("fish-reset").textContent = L() === "zh" ? "轉世" : "Reset";
      document.getElementById("fish-hint").textContent = L() === "zh"
        ? "金光圈貼近虛線框敲擊可觸發暴擊；升境界、渡劫或奇遇會帶來隨機變化。"
        : "Tap when the golden ring aligns for crits; realms, storms & encounters shift the run.";

      const shop = document.getElementById("fish-shop");
      shop.innerHTML = UPGRADES.map(u => {
        const cnt = owned[u.id] || 0;
        const cost = Math.round(u.baseCost * Math.pow(1.62, cnt));
        const ok = score >= cost;
        return `
          <button type="button" class="fish-upg${ok ? " can-buy" : ""}" data-upg="${u.id}" ${ok ? "" : "disabled"}>
            <span class="fish-upg-name">${u[L()]} <small>Lv.${cnt}</small></span>
            <span class="fish-upg-meta">${L() === "zh" ? "消耗" : "Cost"} ${cost}</span>
          </button>
        `;
      }).join("");

      shop.querySelectorAll("[data-upg]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-upg");
          const u = UPGRADES.find(x => x.id === id);
          const cnt = owned[id] || 0;
          const cost = Math.round(u.baseCost * Math.pow(1.62, cnt));
          if (score < cost) return;
          score -= cost;
          owned[id] = cnt + 1;
          Audio.save();
          checkAllEndings();
          save();
          render();
        });
      });
    }

    function resetProgress() {
      score = 0; lifetime = 0; combo = 0; realmIdx = 0; nextTribAt = 55;
      critCount = 0; muteTaps = 0; teaBuffUntil = 0; knocksToEncounter = 14;
      owned = { tap: 0, crit: 0, intern: 0, h100: 0, shield: 0, incense: 0 };
      morphRandomSkin();
      if (trib) {
        document.getElementById("fish-altar").classList.remove("tribulation");
        document.getElementById("fish-trib").classList.add("hidden");
        trib = null;
      }
      document.getElementById("fish-end-modal").classList.add("hidden");
      setEvent("", "");
      save();
      render();
    }

    function tick(now) {
      if (!active) { raf = null; return; }
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;

      orbitAngle += dt * 1.5;
      renderOrbitBots();

      const ringEl = document.getElementById("fish-crit-ring");
      if (critActive) {
        critScale -= dt * 0.94;
        if (critScale <= 0.72) {
          critActive = false;
          critCooldown = 2.2 + Math.random() * 1.6;
          ringEl.style.opacity = "0";
        } else {
          const near = critScale >= 0.91 && critScale <= 1.12;
          ringEl.style.opacity = near ? "1" : "0.65";
          ringEl.style.transform = `scale(${critScale.toFixed(3)})`;
          ringEl.style.borderColor = near ? "#22c55e" : "#f59e0b";
        }
      } else {
        critCooldown -= dt;
        if (critCooldown <= 0) { critActive = true; critScale = 1.65; }
      }

      if (trib) {
        trib.ttl -= dt;
        document.getElementById("fish-trib-fuse").style.width = `${Math.max(0, (trib.ttl / trib.maxTtl) * 100)}%`;
        if (trib.ttl <= 0) endTribulation(false);
      }

      const rate = autoRate();
      if (rate > 0) {
        autoAccum += rate * dt;
        if (autoAccum >= 1) {
          const whole = Math.floor(autoAccum);
          autoAccum -= whole;
          score += whole;
          lifetime += whole;
          checkRealmAdvance();
          checkAllEndings();
          render();
          save();
        }
      }

      raf = requestAnimationFrame(tick);
    }

    const fishBtnEl = document.getElementById("fish-btn");
    fishBtnEl.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      knock();
    });
    fishBtnEl.addEventListener("contextmenu", (e) => e.preventDefault());
    window.addEventListener("keydown", (e) => {
      if (!active || e.code !== "Space" || e.repeat) return;
      const modal = document.getElementById("fish-end-modal");
      if (modal && !modal.classList.contains("hidden")) return;
      e.preventDefault();
      knock();
    });
    document.getElementById("fish-reset").addEventListener("click", resetProgress);
    document.getElementById("fish-end-keep").addEventListener("click", () => {
      document.getElementById("fish-end-modal").classList.add("hidden");
    });
    document.getElementById("fish-end-reborn").addEventListener("click", resetProgress);

    render();
    Endings.renderCodex("fish", L());

    return {
      onLangChange() {
        render();
        Endings.renderCodex("fish", L());
      },
      setActive(v) {
        active = v;
        if (v && !raf) {
          lastTs = performance.now();
          raf = requestAnimationFrame(tick);
        }
      }
    };
  }

  global.initFishGame = initFishGame;
})(window);
