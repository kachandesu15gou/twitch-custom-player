const PARENT_DOMAIN = window.location.hostname || "kachandesu15gou.github.io";
const STORAGE_KEY = "tcp_danmaku_settings_v2";
const STATS_STORAGE_KEY = "tcp_stats_overlay_v2";

const form = document.getElementById("channel-form");
const input = document.getElementById("channel-input");
const statusMsg = document.getElementById("status-msg");

const playerWrap = document.querySelector(".player-wrap");
const playerContainer = document.getElementById("player-container");
const playerBox = document.getElementById("twitch-player");
const playerPlaceholder = document.getElementById("player-placeholder");
const danmakuLayer = document.getElementById("danmaku-layer");
const statsOverlay = document.getElementById("stats-overlay");
const audioUnlockBtn = document.getElementById("audio-unlock-btn");

const chatFrame = document.getElementById("twitch-chat");
const chatPlaceholder = document.getElementById("chat-placeholder");

const landscapeOverlay = document.getElementById("landscape-overlay");
const landscapeSlot = document.getElementById("landscape-player-slot");

/* 自作HUDボタン */
const customHud = document.getElementById("custom-hud");
const hudPlayBtn = document.getElementById("hud-play-btn");
const hudPlayIcon = document.getElementById("hud-play-icon");
const hudDanmakuBtn = document.getElementById("hud-danmaku-btn");
const hudSettingsBtn = document.getElementById("hud-settings-btn");
const hudFullscreenBtn = document.getElementById("hud-fullscreen-btn");
const restoreCustomUiBtn = document.getElementById("restore-custom-ui-btn");

/* 設定モーダル */
const openSettingsBtn = document.getElementById("open-settings-btn");
const closeSettingsBtn = document.getElementById("close-settings-btn");
const settingsBackBtn = document.getElementById("settings-back-btn");
const settingsTitle = document.getElementById("settings-title");
const settingsModal = document.getElementById("settings-modal");

const viewMain = document.getElementById("settings-view-main");
const viewQuality = document.getElementById("settings-view-quality");
const viewStats = document.getElementById("settings-view-stats");
const viewDanmaku = document.getElementById("settings-view-danmaku");

const navQualityBtn = document.getElementById("nav-quality-btn");
const navStatsBtn = document.getElementById("nav-stats-btn");
const navDanmakuBtn = document.getElementById("nav-danmaku-btn");
const toggleNativeUiBtn = document.getElementById("toggle-native-ui-btn");
const qualityList = document.getElementById("quality-list");

const summaryQuality = document.getElementById("summary-quality");
const summaryStats = document.getElementById("summary-stats");
const summaryDanmaku = document.getElementById("summary-danmaku");
const summaryNativeUi = document.getElementById("summary-native-ui");

const saveSettingsBtn = document.getElementById("save-settings-btn");
const testDanmakuBtn = document.getElementById("test-danmaku-btn");

/* 弾幕設定フォーム */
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

/* 情報オーバーレイ設定フォーム */
const statInputs = {
  enabled: document.getElementById("stat-enabled"),
  hideNa: document.getElementById("stat-hide-na"),
  quality: document.getElementById("stat-quality"),
  fps: document.getElementById("stat-fps"),
  latency: document.getElementById("stat-latency"),
  buffer: document.getElementById("stat-buffer"),
  skipped: document.getElementById("stat-skipped"),
  bitrate: document.getElementById("stat-bitrate"),
  resolution: document.getElementById("stat-resolution"),
  channel: document.getElementById("stat-channel"),
  danmaku: document.getElementById("stat-danmaku"),
  irc: document.getElementById("stat-irc"),
  clock: document.getElementById("stat-clock")
};

let twitchPlayer = null;
let playerReady = false;
let pendingChannel = "";
let currentChannel = "";
let currentRoomId = "";
let isLandscape = false;
let isNativeUiMode = false;
let isHudVisible = true;
let hudAutoHideTimer = null;
let ircSocket = null;
let ircConnected = false;
let laneIndex = 0;
let isPausedState = false;
let statsIntervalId = null;
let unmuteRetryTimers = [];
let audioUnlockedByUser = false;

let lastValidFps = null;
let lastValidLatency = null;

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

const defaultStatsSettings = {
  enabled: false,
  hideNa: true,
  quality: true,
  fps: true,
  latency: true,
  buffer: false,
  skipped: false,
  bitrate: false,
  resolution: false,
  channel: false,
  danmaku: false,
  irc: false,
  clock: false
};

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch {}
}

function loadSettings() {
  try {
    const raw = safeStorageGet(STORAGE_KEY);
    if (!raw) return { ...defaultSettings };
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return { ...defaultSettings };
  }
}

function loadStatsSettings() {
  try {
    const raw = safeStorageGet(STATS_STORAGE_KEY);
    if (!raw) {
      const legacy = safeStorageGet("tcp_stats_overlay_v1");
      if (legacy) return { ...defaultStatsSettings, ...JSON.parse(legacy) };
      return { ...defaultStatsSettings };
    }
    return { ...defaultStatsSettings, ...JSON.parse(raw) };
  } catch {
    return { ...defaultStatsSettings };
  }
}

let settings = loadSettings();
let statsSettings = loadStatsSettings();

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
  safeStorageSet(STORAGE_KEY, JSON.stringify(settings));
  syncSettingsUI();
  if (!settings.enabled) {
    danmakuLayer.innerHTML = "";
  }
  updateStatsOverlay();
}

function saveStatsSettings() {
  for (const key of Object.keys(statInputs)) {
    if (statInputs[key]) {
      statsSettings[key] = statInputs[key].checked;
    }
  }
  safeStorageSet(STATS_STORAGE_KEY, JSON.stringify(statsSettings));
  syncStatsUI();
  updateStatsOverlay();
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

  summaryDanmaku.textContent = settings.enabled ? "ON" : "OFF";
  summaryNativeUi.textContent = isNativeUiMode ? "ON" : "OFF";
  hudDanmakuBtn.classList.toggle("is-active", settings.enabled);
}

function syncStatsUI() {
  for (const key of Object.keys(statInputs)) {
    if (statInputs[key]) {
      statInputs[key].checked = Boolean(statsSettings[key]);
    }
  }
  summaryStats.textContent = statsSettings.enabled ? "ON" : "OFF";
  statsOverlay.hidden = !statsSettings.enabled;
}

function setStatus(text) {
  if (statusMsg) statusMsg.textContent = text;
}

function normalizeChannel(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?twitch\.tv\//, "")
    .replace(/[/?#].*$/, "");
}

function updateStatsOverlay() {
  if (!statsSettings.enabled) {
    statsOverlay.hidden = true;
    return;
  }

  let stats = {};
  let quality = "auto";
  if (twitchPlayer && playerReady) {
    try {
      if (typeof twitchPlayer.getPlaybackStats === "function") {
        stats = twitchPlayer.getPlaybackStats() || {};
      }
    } catch {}
    try {
      if (typeof twitchPlayer.getQuality === "function") {
        quality = twitchPlayer.getQuality() || "auto";
      }
    } catch {}
  }

  const items = [];
  const pushStat = (enabled, value) => {
    if (!enabled) return;
    const isNa = value === "--" || value === null || value === undefined || value === "";
    if (isNa && statsSettings.hideNa) return;
    items.push(isNa ? "--" : value);
  };

  pushStat(statsSettings.channel, currentChannel || "--");
  pushStat(statsSettings.quality, quality === "auto" ? "自動" : quality);

  if (statsSettings.fps) {
    const rawFps = Number(stats.fps);
    if (Number.isFinite(rawFps) && rawFps > 0 && rawFps <= 240) {
      lastValidFps = Math.round(rawFps);
    }
    pushStat(true, lastValidFps !== null ? `${lastValidFps}fps` : "--");
  }

  if (statsSettings.latency) {
    const rawLat = Number(stats.hlsLatencyBroadcaster);
    if (Number.isFinite(rawLat) && rawLat >= 0 && rawLat <= 120) {
      lastValidLatency = rawLat.toFixed(1);
    }
    pushStat(true, lastValidLatency !== null ? `遅延:${lastValidLatency}s` : "--");
  }

  if (statsSettings.buffer) {
    const rawBuf = Number(stats.bufferSize);
    const bufText = Number.isFinite(rawBuf) && rawBuf >= 0 && rawBuf <= 120 ? `buf:${rawBuf.toFixed(1)}s` : "--";
    pushStat(true, bufText);
  }

  if (statsSettings.skipped) {
    const rawSkip = Number(stats.skippedFrames);
    const skipText = Number.isFinite(rawSkip) && rawSkip >= 0 ? `drop:${Math.round(rawSkip)}` : "--";
    pushStat(true, skipText);
  }

  if (statsSettings.bitrate) {
    const rawBr = Number(stats.playbackRate);
    const brText = Number.isFinite(rawBr) && rawBr > 0 ? `${Math.round(rawBr)}bps` : "--";
    pushStat(true, brText);
  }

  if (statsSettings.resolution) {
    const res = typeof stats.videoResolution === "string" && stats.videoResolution.includes("x") ? stats.videoResolution : "--";
    pushStat(true, res);
  }

  pushStat(statsSettings.danmaku, `弾幕:${settings.enabled ? "ON" : "OFF"}`);
  pushStat(statsSettings.irc, `IRC:${ircConnected ? "接続" : "切断"}`);

  if (statsSettings.clock) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    pushStat(true, `${hh}:${mm}:${ss}`);
  }

  if (items.length === 0) {
    statsOverlay.hidden = true;
    return;
  }

  statsOverlay.textContent = items.join("  |  ");
  statsOverlay.hidden = false;
}

function startStatsLoop() {
  if (statsIntervalId) clearInterval(statsIntervalId);
  statsIntervalId = setInterval(updateStatsOverlay, 1000);
}

function showHud(autoHide = true) {
  if (isNativeUiMode) return;
  isHudVisible = true;
  customHud.classList.remove("is-controls-hidden");
  clearTimeout(hudAutoHideTimer);
  if (autoHide) {
    hudAutoHideTimer = setTimeout(() => {
      if (!isNativeUiMode && settingsModal.hidden) {
        isHudVisible = false;
        customHud.classList.add("is-controls-hidden");
      }
    }, 3200);
  }
}

function toggleHud() {
  if (isNativeUiMode) return;
  if (isHudVisible) {
    isHudVisible = false;
    clearTimeout(hudAutoHideTimer);
    customHud.classList.add("is-controls-hidden");
  } else {
    showHud(true);
  }
}

function setNativeUiMode(enabled) {
  isNativeUiMode = enabled;
  playerContainer.classList.toggle("is-native-ui", enabled);
  restoreCustomUiBtn.hidden = !enabled;
  summaryNativeUi.textContent = enabled ? "ON" : "OFF";
  if (enabled) {
    audioUnlockBtn.hidden = true;
    clearTimeout(hudAutoHideTimer);
    setStatus("元のTwitch UIモード（音声アイコン等を触った後「自作UIに戻す」で解除）");
  } else {
    ensureUnmuted(true);
    showHud(true);
    setStatus("自作UIモードに戻しました");
  }
}

function syncPlayerStateIcons() {
  if (twitchPlayer && playerReady) {
    try {
      if (typeof twitchPlayer.isPaused === "function") {
        isPausedState = Boolean(twitchPlayer.isPaused());
      }
    } catch {}
  }
  hudPlayIcon.textContent = isPausedState ? "▶" : "❚❚";
}

function clearUnmuteRetries() {
  for (const t of unmuteRetryTimers) clearTimeout(t);
  unmuteRetryTimers = [];
}

function isPlayerMuted() {
  if (!twitchPlayer || !playerReady) return false;
  try {
    if (typeof twitchPlayer.getMuted === "function") {
      return Boolean(twitchPlayer.getMuted());
    }
  } catch {}
  return false;
}

function ensureUnmuted(fromUserGesture = false) {
  if (!twitchPlayer || !playerReady) return;
  if (fromUserGesture) audioUnlockedByUser = true;
  try {
    if (typeof twitchPlayer.setMuted === "function") twitchPlayer.setMuted(false);
    if (typeof twitchPlayer.setVolume === "function") twitchPlayer.setVolume(1);
  } catch {}

  if (fromUserGesture) {
    clearUnmuteRetries();
    for (const d of [150, 500, 1200, 2500]) {
      const id = setTimeout(() => {
        if (!twitchPlayer || !playerReady) return;
        try {
          if (typeof twitchPlayer.setMuted === "function") twitchPlayer.setMuted(false);
          if (typeof twitchPlayer.setVolume === "function") twitchPlayer.setVolume(1);
        } catch {}
        audioUnlockBtn.hidden = !isPlayerMuted();
      }, d);
      unmuteRetryTimers.push(id);
    }
  }

  setTimeout(() => {
    audioUnlockBtn.hidden = !isPlayerMuted();
  }, 300);
}

/* Twitch SDK 読み込み待機（最大6秒） */
function waitForTwitchSdk(timeoutMs = 6000) {
  return new Promise((resolve) => {
    if (typeof window.Twitch !== "undefined" && window.Twitch.Player) {
      resolve(true);
      return;
    }
    if (window.__TWITCH_SDK_FAILED__) {
      resolve(false);
      return;
    }
    const start = Date.now();
    const timer = setInterval(() => {
      if (typeof window.Twitch !== "undefined" && window.Twitch.Player) {
        clearInterval(timer);
        resolve(true);
      } else if (window.__TWITCH_SDK_FAILED__ || Date.now() - start >= timeoutMs) {
        clearInterval(timer);
        resolve(false);
      }
    }, 150);
  });
}

function buildDirectChatFallback(channel) {
  const parents = [PARENT_DOMAIN];
  if (PARENT_DOMAIN !== "localhost") parents.push("localhost");
  const parentParams = parents.map((p) => `parent=${encodeURIComponent(p)}`).join("&");
  return `https://www.twitch.tv/embed/${encodeURIComponent(channel)}/chat?${parentParams}&darkpopout`;
}

function createTwitchPlayerInstance(channel, fromUserGesture) {
  playerReady = false;
  playerBox.innerHTML = "";

  const parentList = [PARENT_DOMAIN];
  twitchPlayer = new window.Twitch.Player("twitch-player", {
    width: "100%",
    height: "100%",
    channel,
    parent: parentList,
    autoplay: true,
    muted: false
  });

  twitchPlayer.addEventListener(window.Twitch.Player.READY, () => {
    playerReady = true;
    ensureUnmuted(audioUnlockedByUser || fromUserGesture);
    try {
      twitchPlayer.play();
    } catch {}
    if (pendingChannel && pendingChannel !== channel) {
      const next = pendingChannel;
      pendingChannel = "";
      try {
        twitchPlayer.setChannel(next);
      } catch {}
    }
    syncPlayerStateIcons();
    refreshQualitySummary();
    updateStatsOverlay();
    setStatus(`「${currentChannel}」再生準備OK`);
  });

  twitchPlayer.addEventListener(window.Twitch.Player.PLAY, () => {
    playerReady = true;
    isPausedState = false;
    ensureUnmuted(audioUnlockedByUser);
    syncPlayerStateIcons();
  });

  twitchPlayer.addEventListener(window.Twitch.Player.PAUSE, () => {
    isPausedState = true;
    syncPlayerStateIcons();
  });

  twitchPlayer.addEventListener(window.Twitch.Player.OFFLINE, () => {
    setStatus(`「${currentChannel}」は現在オフラインです。`);
  });
}

async function loadChannel(rawChannel, fromUserGesture = false) {
  const channel = normalizeChannel(rawChannel);
  if (!channel) {
    setStatus("チャンネル名を入力してください。");
    return;
  }

  if (channel !== currentChannel) {
    currentRoomId = "";
    thirdPartyLoadedRoomId = "";
    thirdPartyEmotes = new Map();
    lastValidFps = null;
    lastValidLatency = null;
  }

  currentChannel = channel;
  input.value = channel;

  playerPlaceholder.classList.add("is-hidden");
  chatPlaceholder.classList.add("is-hidden");

  chatFrame.src = buildDirectChatFallback(channel);
  setStatus(`「${channel}」を読み込み中...`);

  const sdkOk = await waitForTwitchSdk(6000);
  if (!sdkOk) {
    setStatus("Twitch SDKの読み込みに失敗（通信/拡張機能を確認して再試行）");
    return;
  }

  if (twitchPlayer && playerReady && typeof twitchPlayer.setChannel === "function") {
    try {
      twitchPlayer.setChannel(channel);
      ensureUnmuted(fromUserGesture);
      twitchPlayer.play();
      isPausedState = false;
      syncPlayerStateIcons();
      setStatus(`「${channel}」へ切り替えました。`);
    } catch {
      createTwitchPlayerInstance(channel, fromUserGesture);
    }
  } else if (twitchPlayer && !playerReady) {
    pendingChannel = channel;
    setStatus(`「${channel}」初期化待ち（完了後に自動切替）`);
  } else {
    createTwitchPlayerInstance(channel, fromUserGesture);
  }

  showHud(true);

  if (isLandscape && settings.enabled) {
    connectIRC(channel);
  }
}

/* 画質取得・反映 */
function getQualityLabel(q) {
  if (!q) return "自動";
  if (typeof q === "string") return q === "auto" ? "自動" : q;
  return q.name || q.group || "自動";
}

function refreshQualitySummary() {
  if (!twitchPlayer || !playerReady || typeof twitchPlayer.getQuality !== "function") {
    summaryQuality.textContent = "自動";
    return;
  }
  try {
    const q = twitchPlayer.getQuality();
    summaryQuality.textContent = q === "auto" || !q ? "自動" : q;
  } catch {
    summaryQuality.textContent = "自動";
  }
}

function renderQualityList() {
  qualityList.innerHTML = "";
  let qualities = [];
  let current = "auto";

  if (twitchPlayer && playerReady) {
    try {
      if (typeof twitchPlayer.getQualities === "function") {
        qualities = twitchPlayer.getQualities() || [];
      }
      if (typeof twitchPlayer.getQuality === "function") {
        current = twitchPlayer.getQuality() || "auto";
      }
    } catch {}
  }

  if (!Array.isArray(qualities) || qualities.length === 0) {
    qualities = [{ group: "auto", name: "自動" }];
  }

  for (const item of qualities) {
    const group = typeof item === "string" ? item : item.group;
    const label = getQualityLabel(item);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quality-option-btn";
    if (group === current) btn.classList.add("is-selected");
    btn.textContent = group === current ? `✓ ${label}` : label;
    btn.addEventListener("click", () => {
      try {
        if (twitchPlayer && playerReady && typeof twitchPlayer.setQuality === "function") {
          twitchPlayer.setQuality(group);
        }
        summaryQuality.textContent = label;
        updateStatsOverlay();
        setStatus(`画質を「${label}」に変更しました`);
      } catch {
        setStatus("画質の変更に失敗しました");
      }
      renderQualityList();
    });
    qualityList.appendChild(btn);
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

function parseTagValue(tagsStr, key) {
  if (!tagsStr) return "";
  const re = new RegExp(`(?:^|;)${key}=([^;]*)`);
  const m = tagsStr.match(re);
  return m ? m[1] : "";
}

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

function disconnectIRC() {
  ircConnected = false;
  if (ircSocket) {
    try {
      ircSocket.close();
    } catch {}
    ircSocket = null;
  }
  updateStatsOverlay();
}

function connectIRC(channel, { showStatus = true } = {}) {
  disconnectIRC();
  if (!channel) return;

  const nick = `justinfan${Math.floor(10000 + Math.random() * 89999)}`;
  const ws = new WebSocket("wss://irc-ws.chat.twitch.tv:443");
  ircSocket = ws;

  ws.addEventListener("open", () => {
    ircConnected = true;
    ws.send("CAP REQ :twitch.tv/tags twitch.tv/commands");
    ws.send("PASS SCHMOOPIIE");
    ws.send(`NICK ${nick}`);
    ws.send(`JOIN #${channel}`);
    updateStatsOverlay();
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
      ircConnected = false;
      updateStatsOverlay();
    }
  });
}

function showSettingsView(viewName) {
  viewMain.hidden = viewName !== "main";
  viewQuality.hidden = viewName !== "quality";
  viewStats.hidden = viewName !== "stats";
  viewDanmaku.hidden = viewName !== "danmaku";
  settingsBackBtn.hidden = viewName === "main";

  if (viewName === "main") {
    settingsTitle.textContent = "設定";
    refreshQualitySummary();
    syncSettingsUI();
    syncStatsUI();
  } else if (viewName === "quality") {
    settingsTitle.textContent = "画質選択";
    renderQualityList();
  } else if (viewName === "stats") {
    settingsTitle.textContent = "情報オーバーレイ";
    syncStatsUI();
  } else if (viewName === "danmaku") {
    settingsTitle.textContent = "弾幕設定";
  }
}

function openSettingsModal(initialView = "main") {
  syncSettingsUI();
  syncStatsUI();
  refreshQualitySummary();
  showSettingsView(initialView);
  const osIsLandscape = window.matchMedia("(orientation: landscape)").matches;
  settingsModal.classList.toggle("is-landscape", isLandscape && !osIsLandscape);
  settingsModal.hidden = false;
  clearTimeout(hudAutoHideTimer);
}

function closeSettingsModal() {
  settingsModal.hidden = true;
  if (!isNativeUiMode) showHud(true);
}

function syncOrientationMode() {
  if (!isLandscape) {
    landscapeOverlay.classList.remove("is-os-landscape");
    settingsModal.classList.remove("is-landscape");
    return;
  }
  const osIsLandscape = window.matchMedia("(orientation: landscape)").matches;
  landscapeOverlay.classList.toggle("is-os-landscape", osIsLandscape);
  if (!settingsModal.hidden) {
    settingsModal.classList.toggle("is-landscape", !osIsLandscape);
  }
}

function enterLandscape() {
  const channel = normalizeChannel(input.value) || currentChannel;
  isLandscape = true;
  landscapeSlot.appendChild(playerContainer);
  landscapeOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  syncOrientationMode();
  showHud(true);

  if (channel) {
    currentChannel = channel;
    if (settings.enabled) connectIRC(channel);
  } else {
    setStatus("全画面中（チャンネル未指定：弾幕テストは可能）");
  }
}

function exitLandscape() {
  isLandscape = false;
  settingsModal.classList.remove("is-landscape");
  landscapeOverlay.classList.remove("is-os-landscape");
  playerWrap.appendChild(playerContainer);
  landscapeOverlay.hidden = true;
  document.body.style.overflow = "";
  danmakuLayer.innerHTML = "";
  disconnectIRC();
  showHud(true);
}

window.addEventListener("orientationchange", syncOrientationMode);
window.addEventListener("resize", syncOrientationMode);

document.addEventListener("contextmenu", (e) => {
  if (!isNativeUiMode && e.target.closest("#player-container, #landscape-overlay")) {
    e.preventDefault();
  }
});

/* イベント登録 */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  loadChannel(input.value, true);
});

audioUnlockBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  ensureUnmuted(true);
  try {
    twitchPlayer?.play?.();
  } catch {}
  setStatus("音声アンロックを試行しました");
});

customHud.addEventListener("click", (e) => {
  if (e.target === customHud) {
    toggleHud();
  }
});

hudPlayBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!twitchPlayer) {
    loadChannel(input.value, true);
    return;
  }
  try {
    ensureUnmuted(true);
    if (isPausedState) {
      twitchPlayer.play();
      isPausedState = false;
    } else {
      twitchPlayer.pause();
      isPausedState = true;
    }
  } catch {}
  syncPlayerStateIcons();
  showHud(true);
});

hudDanmakuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  settings.enabled = !settings.enabled;
  safeStorageSet(STORAGE_KEY, JSON.stringify(settings));
  syncSettingsUI();
  updateStatsOverlay();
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
  showHud(true);
});

hudSettingsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  openSettingsModal("main");
});

hudFullscreenBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (isLandscape) {
    exitLandscape();
  } else {
    enterLandscape();
  }
});

restoreCustomUiBtn.addEventListener("click", () => {
  setNativeUiMode(false);
});

openSettingsBtn.addEventListener("click", () => openSettingsModal("main"));
closeSettingsBtn.addEventListener("click", closeSettingsModal);
settingsBackBtn.addEventListener("click", () => showSettingsView("main"));

navQualityBtn.addEventListener("click", () => showSettingsView("quality"));
navStatsBtn.addEventListener("click", () => showSettingsView("stats"));
navDanmakuBtn.addEventListener("click", () => showSettingsView("danmaku"));

toggleNativeUiBtn.addEventListener("click", () => {
  setNativeUiMode(!isNativeUiMode);
  closeSettingsModal();
});

saveSettingsBtn.addEventListener("click", () => {
  saveSettings();
  showSettingsView("main");
});

testDanmakuBtn.addEventListener("click", () => {
  saveSettings();
  if (!isLandscape) {
    alert("全画面（右下の⛶）にすると弾幕が流れます！");
    return;
  }
  spawnDanmaku("テスト弾幕 Kappa いい感じ！", [{ id: "25", start: 6, end: 10 }], { bypassLimit: true });
});

Object.values(statInputs).forEach((el) => {
  if (!el) return;
  el.addEventListener("change", saveStatsSettings);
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
syncStatsUI();
syncPlayerStateIcons();
startStatsLoop();
