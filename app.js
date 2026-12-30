const PARENT_DOMAIN = window.location.hostname || "kachandesu15gou.github.io";
const STORAGE_KEY = "tcp_danmaku_settings_v2";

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
const landscapeStage = document.getElementById("landscape-stage");
const landscapeSlot = document.getElementById("landscape-player-slot");
const danmakuLayer = document.getElementById("danmaku-layer");
const iframeGuard = document.getElementById("iframe-guard");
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
const optMaxChars = document.getElementById("opt-max-chars");
const optThirdParty = document.getElementById("opt-third-party");
const optNg = document.getElementById("opt-ng");

const valSpeed = document.getElementById("val-speed");
const valSize = document.getElementById("val-size");
const valOpacity = document.getElementById("val-opacity");
const valLines = document.getElementById("val-lines");
const valMaxChars = document.getElementById("val-max-chars");

let twitchPlayer = null;
let currentChannel = "";
let currentRoomId = "";
let isLandscape = false;
let ircSocket = null;
let laneIndex = 0;

/* 外部スタンプ辞書（name -> url） */
let thirdPartyEmotes = new Map();
let thirdPartyLoadedRoomId = "";

const defaultSettings = {
  enabled: true,
  speed: 7,
  size: 24,
  opacity: 60,
  lines: 10,
  maxChars: 0,
  thirdPartyEmotes: true,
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
    maxChars: Number(optMaxChars.value),
    thirdPartyEmotes: optThirdParty.checked,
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
  optMaxChars.value = settings.maxChars;
  optThirdParty.checked = settings.thirdPartyEmotes;
  optNg.value = settings.ngWords;

  valSpeed.textContent = settings.speed;
  valSize.textContent = settings.size;
  valOpacity.textContent = settings.opacity;
  valLines.textContent = settings.lines;
  valMaxChars.textContent = settings.maxChars;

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

  if (channel !== currentChannel) {
    currentRoomId = "";
    thirdPartyLoadedRoomId = "";
    thirdPartyEmotes = new Map();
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

  if (isLandscape && settings.enabled) {
    connectIRC(channel);
  }
}

/* 7TV / BTTV / FFZ 外部スタンプ読み込み */
async function loadThirdPartyEmotes(roomId) {
  if (!roomId || thirdPartyLoadedRoomId === roomId) return;
  thirdPartyLoadedRoomId = roomId;

  const map = new Map();
  const fetchSafe = async (url) => {
    try {
      const res = await fetch(url, { cache: "force-cache" });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  };

  const [stvGlobal, stvUser] = await Promise.all([
    fetchSafe("https://7tv.io/v3/emote-sets/global"),
    fetchSafe(`https://7tv.io/v3/users/twitch/${encodeURIComponent(roomId)}`)
  ]);

  const add7tvSet = (emotesArr) => {
    if (!Array.isArray(emotesArr)) return;
    for (const em of emotesArr) {
      const name = em?.name;
      const host = em?.data?.host;
      if (!name || !host?.url) continue;
      const files = Array.isArray(host.files) ? host.files : [];
      const picked =
        files.find((f) => f.name === "2x.webp") ||
        files.find((f) => f.name === "2x.gif") ||
        files.find((f) => f.name === "2x.avif") ||
        files.find((f) => f.name === "1x.webp") ||
        files[0];
      if (picked?.name) {
        map.set(name, `https:${host.url}/${picked.name}`);
      }
    }
  };
  add7tvSet(stvGlobal?.emotes);
  add7tvSet(stvUser?.emote_set?.emotes);

  const [bttvGlobal, bttvUser] = await Promise.all([
    fetchSafe("https://api.betterttv.net/3/cached/emotes/global"),
    fetchSafe(`https://api.betterttv.net/3/cached/users/twitch/${encodeURIComponent(roomId)}`)
  ]);

  const addBttvList = (list) => {
    if (!Array.isArray(list)) return;
    for (const em of list) {
      if (em?.code && em?.id) {
        map.set(em.code, `https://cdn.betterttv.net/emote/${encodeURIComponent(em.id)}/2x`);
      }
    }
  };
  addBttvList(bttvGlobal);
  addBttvList(bttvUser?.channelEmotes);
  addBttvList(bttvUser?.sharedEmotes);

  const ffzRoom = await fetchSafe(`https://api.frankerfacez.com/v1/room/id/${encodeURIComponent(roomId)}`);
  const sets = ffzRoom?.sets;
  if (sets && typeof sets === "object") {
    for (const setObj of Object.values(sets)) {
      const emoticons = setObj?.emoticons;
      if (!Array.isArray(emoticons)) continue;
      for (const em of emoticons) {
        const urls = em?.urls;
        const url = urls?.["2"] || urls?.["1"] || urls?.["4"];
        if (em?.name && url) {
          map.set(em.name, url.startsWith("http") ? url : `https:${url}`);
        }
      }
    }
  }

  thirdPartyEmotes = map;
}

/* IRCタグ抽出 */
function parseTagValue(tagsStr, key) {
  if (!tagsStr) return "";
  const re = new RegExp(`(?:^|;)${key}=([^;]*)`);
  const m = tagsStr.match(re);
  return m ? m[1] : "";
}

/* Twitch IRCの emotes タグ解析 */
function parseEmotesTag(tagsStr) {
  const raw = parseTagValue(tagsStr, "emotes");
  if (!raw) return [];

  const list = [];
  const parts = raw.split("/");
  for (const part of parts) {
    const [emoteId, rangesStr] = part.split(":");
    if (!emoteId || !rangesStr) continue;
    const ranges = rangesStr.split(",");
    for (const r of ranges) {
      const [startStr, endStr] = r.split("-");
      const start = Number(startStr);
      const end = Number(endStr);
      if (!Number.isNaN(start) && !Number.isNaN(end) && end >= start) {
        list.push({ id: emoteId, start, end });
      }
    }
  }
  list.sort((a, b) => a.start - b.start);
  return list;
}

/* 弾幕DOM構築（Twitch公式スタンプ + 7TV/BTTV/FFZ + テキスト） */
function buildDanmakuContent(text, emotes) {
  const frag = document.createDocumentFragment();
  const emoteHeight = Math.round(settings.size * 1.15);

  const appendTextWithThirdParty = (chunk) => {
    if (!chunk) return;
    if (!settings.thirdPartyEmotes || thirdPartyEmotes.size === 0) {
      frag.appendChild(document.createTextNode(chunk));
      return;
    }
    const tokens = chunk.split(/(\s+)/);
    for (const tok of tokens) {
      if (!tok) continue;
      const url = thirdPartyEmotes.get(tok);
      if (url) {
        const img = document.createElement("img");
        img.className = "danmaku-emote";
        img.src = url;
        img.alt = tok;
        img.decoding = "async";
        img.style.height = `${emoteHeight}px`;
        frag.appendChild(img);
      } else {
        frag.appendChild(document.createTextNode(tok));
      }
    }
  };

  if (!emotes || emotes.length === 0) {
    appendTextWithThirdParty(text);
    return frag;
  }

  let cursor = 0;
  for (const em of emotes) {
    if (em.start < cursor) continue;
    if (em.start > cursor) {
      appendTextWithThirdParty(text.slice(cursor, em.start));
    }
    const img = document.createElement("img");
    img.className = "danmaku-emote";
    img.src = `https://static-cdn.jtvnw.net/emoticons/v2/${encodeURIComponent(em.id)}/default/dark/2.0`;
    img.alt = text.slice(em.start, em.end + 1);
    img.decoding = "async";
    img.style.height = `${emoteHeight}px`;
    frag.appendChild(img);
    cursor = em.end + 1;
  }

  if (cursor < text.length) {
    appendTextWithThirdParty(text.slice(cursor));
  }
  return frag;
}

/* 文字数制限・NGワード判定 */
function isOverMaxChars(text) {
  const limit = Number(settings.maxChars) || 0;
  if (limit <= 0) return false;
  return Array.from(text).length > limit;
}

function isBlockedByNG(text) {
  if (!settings.ngWords) return false;
  const words = settings.ngWords
    .split(",")
    .map((w) => w.trim().toLowerCase())
    .filter(Boolean);
  const lower = text.toLowerCase();
  return words.some((w) => lower.includes(w));
}

function spawnDanmaku(text, emotes = [], { bypassLimit = false } = {}) {
  if (!isLandscape || !settings.enabled) return;
  if (!text) return;
  if (!bypassLimit && isOverMaxChars(text)) return;
  if (!bypassLimit && isBlockedByNG(text)) return;

  const el = document.createElement("div");
  el.className = "danmaku-item";
  el.appendChild(buildDanmakuContent(text, emotes));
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

function connectIRC(channel, { showStatus = true } = {}) {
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
    if (showStatus) setStatus(`「${channel}」横画面＋弾幕接続中`);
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
        let tagsStr = "";
        let rest = line;
        if (rest.startsWith("@")) {
          const spaceIdx = rest.indexOf(" ");
          if (spaceIdx !== -1) {
            tagsStr = rest.slice(1, spaceIdx);
            rest = rest.slice(spaceIdx + 1);
          }
        }
        const roomId = parseTagValue(tagsStr, "room-id");
        if (roomId && roomId !== currentRoomId) {
          currentRoomId = roomId;
          loadThirdPartyEmotes(roomId);
        }

        const idx = rest.indexOf(" PRIVMSG #");
        if (idx === -1) continue;
        const after = rest.slice(idx);
        const msgStart = after.indexOf(" :");
        if (msgStart !== -1) {
          const msg = after.slice(msgStart + 2).trim();
          const emotes = parseEmotesTag(tagsStr);
          spawnDanmaku(msg, emotes);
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

/* モーダル開閉 */
function openSettingsModal() {
  syncSettingsUI();
  const osIsLandscape = window.matchMedia("(orientation: landscape)").matches;
  settingsModal.classList.toggle("is-landscape", isLandscape && !osIsLandscape);
  settingsModal.hidden = false;
}

function closeSettingsModal() {
  settingsModal.hidden = true;
}

/* 画面向きの同期（回転アニメを抑止しつつOS横向き時はCSS疑似回転を解除） */
let orientTimer = null;
function syncOrientationMode() {
  if (!isLandscape) {
    landscapeOverlay.classList.remove("is-os-landscape");
    settingsModal.classList.remove("is-landscape");
    return;
  }
  const osIsLandscape = window.matchMedia("(orientation: landscape)").matches;
  landscapeStage.classList.add("no-transition");
  landscapeOverlay.classList.toggle("is-os-landscape", osIsLandscape);
  if (!settingsModal.hidden) {
    settingsModal.classList.toggle("is-landscape", !osIsLandscape);
  }
  clearTimeout(orientTimer);
  orientTimer = setTimeout(() => {
    landscapeStage.classList.remove("no-transition");
  }, 180);
}

async function tryLockLandscape() {
  try {
    if (screen.orientation && typeof screen.orientation.lock === "function") {
      await screen.orientation.lock("landscape");
    }
  } catch {}
}

function unlockOrientation() {
  try {
    if (screen.orientation && typeof screen.orientation.unlock === "function") {
      screen.orientation.unlock();
    }
  } catch {}
}

/* 縦横切り替え */
function enterLandscape() {
  const channel = normalizeChannel(input.value) || currentChannel;
  isLandscape = true;
  landscapeStage.classList.add("no-transition");
  landscapeSlot.insertBefore(playerBox, danmakuLayer);
  landscapeOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  tryLockLandscape();
  syncOrientationMode();

  if (channel) {
    currentChannel = channel;
    if (settings.enabled) connectIRC(channel);
  } else {
    setStatus("横画面中（チャンネル未指定：弾幕テストは可能）");
  }
}

function exitLandscape() {
  isLandscape = false;
  settingsModal.classList.remove("is-landscape");
  landscapeOverlay.classList.remove("is-os-landscape");
  landscapeStage.classList.remove("no-transition");
  playerWrap.appendChild(playerBox);
  landscapeOverlay.hidden = true;
  document.body.style.overflow = "";
  danmakuLayer.innerHTML = "";
  disconnectIRC();
  unlockOrientation();
}

window.addEventListener("orientationchange", syncOrientationMode);
window.addEventListener("resize", syncOrientationMode);

/* 透明ガード層：短タップはiframeへパスし、長押し（コピー・画像保存）をブロック */
let guardTouchStartY = 0;
let guardTouchStartX = 0;
let guardLongPressTimer = null;
let guardBlocked = false;

if (iframeGuard) {
  iframeGuard.addEventListener("touchstart", (e) => {
    if (!e.touches || e.touches.length === 0) return;
    guardBlocked = false;
    guardTouchStartX = e.touches[0].clientX;
    guardTouchStartY = e.touches[0].clientY;
    clearTimeout(guardLongPressTimer);
    guardLongPressTimer = setTimeout(() => {
      guardBlocked = true;
    }, 320);
  }, { passive: true });

  iframeGuard.addEventListener("touchmove", (e) => {
    if (!e.touches || e.touches.length === 0) return;
    const dx = Math.abs(e.touches[0].clientX - guardTouchStartX);
    const dy = Math.abs(e.touches[0].clientY - guardTouchStartY);
    if (dx > 12 || dy > 12) {
      clearTimeout(guardLongPressTimer);
    }
  }, { passive: true });

  iframeGuard.addEventListener("touchend", (e) => {
    clearTimeout(guardLongPressTimer);
    if (guardBlocked) {
      e.preventDefault();
      guardBlocked = false;
      return;
    }
    // 短タップ時はガードを一時的に貫通させてTwitchプレイヤーの操作（音声ON/再生）を通す
    e.preventDefault();
    iframeGuard.style.pointerEvents = "none";
    const t = e.changedTouches && e.changedTouches[0];
    if (t) {
      const target = document.elementFromPoint(t.clientX, t.clientY);
      if (target && typeof target.click === "function") {
        target.click();
      }
    }
    setTimeout(() => {
      if (isLandscape) iframeGuard.style.pointerEvents = "auto";
    }, 280);
  }, { passive: false });

  iframeGuard.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
}

/* 長押し選択・コンテキストメニューの抑止 */
document.addEventListener("contextmenu", (e) => {
  if (isLandscape || e.target.closest("#landscape-overlay, #danmaku-layer, #iframe-guard")) {
    e.preventDefault();
  }
});

document.addEventListener("selectionchange", () => {
  if (!isLandscape) return;
  const sel = window.getSelection && window.getSelection();
  if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
    sel.removeAllRanges();
  }
});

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

  if (!settings.enabled) {
    danmakuLayer.innerHTML = "";
    disconnectIRC();
    setStatus("弾幕をOFFにしました");
  } else {
    if (isLandscape && currentChannel) {
      connectIRC(currentChannel);
      spawnDanmaku("弾幕ON（チャット接続中）", [], { bypassLimit: true });
    } else {
      setStatus("弾幕をONにしました");
    }
  }
});

openSettingsBtn.addEventListener("click", openSettingsModal);
landscapeSettingsBtn.addEventListener("click", openSettingsModal);
closeSettingsBtn.addEventListener("click", closeSettingsModal);

saveSettingsBtn.addEventListener("click", () => {
  saveSettings();
  closeSettingsModal();
});

testDanmakuBtn.addEventListener("click", () => {
  saveSettings();
  if (!isLandscape) {
    alert("横画面モードにすると弾幕が流れます！");
    return;
  }
  spawnDanmaku("テスト弾幕 Kappa いい感じ！", [{ id: "25", start: 6, end: 10 }], { bypassLimit: true });
});

[optSpeed, optSize, optOpacity, optLines, optMaxChars].forEach((el) => {
  el.addEventListener("input", () => {
    valSpeed.textContent = optSpeed.value;
    valSize.textContent = optSize.value;
    valOpacity.textContent = optOpacity.value;
    valLines.textContent = optLines.value;
    valMaxChars.textContent = optMaxChars.value;
  });
});

syncSettingsUI();
