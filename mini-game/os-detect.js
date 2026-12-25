(function (global) {
  "use strict";

  const PROFILES = {
    mac: {
      id: "mac",
      badge: " macOS",
      chrome: "mac",
      appExt: ".app",
      blockerTitle: { zh: "⚠️ macOS Sequoia 強制更新 (99%)", en: "⚠️ macOS Sequoia Mandatory Update (99%)" },
      blockerSub: { zh: "拒絕掣匿咗喺彩虹轉圈後面！連拍 3 下打爛佢！", en: "Reject Boss is hiding behind the spinning beachball! Smack 3×!" },
      osCloseTag: "⌘ + Q",
      osMinTag: "⌘ + M",
      osFullTag: "FULLSCREEN",
      closeDesc: { zh: "撳咗左上角粒紅點 ⌘+Q——唔睇就當批准咗！", en: "Clicked the red macOS dot (⌘+Q). Problem closed!" },
      minDesc: { zh: "將成張審批窗縮咗入 Dock 神奇效果，明日再算。", en: "Genie-minimized the whole problem into the Dock." },
      fullDesc: { zh: "撳咗綠色全螢幕掣，視窗開咗新桌面將你困死入面。", en: "Hit green fullscreen — trapped in a new macOS Space!" },
      tribulations: [
        { zh: "⚡ MacBook 98°C 風扇起飛天劫！狂敲降溫！", en: "⚡ MacBook 98°C Fan Jet Engine! Tap fast!" },
        { zh: "⚡ Apple Silicon Unified Memory 爆晒天劫！", en: "⚡ Unified Memory Full Tribulation! Tap fast!" },
        { zh: "⚡ MagSafe 畀人踢甩得返 2% 電天劫！", en: "⚡ MagSafe Unplugged (2% Battery)! Tap fast!" }
      ],
      nanHazards: [
        { tag: "gpu", zh: "🔥 MacBook 過熱降頻 99°C", en: "🔥 MacBook Thermal Throttling 99°C", b1: { zh: "開盡風扇", en: "Max Fans" }, cause: { zh: "MacBook 過熱降頻", en: "Thermal throttle" } },
        { tag: "boss", zh: "📢 老闆喺 Slack 瘋狂 @here", en: "📢 Boss spamming @here on Slack", b1: { zh: "開勿擾", en: "DND Mode" }, cause: { zh: "老闆催 Demo", en: "Boss ping" } },
        { tag: "pip", zh: "💀 Homebrew 升級炸咗 Python", en: "💀 brew upgrade nuked Python", b1: { zh: "brew pin", en: "brew pin" }, cause: { zh: "Homebrew 依賴炸裂", en: "brew conflict" } },
        { tag: "rev2", zh: "🧐 Reviewer #2 嫌唔夠 novel", en: "🧐 Reviewer #2: Not novel", b1: { zh: "加 Ablation", en: "Add Table" }, cause: { zh: "Reviewer #2 暴擊", en: "Reviewer #2" } }
      ]
    },

    win: {
      id: "win",
      badge: "⊞ Windows",
      chrome: "win",
      appExt: ".exe",
      blockerTitle: { zh: "🟦 Windows Update 重新啟動中 (99%)", en: "🟦 Windows Update Restarting (99%)" },
      blockerSub: { zh: "請勿關閉電腦！連拍 3 下強制中斷更新！", en: "Do not turn off your PC! Smack 3× to abort!" },
      osCloseTag: "ALT + F4",
      osMinTag: "TASKBAR",
      osFullTag: "MAXIMIZE",
      closeDesc: { zh: "一野 Alt+F4 殺咗個 .exe——無開過就當無事！", en: "Alt+F4'd the .exe out of existence!" },
      minDesc: { zh: "撳咗右上角「─」收埋落工作列扮睇唔到。", en: "Minimized straight into the Windows taskbar." },
      fullDesc: { zh: "撳咗「□」全螢幕最大化，結果成個 Mon 彈出藍畫面！", en: "Maximized the window straight into a BSOD!" },
      tribulations: [
        { zh: "⚡ Windows 突發藍畫面 BSOD 天劫！狂敲搶救！", en: "⚡ Sudden Windows BSOD Tribulation! Tap fast!" },
        { zh: "⚡ Windows Defender 誤刪你份 Model 天劫！", en: "⚡ Defender Quarantined Your Weights! Tap fast!" },
        { zh: "⚡ 強制重啟安裝更新 5 秒倒數天劫！", en: "⚡ Forced Windows Restart in 5s! Tap fast!" }
      ],
      nanHazards: [
        { tag: "gpu", zh: "🛡️ Defender 誤當你份 Weight 係毒", en: "🛡️ Defender flagged weights as virus", b1: { zh: "加入白名單", en: "Allowlist" }, cause: { zh: "Defender 刪咗權重", en: "Defender nuke" } },
        { tag: "boss", zh: "📢 老闆喺 Teams 彈語音通話", en: "📢 Boss calling on MS Teams", b1: { zh: "拒接畫餅", en: "Decline" }, cause: { zh: "Teams 催命 Call", en: "Teams call" } },
        { tag: "pip", zh: "💀 CUDA Toolkit PATH 衝突", en: "💀 CUDA PATH DLL missing", b1: { zh: "重裝 DLL", en: "Fix PATH" }, cause: { zh: "DLL 依賴炸裂", en: "DLL hell" } },
        { tag: "rev2", zh: "🧐 Reviewer #2 嫌唔夠 novel", en: "🧐 Reviewer #2: Not novel", b1: { zh: "加 Ablation", en: "Add Table" }, cause: { zh: "Reviewer #2 暴擊", en: "Reviewer #2" } }
      ]
    },

    linux: {
      id: "linux",
      badge: "🐧 Linux",
      chrome: "linux",
      appExt: ".sh",
      blockerTitle: { zh: "🐧 Kernel Panic: NVIDIA Driver 炸裂", en: "🐧 Kernel Panic: NVIDIA Driver Broken" },
      blockerSub: { zh: "pacman -Syu 搞死咗 X11！連拍 3 下切去 TTY！", en: "Kernel update broke nvidia-dkms! Smack 3× for TTY!" },
      osCloseTag: "kill -9 $$",
      osMinTag: "Ctrl+Z bg",
      osFullTag: "i3 FULL",
      closeDesc: { zh: "直接 kill -9 自己個 Shell，最純粹嘅 Linux 解決方案。", en: "Sent SIGKILL to your own shell. Pure Linux energy." },
      minDesc: { zh: "Ctrl+Z 丟入 background，永遠唔會 fg 返出嚟。", en: "Sent to background with Ctrl+Z, never to be fg'd." },
      fullDesc: { zh: "Tiling WM 全螢幕鎖死，唔記得邊個快捷鍵退出。", en: "Locked in fullscreen tiling WM — forgot the exit bind!" },
      tribulations: [
        { zh: "⚡ NVIDIA-SMI 搵唔到 Driver 天劫！狂敲重載！", en: "⚡ nvidia-smi Driver Mismatch! Tap fast!" },
        { zh: "⚡ 差啲行錯 rm -rf ./checkpoints 天劫！", en: "⚡ Accidental rm -rf ./checkpoints! Tap fast!" },
        { zh: "⚡ CUDA OOM Killer 殺緊你個 Process 天劫！", en: "⚡ Linux OOM Killer Active! Tap fast!" }
      ],
      nanHazards: [
        { tag: "gpu", zh: "🔥 同事 SSH 入嚟偷跑你張 GPU", en: "🔥 Coworker SSH'd into your GPU", b1: { zh: "pkill -u", en: "pkill -u" }, cause: { zh: "GPU 被 SSH 搶咗", en: "SSH GPU heist" } },
        { tag: "boss", zh: "📢 老闆問點解仲未 Push 上 Prod", en: "📢 Boss asking why prod isn't live", b1: { zh: "畫個靚餅", en: "Send ETA" }, cause: { zh: "老闆催上線", en: "Boss ping" } },
        { tag: "pip", zh: "💀 glibc / PyTorch ABI 唔兼容", en: "💀 glibc / PyTorch ABI mismatch", b1: { zh: "uv sync", en: "uv sync" }, cause: { zh: "ABI 依賴炸裂", en: "ABI hell" } },
        { tag: "rev2", zh: "🧐 Reviewer #2 嫌唔夠 novel", en: "🧐 Reviewer #2: Not novel", b1: { zh: "加 Ablation", en: "Add Table" }, cause: { zh: "Reviewer #2 暴擊", en: "Reviewer #2" } }
      ]
    },

    ios: {
      id: "ios",
      badge: "📱 iOS",
      chrome: "mobile",
      appExt: " · iOS",
      blockerTitle: { zh: "📱 iPhone 儲存空間已滿 (128GB 爆晒)", en: "📱 iPhone Storage Full (0 KB Left)" },
      blockerSub: { zh: "拒絕掣匿咗喺 iCloud 提示後面！連拍 3 下彈走！", en: "Reject Boss is hiding behind iCloud nag! Smack 3×!" },
      osCloseTag: "清後台",
      osMinTag: "返主畫面",
      osFullTag: "鎖直向",
      closeDesc: { zh: "一野上滑清走後台 App——當無事發生過！", en: "Swiped the app out of the iOS App Switcher!" },
      minDesc: { zh: "直接返回主畫面撳開 IG，審批留返下世。", en: "Swiped Home to scroll reels instead." },
      fullDesc: { zh: "強制全螢幕鎖死，連動態島都變咗拒絕掣嘅形狀。", en: "Fullscreen takeover — even Dynamic Island joined in!" },
      tribulations: [
        { zh: "⚡ iPhone 電量剩 1% 警告天劫！狂敲撐住！", en: "⚡ iPhone 1% Low Battery Storm! Tap fast!" },
        { zh: "⚡ iCloud 5GB 爆倉狂彈窗天劫！", en: "⚡ iCloud 5GB Storage Nag Storm! Tap fast!" },
        { zh: "⚡ 手機發燙螢幕變暗降頻天劫！", en: "⚡ iPhone Overheat Dimming! Tap fast!" }
      ],
      nanHazards: [
        { tag: "gpu", zh: "🌡️ iPhone 過熱螢幕自動變暗", en: "🌡️ iPhone Thermal Dimming", b1: { zh: "拎去吹冷氣", en: "Cool Down" }, cause: { zh: "手機過熱降頻", en: "Thermal dim" } },
        { tag: "boss", zh: "📢 老闆 WhatsApp 連發 12 條語音", en: "📢 Boss sent 12 WhatsApp voice notes", b1: { zh: "已讀不回", en: "Mute Chat" }, cause: { zh: "語音轟炸", en: "Voice spam" } },
        { tag: "pip", zh: "💀 5G 斷線跳去 3G 載入失敗", en: "💀 MTR Tunnel 5G Drop", b1: { zh: "切飛航重連", en: "Reconnect" }, cause: { zh: "斷網依賴炸裂", en: "Tunnel drop" } },
        { tag: "rev2", zh: "🧐 Reviewer #2 嫌唔夠 novel", en: "🧐 Reviewer #2: Not novel", b1: { zh: "加 Ablation", en: "Add Table" }, cause: { zh: "Reviewer #2 暴擊", en: "Reviewer #2" } }
      ]
    },

    android: {
      id: "android",
      badge: "🤖 Android",
      chrome: "mobile",
      appExt: ".apk",
      blockerTitle: { zh: "🤖 系統 UI 無回應 — 關閉應用程式？", en: "🤖 System UI isn't responding" },
      blockerSub: { zh: "拒絕掣卡死咗個畫面！連拍 3 下強制喚醒！", en: "Reject Boss froze System UI! Smack 3× to unfreeze!" },
      osCloseTag: "強制停止",
      osMinTag: "分屏逃避",
      osFullTag: "畫中畫",
      closeDesc: { zh: "直入設定撳「強制停止 APK」，徹底清乾淨！", en: "Force-stopped the APK in Android Settings!" },
      minDesc: { zh: "開咗分屏縮去角落，上面繼續睇 YouTube。", en: "Shoved it into split-screen and opened YouTube." },
      fullDesc: { zh: "開咗畫中畫懸浮窗，點走都彈返出嚟！", en: "Picture-in-Picture loop — it follows you everywhere!" },
      tribulations: [
        { zh: "⚡ Android 後台殺進程天劫！狂敲鎖定後台！", en: "⚡ Android Background Process Killer! Tap fast!" },
        { zh: "⚡ 驍龍火龍降頻發燙天劫！狂敲散熱！", en: "⚡ Snapdragon Thermal Throttling! Tap fast!" },
        { zh: "⚡ 搖一搖跳轉廣告天劫！狂敲關廣告！", en: "⚡ Shake-to-Ad Hijack Storm! Tap fast!" }
      ],
      nanHazards: [
        { tag: "gpu", zh: "🔥 系統後台殺進程偷殺你個模型", en: "🔥 Android killed your training process", b1: { zh: "鎖定後台", en: "Lock App" }, cause: { zh: "後台被殺進程", en: "Process killed" } },
        { tag: "boss", zh: "📢 老闆狂打電話催 Demo", en: "📢 Boss spam-calling for Demo", b1: { zh: "掛線畫餅", en: "Reject Call" }, cause: { zh: "老闆連環 Call", en: "Boss call" } },
        { tag: "pip", zh: "💀 Termux 套件依賴炸裂", en: "💀 Termux pkg dependency hell", b1: { zh: "pkg fix", en: "pkg fix" }, cause: { zh: "套件依賴炸裂", en: "pkg hell" } },
        { tag: "rev2", zh: "🧐 Reviewer #2 嫌唔夠 novel", en: "🧐 Reviewer #2: Not novel", b1: { zh: "加 Ablation", en: "Add Table" }, cause: { zh: "Reviewer #2 暴擊", en: "Reviewer #2" } }
      ]
    }
  };

  const ORDER = ["mac", "win", "linux", "ios", "android"];

  function detectOS() {
    try {
      const ua = (navigator.userAgent || "").toLowerCase();
      const plat = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "").toLowerCase();
      if (/iphone|ipad|ipod/.test(ua) || (plat === "macintel" && (navigator.maxTouchPoints || 0) > 1)) return "ios";
      if (/android/.test(ua)) return "android";
      if (/win/.test(plat) || /windows/.test(ua)) return "win";
      if (/mac/.test(plat) || /mac os/.test(ua)) return "mac";
      if (/linux|x11/.test(plat) || /linux/.test(ua)) return "linux";
    } catch (_) {}
    return "mac";
  }

  let currentId = detectOS();
  const listeners = [];

  const MemeOS = {
    ORDER,
    PROFILES,
    detectedId: currentId,
    getId: () => currentId,
    get: () => PROFILES[currentId] || PROFILES.mac,
    set(id) {
      if (!PROFILES[id]) return;
      currentId = id;
      listeners.forEach(fn => fn(PROFILES[currentId]));
    },
    cycle() {
      const next = ORDER[(ORDER.indexOf(currentId) + 1) % ORDER.length];
      this.set(next);
      return PROFILES[currentId];
    },
    onChange(fn) {
      listeners.push(fn);
    }
  };

  global.MemeOS = MemeOS;
})(window);
