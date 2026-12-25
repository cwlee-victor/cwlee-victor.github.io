(function (global) {
  "use strict";

  const STORAGE_KEY = "meme_endings_v2";

  const CATALOG = {
    boss: [
      {
        id: "peace_instant", emoji: "💸",
        title: { zh: "光速簽賣身契", en: "Instant Sucker" },
        desc: { zh: "睇都唔睇 3 秒內直接同意——多謝閣下慷慨奉獻！", en: "Signed away your soul in under 3s without even reading." },
        hint: { zh: "開局 3 秒內直接撳咗同意掣", en: "Click the trap Accept button within 3 seconds" }
      },
      {
        id: "peace_hesitate", emoji: "😅",
        title: { zh: "被迫屈服", en: "Reluctant Surrender" },
        desc: { zh: "追住拒絕掣打咗半日，最後都係認命簽咗份荒謬條款。", en: "Chased the Reject button, then gave in to the dark pattern anyway." },
        hint: { zh: "追捕過拒絕掣後改撳同意", en: "Fight the button first, then surrender to Accept" }
      },
      {
        id: "speedrun_s", emoji: "🏎️",
        title: { zh: "人類手速極限", en: "Any% Speedrun S" },
        desc: { zh: "10 秒內打爆逃跑掣 5 格血！徹底擊碎黑心彈窗。", en: "Crushed all 5 HP in under 10 seconds!" },
        hint: { zh: "10 秒內成功打爆逃跑掣", en: "Defeat the runaway button in under 10s" }
      },
      {
        id: "pure_hands", emoji: "🥋",
        title: { zh: "裸裝武僧", en: "Pure Hands" },
        desc: { zh: "一招技能都唔用，純靠雙手硬剛逃跑掣獲勝。", en: "Beat all 5 HP without touching a single skill." },
        hint: { zh: "零技能打爆逃跑掣", en: "Win with 0 skills used" }
      },
      {
        id: "freeze_bully", emoji: "🥶",
        title: { zh: "雪櫃戰神", en: "Cryo Finisher" },
        desc: { zh: "趁佢結緊冰一巴收頭，毫無武德但極度解氣。", en: "Landed the final blow while it was frozen solid." },
        hint: { zh: "喺 Freeze 狀態下補刀收頭", en: "Finish it off while frozen" }
      },
      {
        id: "kill9_finisher", emoji: "☠️",
        title: { zh: "Root 權限處決", en: "SIGKILL Overlord" },
        desc: { zh: "連交兩次 kill -9 徹底終結流氓視窗。", en: "Double SIGKILL. No rogue UI survives." },
        hint: { zh: "單局用過至少 2 次 kill -9 並獲勝", en: "Win after using kill -9 twice" }
      },
      {
        id: "magnet_capture", emoji: "🧲",
        title: { zh: "萬磁王收網", en: "Magneto" },
        desc: { zh: "走得去邊？扯返中間直接鎮壓！", en: "Yanked it straight back and finished the job." },
        hint: { zh: "用 Magnet 拉扯後成功擊敗", en: "Use Magnet and defeat it" }
      },
      {
        id: "skill_combo", emoji: "🎯",
        title: { zh: "三技連招大師", en: "Full Combo Master" },
        desc: { zh: "Freeze、Magnet、kill -9 全部落齊收服流氓掣！", en: "Used all three counter-skills in one capture!" },
        hint: { zh: "單局內三招技能全部用過並獲勝", en: "Use Freeze, Magnet, and kill -9 in one winning run" }
      },
      {
        id: "normal_capture", emoji: "🏆",
        title: { zh: "成功拒絕！", en: "Declined at Last" },
        desc: { zh: "經歷重重阻撓終於成功撳到拒絕，保住銀包同尊嚴。", en: "Against all dark patterns, you successfully declined." },
        hint: { zh: "打爆逃跑掣 5 格血", en: "Defeat the runaway button" }
      },
      {
        id: "decoy_victim", emoji: "🤡",
        title: { zh: "影分身受害者", en: "Clone Victim" },
        desc: { zh: "連點 3 個假分身，成個視窗笑到當機自動幫你扣咗款。", en: "Tapped 3 decoys — the clones laughed so hard the app crashed." },
        hint: { zh: "單局連中 3 個假分身", en: "Tap 3 shadow clone decoys" }
      },
      {
        id: "blocker_timeout", emoji: "🌀",
        title: { zh: "真係裝完強制更新", en: "Update Reached 100%" },
        desc: { zh: "望住個 99% 阻擋畫面 7 秒冇拍走，結果真係跳到 100% 幫你重啟咗！", en: "Ignored the 99% blocker for 7s — it actually rebooted on you!" },
        hint: { zh: "系統阻擋畫面彈出後忍手 7 秒唔拍走", en: "Ignore the blocking overlay for 7 seconds" }
      },
      {
        id: "os_close", emoji: "🔴",
        title: { zh: "關閉視窗逃避現實", en: "Force Quit" },
        desc: { zh: "直接關咗個視窗——唔睇就當取消咗！", en: "Closed the window directly. Problem solved!" },
        hint: { zh: "留意視窗標題列嘅關閉掣…", en: "Check the window close button..." }
      },
      {
        id: "os_minimize", emoji: "🟡",
        title: { zh: "眼不見為淨", en: "Minimize Reality" },
        desc: { zh: "將成個流氓彈窗縮埋一邊，明日再算。", en: "Minimized the whole problem away." },
        hint: { zh: "留意視窗標題列嘅縮細掣…", en: "Check the window minimize button..." }
      },
      {
        id: "os_fullscreen", emoji: "🟢",
        title: { zh: "反客為主", en: "Infinite Zoom" },
        desc: { zh: "撳咗放大掣，結果個黑心彈窗佔領晒成個螢幕。", en: "Hit maximize — the dark-pattern window now owns your screen." },
        hint: { zh: "留意視窗標題列嘅放大掣…", en: "Check the window maximize button..." }
      },
      {
        id: "afk_zen", emoji: "🧘",
        title: { zh: "佛系放置勝", en: "AFK Victory" },
        desc: { zh: "企喺度 15 秒完全唔理佢，彈窗尷尬到自己收皮。", en: "Ignored the dialog for 15s until it awkwardly gave up." },
        hint: { zh: "開局後 15 秒完全唔掂任何掣", en: "Wait 15 seconds without touching anything" }
      }
    ],

    fish: [
      {
        id: "first_merit", emoji: "🪷",
        title: { zh: "初入賽博佛門", en: "First Enlightenment" },
        desc: { zh: "累積首 30 點修為，正式踏上電子修仙路。", en: "Reached 30 points. Your cyber monk journey begins." },
        hint: { zh: "累計數值達到 30", en: "Reach 30 lifetime points" }
      },
      {
        id: "rhythm_god", emoji: "🎵",
        title: { zh: "金光節奏天師", en: "Rhythm Master" },
        desc: { zh: "精準打出 3 次天人合一金光暴擊，音遊之魂覺醒！", en: "Landed 3 perfect golden ring crits." },
        hint: { zh: "累計觸發 3 次金光節拍暴擊", en: "Hit 3 golden rhythm ring crits" }
      },
      {
        id: "speed_demon", emoji: "🔥",
        title: { zh: "麒麟臂覺醒", en: "Turbo Fingers" },
        desc: { zh: "一口氣打出 Combo 30+，木魚表面開始冒煙。", en: "Reached a 30+ combo streak. The fish is smoking!" },
        hint: { zh: "單次連擊達到 Combo 30", en: "Reach a 30+ tap combo" }
      },
      {
        id: "broken_fish", emoji: "🩹",
        title: { zh: "木魚敲裂咗", en: "Cracked the Fish" },
        desc: { zh: "連擊飆到 60+ 終於將木魚敲裂，請自備萬能膠。", en: "Combo 60+ literally cracked the wooden fish!" },
        hint: { zh: "極速連擊達到 Combo 60", en: "Hit an insane 60+ tap combo" }
      },
      {
        id: "trib_survivor", emoji: "⚡",
        title: { zh: "雷劫不死身", en: "Storm Survivor" },
        desc: { zh: "頂住天雷狂敲過關，顯存同髮際線雙雙保住！", en: "Survived a Lightning Tribulation intact!" },
        hint: { zh: "成功渡過一次限時天劫", en: "Survive a timed Tribulation" }
      },
      {
        id: "trib_fried", emoji: "🍗",
        title: { zh: "焦黑電烤魚", en: "Crispy Fried Fish" },
        desc: { zh: "渡劫唔夠快被天雷劈黑，成個畫面都係燒焦味。", en: "Failed a tribulation and got zapped extra crispy." },
        hint: { zh: "喺限時天劫中未能敲夠次數", en: "Fail to tap enough during a Tribulation" }
      },
      {
        id: "pure_manual", emoji: "🙏",
        title: { zh: "純手動苦行僧", en: "Pure Manual Monk" },
        desc: { zh: "零掛機純靠雙手敲上築基境（60+）！", en: "Reached Tier 2 (60+) with zero auto-bots owned." },
        hint: { zh: "唔買任何自動浮游炮，手動敲到 60", en: "Reach 60 with 0 auto-orbit upgrades" }
      },
      {
        id: "capitalist", emoji: "🏭",
        title: { zh: "算力資本家", en: "Compute Baron" },
        desc: { zh: "實習生同 H100 浮游炮同時開工，躺平都暴漲。", en: "Own both Intern and H100 orbiting bots simultaneously." },
        hint: { zh: "同時買齊「實習生」同「H100 算力炮」", en: "Own both Intern Orbit and H100 Orbit" }
      },
      {
        id: "skin_collector", emoji: "🎭",
        title: { zh: "百變修仙全才", en: "Master of Forms" },
        desc: { zh: "體驗過 4 種以上隨機木魚形態，萬法歸宗！", en: "Experienced at least 4 distinct wooden fish forms!" },
        hint: { zh: "升境界、渡劫或轉世時會隨機換形態，集齊 4 種", en: "Collect 4 forms across breakthroughs, tribulations & resets" }
      },
      {
        id: "mute_zen", emoji: "🤫",
        title: { zh: "無聲勝有聲", en: "Silent Meditation" },
        desc: { zh: "關咗音效都可以敲足 15 下，頂級摸魚宗師。", en: "Tapped 15 times while muted — stealth monk!" },
        hint: { zh: "撳右上角 🔇 靜音後敲木魚 15 下", en: "Mute sound (🔇) and tap 15 times" }
      },
      {
        id: "tea_buff_crit", emoji: "🧋",
        title: { zh: "凍檸茶覺醒", en: "Iced Lemon Tea Surge" },
        desc: { zh: "喺隨機雙倍奇遇期間打中金光暴擊，爽度翻倍！", en: "Landed a golden crit during a random 2× tea buff!" },
        hint: { zh: "喺雙倍奇遇 buff 期間敲中金光暴擊", en: "Land a rhythm crit while a 2× encounter buff is active" }
      },
      {
        id: "shield_monk", emoji: "🛡️",
        title: { zh: "金鐘罩護體", en: "Iron Bell Shield" },
        desc: { zh: "買咗護體神盾再硬扛天劫，從容不迫！", en: "Bought the Tribulation Shield and cleared a storm!" },
        hint: { zh: "購買「渡劫護盾」後成功渡過一次天劫", en: "Buy Tribulation Shield and survive a storm" }
      },
      {
        id: "realm_jindan", emoji: "🥇",
        title: { zh: "金丹霸榜", en: "Golden Core" },
        desc: { zh: "突破金丹境（180+），所有指標全線飆紅。", en: "Ascended to Tier 3 Golden Core (180+)." },
        hint: { zh: "累計修為突破 180", en: "Reach 180 lifetime points" }
      },
      {
        id: "realm_yuanying", emoji: "📜",
        title: { zh: "頂會 Oral 傳說", en: "Oral Presentation" },
        desc: { zh: "突破元嬰境（450+），Reviewer 全部畀 Strong Accept。", en: "Ascended to Tier 4 (450+)." },
        hint: { zh: "累計修為突破 450", en: "Reach 450 lifetime points" }
      },
      {
        id: "ascend_sota", emoji: "🌌",
        title: { zh: "大乘飛升 SOTA", en: "Ascended SOTA" },
        desc: { zh: "修為破千羽化飛升！全宇宙算力自動讓路。", en: "Reached 1000+ — ultimate SOTA ascension!" },
        hint: { zh: "累計修為突破 1000", en: "Reach 1000 lifetime points" }
      }
    ],

    nan: [
      {
        id: "sota_clean", emoji: "🏆",
        title: { zh: "完美 SOTA 論文", en: "Clean SOTA Run" },
        desc: { zh: "平安穿越五大訓練階段收斂至 Epoch 100，可以交稿！", en: "Converged smoothly to Epoch 100 across all 5 stages." },
        hint: { zh: "成功通關 Epoch 100", en: "Reach Epoch 100" }
      },
      {
        id: "sota_no_skills", emoji: "🧘",
        title: { zh: "裸跑神丹", en: "No-Skill SOTA" },
        desc: { zh: "全程零 Grad Clip、零 Checkpoint 硬扛到 Epoch 100！", en: "Cleared Epoch 100 without Grad Clip or Checkpoint." },
        hint: { zh: "唔用任何技能通關 Epoch 100", en: "Reach Epoch 100 with 0 skills used" }
      },
      {
        id: "sota_phoenix", emoji: "🔥",
        title: { zh: "浴火重生", en: "Phoenix Rollback" },
        desc: { zh: "炸過一次爐靠 Checkpoint 讀檔復活，最終反殺收斂！", en: "Recovered from a crash via Checkpoint and still won!" },
        hint: { zh: "觸發過 Save Ckpt 讀檔復活後通關", en: "Trigger Checkpoint rollback and win" }
      },
      {
        id: "sota_gambler", emoji: "🎰",
        title: { zh: "煉丹賭神", en: "Training High-Roller" },
        desc: { zh: "敢博高風險超參賭局仲要完美收斂，算力之神眷顧！", en: "Took a risky hyperparameter gamble and still hit Epoch 100!" },
        hint: { zh: "喺紫色賭博事件揀「博一鋪」並通關", en: "Take a purple gamble choice and win" }
      },
      {
        id: "nan_early", emoji: "💥",
        title: { zh: "開爐即炸", en: "Instant NaN" },
        desc: { zh: "未過 Epoch 15 就炸出 NaN——Learning Rate 寫錯做 100？", en: "Exploded before Epoch 15. Did you set LR=100?" },
        hint: { zh: "喺 Epoch 15 之前衝頂炸出 NaN", en: "Explode into NaN before Epoch 15" }
      },
      {
        id: "overheat_melt", emoji: "🌋",
        title: { zh: "過熱熔爐", en: "Thermal Meltdown" },
        desc: { zh: "喺頂部紅色 Explosion 區硬撐到 OVERHEAT 100% 直接熔毀！", en: "Lingered in the Red Explosion Zone until OVERHEAT hit 100%!" },
        hint: { zh: "留喺頂部紅區撐爆 OVERHEAT 100%（唔好直接撞頂）", en: "Fill the red OVERHEAT gauge to 100% without touching the ceiling" }
      },
      {
        id: "nan_sprint", emoji: "💔",
        title: { zh: "90 分鐘絕殺炸爐", en: "Heartbreak at 80+" },
        desc: { zh: "撐到 Epoch 80+ 最後衝刺先炸 NaN，心碎一地。", en: "Survived to Epoch 80+ only to explode at the finish line." },
        hint: { zh: "撐到 Epoch 80 以上先炸出 NaN", en: "Explode into NaN at Epoch 80 or later" }
      },
      {
        id: "vanish_freeze", emoji: "🥶",
        title: { zh: "冰河時代：梯度消失", en: "Ice Age: Vanishing Grad" },
        desc: { zh: "喺底部藍色區凍得太耐（或跌穿 0%），模型徹底凍僵。", en: "Stayed in the vanishing zone too long — gradients froze solid." },
        hint: { zh: "留喺底部藍色區域過久或跌穿 0%", en: "Stay in the bottom vanishing zone too long or hit 0%" }
      },
      {
        id: "cause_gpu", emoji: "🔌",
        title: { zh: "算力事故", en: "Hardware Meltdown" },
        desc: { zh: "冇及時處理算力危機彈窗，訓練當場爆毀。", en: "Ignored the hardware crisis pop-up and crashed." },
        hint: { zh: "漏拍硬件／算力危機彈窗並炸爐", en: "Miss the hardware/compute crisis pop-up and crash" }
      },
      {
        id: "cause_boss", emoji: "📊",
        title: { zh: "催命連環 Call", en: "Boss Interruption" },
        desc: { zh: "老闆催 Demo 催到你手震，模型原地梯度爆炸。", en: "Boss kept pinging until your run exploded." },
        hint: { zh: "漏拍老闆催促彈窗並炸爐", en: "Miss the boss interruption pop-up and crash" }
      },
      {
        id: "cause_pip", emoji: "🐍",
        title: { zh: "環境依賴地獄", en: "Environment Hell" },
        desc: { zh: "套件／環境突然崩潰，成個訓練當場解體。", en: "Your runtime environment blew up mid-training." },
        hint: { zh: "漏拍環境／依賴故障彈窗並炸爐", en: "Miss the dependency/environment pop-up and crash" }
      },
      {
        id: "cause_rev2", emoji: "🧐",
        title: { zh: "Reviewer #2 斬殺", en: "Rejected by Rev #2" },
        desc: { zh: "Reviewer #2 話唔夠 novel 直接 Reject，爐都炸埋。", en: "Reviewer #2 rejected your run into NaN." },
        hint: { zh: "漏拍「Reviewer #2」彈窗並炸爐", en: "Miss the Reviewer #2 pop-up and crash" }
      },
      {
        id: "cause_data", emoji: "🧪",
        title: { zh: "毒數據炸爐", en: "Poisoned Dataset" },
        desc: { zh: "混入亂碼數據或者寫錯 Scheduler 都冇理，訓練直接走火入魔。", en: "Ignored corrupted data / broken scheduler and diverged!" },
        hint: { zh: "漏拍亂碼數據或 Scheduler 錯誤彈窗並炸爐", en: "Miss the bad data or scheduler bug pop-up and crash" }
      },
      {
        id: "cause_gamble", emoji: "💸",
        title: { zh: "貪心爆倉", en: "Over-Leveraged" },
        desc: { zh: "高熱度下搏大 Batch / FP4 / 倍增 LR，結果當場爆倉！", en: "Gambled at high heat and blew up immediately!" },
        hint: { zh: "高熱度時喺紫色賭博彈窗揀「博一鋪」衝爆 NaN", en: "Take a purple gamble at high heat and explode" }
      },
      {
        id: "clip_addict", emoji: "✂️",
        title: { zh: "裁剪狂魔", en: "Clip Addict" },
        desc: { zh: "單局狂撳 3 次以上 Grad Clip，你係修剪樹枝大師？", en: "Used Grad Clip 3+ times in a single run!" },
        hint: { zh: "單局內使用 Grad Clip 至少 3 次並完局", en: "Use Grad Clip 3+ times in one run" }
      },
      {
        id: "cool_operator", emoji: "❄️",
        title: { zh: "絕對零度控場", en: "Ice-Cold Control" },
        desc: { zh: "連續鎖定綠色收斂帶 5 秒以上並通關，穩過 PID 控制器！", en: "Held a 5s+ uninterrupted green streak and converged!" },
        hint: { zh: "單局內連續鎖定綠區 5 秒以上並通關 Epoch 100", en: "Hold a 5s+ continuous green streak and reach Epoch 100" }
      }
    ]
  };

  let state = { boss: [], fish: [], nan: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (raw && typeof raw === "object") {
      ["boss", "fish", "nan"].forEach(k => {
        if (Array.isArray(raw[k])) state[k] = raw[k];
      });
    }
  } catch (_) {}

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  let toastTimer = null;
  function showToast(entry, lang, isNew) {
    let el = document.getElementById("ending-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "ending-toast";
      el.className = "ending-toast hidden";
      document.body.appendChild(el);
    }
    const tag = isNew
      ? (lang === "zh" ? "✨ 發現新紀錄" : "✨ NEW DISCOVERY")
      : (lang === "zh" ? "🏆 達成" : "🏆 UNLOCKED");
    el.innerHTML = `
      <span class="et-emoji">${entry.emoji}</span>
      <div class="et-body">
        <div class="et-tag">${tag}</div>
        <div class="et-title">${entry.title[lang]}</div>
      </div>
    `;
    el.classList.remove("hidden", "show");
    void el.offsetWidth;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.classList.add("hidden"), 220);
    }, 3000);
  }

  const openDrawers = { boss: false, fish: false, nan: false };

  const MemeEndings = {
    catalog: CATALOG,

    getEntry(game, id) {
      return (CATALOG[game] || []).find(e => e.id === id) || null;
    },

    isUnlocked(game, id) {
      return (state[game] || []).includes(id);
    },

    unlock(game, id, lang, opts) {
      const entry = this.getEntry(game, id);
      if (!entry) return null;
      const list = state[game] || (state[game] = []);
      const isNew = !list.includes(id);
      if (isNew) {
        list.push(id);
        save();
      }
      if (!opts || opts.toast !== false) {
        showToast(entry, lang || "zh", isNew);
      }
      this.renderCodex(game, lang || "zh");
      return { entry, isNew };
    },

    counts(game) {
      const total = (CATALOG[game] || []).length;
      const got = (state[game] || []).length;
      return { got, total };
    },

    // NEVER displays total ending count anywhere in UI!
    // Shows unlocked discoveries + up to 2 mysterious clue cards for remaining secrets.
    renderCodex(game, lang) {
      const mount = document.getElementById(`${game}-codex`);
      if (!mount) return;
      const list = CATALOG[game] || [];
      const unlockedIds = state[game] || [];
      const isOpen = Boolean(openDrawers[game]);

      const headLabel = unlockedIds.length > 0
        ? (lang === "zh" ? `🏆 已發掘紀錄（${unlockedIds.length}）` : `🏆 Discovered (${unlockedIds.length})`)
        : (lang === "zh" ? "🏆 探索紀錄" : "🏆 Discoveries");
      const toggleTxt = isOpen
        ? (lang === "zh" ? "收起 ▴" : "Hide ▴")
        : (lang === "zh" ? "查看 ▾" : "Open ▾");

      const unlockedEntries = list.filter(e => unlockedIds.includes(e.id));
      const lockedEntries = list.filter(e => !unlockedIds.includes(e.id));

      const unlockedHtml = unlockedEntries.map(e => `
        <div class="codex-item unlocked">
          <div class="codex-top">
            <span class="codex-num">✦</span>
            <span class="codex-emoji">${e.emoji}</span>
          </div>
          <div class="codex-name">${e.title[lang]}</div>
          <div class="codex-desc">${e.desc[lang]}</div>
        </div>
      `).join("");

      // Show only 2 cryptic breadcrumbs at a time so total count stays a mystery!
      const cluesHtml = lockedEntries.slice(0, 2).map(e => `
        <div class="codex-item">
          <div class="codex-top">
            <span class="codex-num">???</span>
            <span class="codex-emoji">🔒</span>
          </div>
          <div class="codex-name">${lang === "zh" ? "未發掘線索" : "Mystery Clue"}</div>
          <div class="codex-desc">${e.hint[lang]}</div>
        </div>
      `).join("");

      const allDoneHtml = lockedEntries.length === 0
        ? `<div class="codex-item unlocked" style="grid-column:1/-1;text-align:center;"><div class="codex-name">${lang === "zh" ? "✦ 似乎已經睇穿晒呢度嘅全部秘密…" : "✦ You seem to have uncovered every secret here..."}</div></div>`
        : "";

      mount.innerHTML = `
        <div class="codex-wrap">
          <button type="button" class="codex-toggle" data-codex-toggle="${game}">
            <span>${headLabel}</span>
            <span class="codex-arrow">${toggleTxt}</span>
          </button>
          <div class="codex-grid${isOpen ? "" : " hidden"}">${unlockedHtml}${cluesHtml}${allDoneHtml}</div>
        </div>
      `;

      mount.querySelector(`[data-codex-toggle="${game}"]`).addEventListener("click", () => {
        openDrawers[game] = !openDrawers[game];
        this.renderCodex(game, lang);
      });
    }
  };

  global.MemeEndings = MemeEndings;
})(window);
