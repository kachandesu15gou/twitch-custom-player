const PARENT_DOMAIN = window.location.hostname || "kachandesu15gou.github.io";
const STORAGE_KEY = "tcp_danmaku_settings_v1";

const form = document.getElementById("channel-form");
const input = document.getElementById("channel-input");
const statusMsg = document.getElementById("status-msg");

const playerWrap = document.querySelector(".player-wrap");
const playerBox = document.getElementById("twitch-player");
const playerPlaceholder = document.getElementById("player-placeholder");

const chatFrame = document.getElementById("twitch-chat");
const chatPlaceholder = document.getElementById("chat-placeholder");

const enterLandscapeBtn = document.getElementById("enter-landscape-btn");
const exitLandscapeBtn = document.getElementById("exit-landscape-btn");
const landscapeOverlay = document.getElementById("landscape-overlay");
const landscapeSlot = document.getElementById("landscape-player-slot");
const danmakuLayer = document.getElementById("danmaku-layer");
const landscapeDanmakuToggle = document.getElementById("landscape-danmaku-toggle");

const openSettingsBtn = document.getElementById("open-settings-btn");
const landscapeSettingsBtn = document.getElementById("landscape-settings-btn");
const closeSettingsBtn = document.getElementById("close-settings-btn");
const saveSettingsBtn = document.getElementById("save-settings-btn");
const testDanmakuBtn = document.getElementById("test-danmaku-btn");
const settingsModal = document.getElementById("settings-modal");

const optEnabled = document.getElementById("opt-enabled");
const optSpeed = document.getElementById("opt-speed");
const optSize = document.getElementById("opt-size");
const optOpacity = document.getElementById("opt-opacity");
const optLines = document.getElementById("opt-lines");
const optNg = document.getElementById("opt-ng");

const valSpeed = document.getElementById("val-speed");
const valSize = document.getElementById("val-size");
const valOpacity = document.getElementById("val-opacity");
const valLines = document.getElementById("val-lines");

let twitchPlayer = null;
let currentChannel = "";
let isLandscape = false;
let ircSocket = null;
let laneIndex = 0;

const defaultSettings = {
  enabled: true,
  speed: 7,
  size: 22,
  opacity: 90,
  lines: 10,
  ngWords: ""
};

let settings = loadSettings();

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultSettings };
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return { ...defaultSettings };
  }
}

function saveSettings() {
  settings = {
    enabled: optEnabled.checked,
    speed: Number(optSpeed.value),
    size: Number(optSize.value),
    opacity: Number(optOpacity.value),
    lines: Number(optLines.value),
    ngWords: optNg.value.trim()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  syncSettingsUI();
  if (!settings.enabled) {
    danmakuLayer.innerHTML = "";
  }
}

function syncSettingsUI() {
  optEnabled.checked = settings.enabled;
  optSpeed.value = settings.speed;
  optSize.value = settings.size;
  optOpacity.value = settings.opacity;
  optLines.value = settings.lines;
  optNg.value = settings.ngWords;

  valSpeed.textContent = settings.speed;
  valSize.textContent = settings.size;
  valOpacity.textContent = settings.opacity;
  valLines.textContent = settings.lines;

  landscapeDanmakuToggle.textContent = settings.enabled ? "弾幕: ON" : "弾幕: OFF";
}

function normalizeChannel(raw) {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?twitch\.tv\//, "")
    .replace(/[/?#].*$/, "");
}

function setStatus(text) {
  statusMsg.textContent = text;
}

function loadChannel(rawChannel) {
  const channel = normalizeChannel(rawChannel);
  if (!channel) {
    setStatus("チャンネル名を入力してください。");
    return;
  }

  currentChannel = channel;
  input.value = channel;

  playerPlaceholder.classList.add("is-hidden");
  chatPlaceholder.classList.add("is-hidden");

  chatFrame.src = `https://www.twitch.tv/embed/${encodeURIComponent(channel)}/chat?parent=${encodeURIComponent(PARENT_DOMAIN)}&darkpopout`;
  setStatus(`「${channel}」を読み込み中...`);

  if (typeof Twitch === "undefined" || !Twitch.Player) {
    setStatus("Twitchプレイヤーの読み込みに失敗しました。再読み込みしてください。");
    return;
  }

  if (twitchPlayer && typeof twitchPlayer.setChannel === "function") {
    twitchPlayer.setChannel(channel);
    twitchPlayer.play();
    setStatus(`「${channel}」へ切り替えました。`);
  } else {
    playerBox.innerHTML = "";
    twitchPlayer = new Twitch.Player("twitch-player", {
      width: "100%",
      height: "100%",
      channel,
      parent: [PARENT_DOMAIN],
      autoplay: true,
      muted: true
    });

    twitchPlayer.addEventListener(Twitch.Player.READY, () => {
      setStatus(`「${channel}」再生準備OK（タップで音声ON）。`);
    });

    twitchPlayer.addEventListener(Twitch.Player.OFFLINE, () => {
      setStatus(`「${channel}」は現在オフラインです。`);
    });
  }

  if (isLandscape) {
    connectIRC(channel);
  }
}

/* 弾幕表示 */
function isBlockedByNG(text) {
  if (!settings.ngWords) return false;
  const words = settings.ngWords
    .split(",")
    .map((w) => w.trim().toLowerCase())
    .filter(Boolean);
  const lower = text.toLowerCase();
  return words.some((w) => lower.includes(w));
}

function spawnDanmaku(text) {
  if (!isLandscape || !settings.enabled) return;
  if (!text || isBlockedByNG(text)) return;

  const el = document.createElement("div");
  el.className = "danmaku-item";
  el.textContent = text;
  el.style.fontSize = `${settings.size}px`;
  el.style.opacity = `${settings.opacity / 100}`;
  el.style.animationDuration = `${settings.speed}s`;

  const layerWidth = danmakuLayer.clientWidth || 700;
  const layerHeight = danmakuLayer.clientHeight || 360;
  const laneCount = Math.max(1, settings.lines);
  const laneHeight = Math.max(settings.size + 6, Math.floor((layerHeight - 20) / laneCount));
  const lane = laneIndex % laneCount;
  laneIndex += 1;

  el.style.top = `${8 + lane * laneHeight}px`;
  danmakuLayer.appendChild(el);

  const itemWidth = el.offsetWidth || 240;
  el.style.setProperty("--move-distance", `-${layerWidth + itemWidth + 40}px`);

  el.addEventListener("animationend", () => {
    el.remove();
  });
}

/* Twitch 匿名IRC (justinfan) 接続 */
function disconnectIRC() {
  if (ircSocket) {
    try {
      ircSocket.close();
    } catch {}
    ircSocket = null;
  }
}

function connectIRC(channel) {
  disconnectIRC();
  if (!channel) return;

  const nick = `justinfan${Math.floor(10000 + Math.random() * 89999)}`;
  const ws = new WebSocket("wss://irc-ws.chat.twitch.tv:443");
  ircSocket = ws;

  ws.addEventListener("open", () => {
    ws.send("CAP REQ :twitch.tv/tags twitch.tv/commands");
    ws.send("PASS SCHMOOPIIE");
    ws.send(`NICK ${nick}`);
    ws.send(`JOIN #${channel}`);
    setStatus(`「${channel}」横画面＋弾幕接続中`);
  });

  ws.addEventListener("message", (event) => {
    const lines = String(event.data).split("\r\n");
    for (const line of lines) {
      if (!line) continue;
      if (line.startsWith("PING ")) {
        ws.send(line.replace("PING", "PONG"));
        continue;
      }
      if (line.includes(" PRIVMSG #")) {
        const idx = line.indexOf(" PRIVMSG #");
        const after = line.slice(idx);
        const msgStart = after.indexOf(" :");
        if (msgStart !== -1) {
          const msg = after.slice(msgStart + 2).trim();
          spawnDanmaku(msg);
        }
      }
    }
  });

  ws.addEventListener("close", () => {
    if (ircSocket === ws) {
      ircSocket = null;
    }
  });
}

/* 縦横切り替え */
function enterLandscape() {
  if (!currentChannel) return;
  isLandscape = true;
  landscapeSlot.insertBefore(playerBox, danmakuLayer);
  landscapeOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  connectIRC(currentChannel);
}

function exitLandscape() {
  isLandscape = false;
  playerWrap.appendChild(playerBox);
  landscapeOverlay.hidden = true;
  document.body.style.overflow = "";
  danmakuLayer.innerHTML = "";
  disconnectIRC();
}

/* イベント登録 */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  loadChannel(input.value);
});

enterLandscapeBtn.addEventListener("click", enterLandscape);
exitLandscapeBtn.addEventListener("click", exitLandscape);

landscapeDanmakuToggle.addEventListener("click", () => {
  settings.enabled = !settings.enabled;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  syncSettingsUI();
  if (!settings.enabled) danmakuLayer.innerHTML = "";
});

openSettingsBtn.addEventListener("click", () => {
  syncSettingsUI();
  settingsModal.hidden = false;
});

landscapeSettingsBtn.addEventListener("click", () => {
  syncSettingsUI();
  settingsModal.hidden = false;
});

closeSettingsBtn.addEventListener("click", () => {
  settingsModal.hidden = true;
});

saveSettingsBtn.addEventListener("click", () => {
  saveSettings();
  settingsModal.hidden = true;
});

testDanmakuBtn.addEventListener("click", () => {
  saveSettings();
  if (!isLandscape) {
    alert("横画面モードにすると弾幕が流れます！");
    return;
  }
  spawnDanmaku("テスト弾幕だよ！いい感じ！");
});

[optSpeed, optSize, optOpacity, optLines].forEach((el) => {
  el.addEventListener("input", () => {
    valSpeed.textContent = optSpeed.value;
    valSize.textContent = optSize.value;
    valOpacity.textContent = optOpacity.value;
    valLines.textContent = optLines.value;
  });
});

syncSettingsUI();
