const PARENT_DOMAIN = window.location.hostname || "kachandesu15gou.github.io";
const STORAGE_KEY = "tcp_danmaku_settings_v2";
const STATS_STORAGE_KEY = "tcp_stats_overlay_v3";
const TOKEN_STORAGE_KEY = "tcp_twitch_access_token_v1";
const FAV_STORAGE_KEY = "tcp_favorite_channels_v1";

// Twitch Developer Console で発行した Client ID をここに貼り付けます
const TWITCH_CLIENT_ID = "u1w57idqri3j2q88bdkgo0tp4qwsg6";
const APP_VERSION = "v6.9-dev-advanced-diagnostics";

const REDIRECT_URI = window.location.origin + window.location.pathname;
const OAUTH_SCOPES = "user:read:follows";

// ===== 画面ナビゲーション =====
const viewHome = document.getElementById("view-home");
const viewBrowse = document.getElementById("view-browse");
const viewPlayer = document.getElementById("view-player");
const bottomNav = document.getElementById("bottom-nav");
const navHomeBtn = document.getElementById("nav-home-btn");
const navBrowseBtn = document.getElementById("nav-browse-btn");

const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const loginPromptBtn = document.getElementById("login-prompt-btn");
const homeLoginPrompt = document.getElementById("home-login-prompt");

const homeTabFollowing = document.getElementById("home-tab-following");
const homeTabLive = document.getElementById("home-tab-live");
const homeFollowingPanel = document.getElementById("home-following-panel");
const homeLivePanel = document.getElementById("home-live-panel");
const followingLiveList = document.getElementById("following-live-list");
const followingEmptyMsg = document.getElementById("following-empty-msg");
const liveStreamsList = document.getElementById("live-streams-list");
const liveEmptyMsg = document.getElementById("live-empty-msg");

const browseSearchForm = document.getElementById("browse-search-form");
const browseSearchInput = document.getElementById("browse-search-input");
const browseSearchClear = document.getElementById("browse-search-clear");
const browseTabCategories = document.getElementById("browse-tab-categories");
const browseTabChannels = document.getElementById("browse-tab-channels");
const browseSearchResultsWrap = document.getElementById("browse-search-results-wrap");
const browseSearchList = document.getElementById("browse-search-list");
const browseSearchEmpty = document.getElementById("browse-search-empty");
const browseCategoriesPanel = document.getElementById("browse-categories-panel");
const categoriesGrid = document.getElementById("categories-grid");
const categoriesEmptyMsg = document.getElementById("categories-empty-msg");
const browseChannelsPanel = document.getElementById("browse-channels-panel");
const browseChannelsList = document.getElementById("browse-channels-list");
const browseChannelsEmptyMsg = document.getElementById("browse-channels-empty-msg");

const backToHomeBtn = document.getElementById("back-to-home-btn");
const playerChannelAvatar = document.getElementById("player-channel-avatar");
const playerChannelName = document.getElementById("player-channel-name");
const playerChannelSub = document.getElementById("player-channel-sub");
const favoriteToggleBtn = document.getElementById("favorite-toggle-btn");

// ===== 既存プレイヤー要素 =====
const form = document.getElementById("channel-form");
const input = document.getElementById("channel-input");
const statusMsg = document.getElementById("status-msg");

const playerWrap = document.querySelector(".player-wrap");
const playerContainer = document.getElementById("player-container");
const playerBox = document.getElementById("twitch-player");
const playerPlaceholder = document.getElementById("player-placeholder");
const danmakuLayer = document.getElementById("danmaku-layer");
const statsOverlay = document.getElementById("stats-overlay");

const chatFrame = document.getElementById("twitch-chat");
const chatPlaceholder = document.getElementById("chat-placeholder");

const landscapeOverlay = document.getElementById("landscape-overlay");
const landscapeSlot = document.getElementById("landscape-player-slot");

const hudFullscreenBtn = document.getElementById("hud-fullscreen-btn");
const nativeAddonBar = document.getElementById("native-addon-bar");
const hudDanmakuBtn = document.getElementById("hud-danmaku-btn");
const hudPipBtn = document.getElementById("hud-pip-btn");
const hudMoreBtn = document.getElementById("hud-more-btn");

const openSettingsBtn = document.getElementById("open-settings-btn");
const closeSettingsBtn = document.getElementById("close-settings-btn");
const settingsBackBtn = document.getElementById("settings-back-btn");
const settingsTitle = document.getElementById("settings-title");
const settingsModal = document.getElementById("settings-modal");

const viewMain = document.getElementById("settings-view-main");
const viewQuality = document.getElementById("settings-view-quality");
const viewStats = document.getElementById("settings-view-stats");
const viewDanmaku = document.getElementById("settings-view-danmaku");
const viewDiagnostics = document.getElementById("settings-view-diagnostics");

const navQualityBtn = document.getElementById("nav-quality-btn");
const navStatsBtn = document.getElementById("nav-stats-btn");
const navDanmakuBtn = document.getElementById("nav-danmaku-btn");
const navDiagnosticsBtn = document.getElementById("nav-diagnostics-btn");
const runDiagnosticsBtn = document.getElementById("run-diagnostics-btn");
const copyDiagnosticsBtn = document.getElementById("copy-diagnostics-btn");
const diagnosticsStatus = document.getElementById("diagnostics-status");
const diagnosticsOutput = document.getElementById("diagnostics-output");
let latestDiagnosticsText = "";
const qualityList = document.getElementById("quality-list");

const summaryQuality = document.getElementById("summary-quality");
const summaryStats = document.getElementById("summary-stats");
const summaryDanmaku = document.getElementById("summary-danmaku");

const saveSettingsBtn = document.getElementById("save-settings-btn");
const testDanmakuBtn = document.getElementById("test-danmaku-btn");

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
let controlsVisible = true;
let addonAutoHideTimer = null;
let ircSocket = null;
let ircConnected = false;
let laneIndex = 0;
let statsIntervalId = null;
let lastPageBeforePlayer = "home";

let lastValidFps = null;
let lastValidLatency = null;
let thirdPartyEmotes = new Map();
let thirdPartyLoadedRoomId = "";

let accessToken = "";
let currentUser = null;
let favoriteChannels = [];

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
  channel: true,
  quality: true,
  danmaku: false,
  irc: true,
  clock: true,
  fps: false,
  latency: false,
  buffer: false,
  skipped: false,
  bitrate: false,
  resolution: false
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

function safeStorageRemove(key) {
  try {
    window.localStorage.removeItem(key);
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
    if (!raw) return { ...defaultStatsSettings };
    return { ...defaultStatsSettings, ...JSON.parse(raw) };
  } catch {
    return { ...defaultStatsSettings };
  }
}

function loadFavorites() {
  try {
    const raw = safeStorageGet(FAV_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

let settings = loadSettings();
let statsSettings = loadStatsSettings();
favoriteChannels = loadFavorites();

function isConfiguredClientId() {
  const val = String(TWITCH_CLIENT_ID || "").trim();
  return Boolean(val && val !== "YOUR_TWITCH_CLIENT_ID" && /^[a-z0-9]{15,64}$/i.test(val));
}

function formatViewerCount(num) {
  const n = Number(num) || 0;
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
  return n.toLocaleString("ja-JP");
}

function buildThumbnailUrl(tpl, width = 320, height = 180) {
  if (!tpl) return "";
  return tpl.replace("{width}", String(width)).replace("{height}", String(height));
}

function extractTokenFromHash() {
  const hash = window.location.hash;
  if (!hash || !hash.includes("access_token=")) return;
  const params = new URLSearchParams(hash.slice(1));
  const token = params.get("access_token");
  if (token) {
    accessToken = token;
    safeStorageSet(TOKEN_STORAGE_KEY, token);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

function startTwitchLogin() {
  if (!isConfiguredClientId()) {
    alert("Twitchログインを有効にするには、app.js の TWITCH_CLIENT_ID にご自身の Client ID を設定してください。");
    return;
  }
  const url =
    "https://id.twitch.tv/oauth2/authorize" +
    `?client_id=${encodeURIComponent(TWITCH_CLIENT_ID)}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    "&response_type=token" +
    `&scope=${encodeURIComponent(OAUTH_SCOPES)}`;
  window.location.href = url;
}

function logoutTwitch() {
  accessToken = "";
  currentUser = null;
  safeStorageRemove(TOKEN_STORAGE_KEY);
  syncAuthUI();
  renderHomeData();
}

function syncAuthUI() {
  const loggedIn = Boolean(accessToken && isConfiguredClientId());
  loginBtn.hidden = loggedIn;
  logoutBtn.hidden = !loggedIn;
  homeLoginPrompt.hidden = loggedIn;
}

async function twitchApiFetch(path) {
  if (!accessToken || !isConfiguredClientId()) return null;
  try {
    const res = await fetch(`https://api.twitch.tv/helix/${path}`, {
      headers: {
        "Client-ID": TWITCH_CLIENT_ID,
        "Authorization": `Bearer ${accessToken}`
      }
    });
    if (res.status === 401) {
      logoutTwitch();
      return null;
    }
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function createStreamCard(stream) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "stream-card";

  const thumbWrap = document.createElement("div");
  thumbWrap.className = "stream-thumb-wrap";
  if (stream.thumbnail_url) {
    const img = document.createElement("img");
    img.className = "stream-thumb";
    img.src = buildThumbnailUrl(stream.thumbnail_url, 320, 180);
    img.alt = stream.title || stream.user_name || "";
    img.loading = "lazy";
    thumbWrap.appendChild(img);
  }
  const badge = document.createElement("div");
  badge.className = "viewer-badge";
  const dot = document.createElement("span");
  dot.className = "viewer-dot";
  badge.appendChild(dot);
  badge.appendChild(document.createTextNode(formatViewerCount(stream.viewer_count)));
  thumbWrap.appendChild(badge);

  const meta = document.createElement("div");
  meta.className = "stream-meta";

  const userRow = document.createElement("div");
  userRow.className = "stream-user-row";
  const userName = document.createElement("span");
  userName.className = "stream-user-name";
  userName.textContent = stream.user_name || stream.user_login || "";
  userRow.appendChild(userName);

  const title = document.createElement("div");
  title.className = "stream-title";
  title.textContent = stream.title || "ライブ配信中";

  const game = document.createElement("div");
  game.className = "stream-game";
  game.textContent = stream.game_name || "";

  meta.appendChild(userRow);
  meta.appendChild(title);
  if (stream.game_name) meta.appendChild(game);

  if (Array.isArray(stream.tags) && stream.tags.length > 0) {
    const tagRow = document.createElement("div");
    tagRow.className = "tag-row";
    stream.tags.slice(0, 2).forEach((t) => {
      const pill = document.createElement("span");
      pill.className = "tag-pill";
      pill.textContent = t;
      tagRow.appendChild(pill);
    });
    meta.appendChild(tagRow);
  }

  btn.appendChild(thumbWrap);
  btn.appendChild(meta);

  btn.addEventListener("click", () => {
    openPlayerScreen(stream.user_login || stream.user_name, {
      displayName: stream.user_name || stream.user_login,
      subText: `${formatViewerCount(stream.viewer_count)}人視聴中${stream.game_name ? "・" + stream.game_name : ""}`
    });
  });

  return btn;
}

function createQuickChannelCard(loginName, noteText = "タップして再生") {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "stream-card";

  const thumbWrap = document.createElement("div");
  thumbWrap.className = "stream-thumb-wrap";
  thumbWrap.style.display = "flex";
  thumbWrap.style.alignItems = "center";
  thumbWrap.style.justifyContent = "center";
  thumbWrap.style.color = "#bf94ff";
  thumbWrap.style.fontWeight = "800";
  thumbWrap.textContent = "LIVE";

  const meta = document.createElement("div");
  meta.className = "stream-meta";
  const userRow = document.createElement("div");
  userRow.className = "stream-user-row";
  userRow.textContent = loginName;
  const sub = document.createElement("div");
  sub.className = "stream-game";
  sub.textContent = noteText;

  meta.appendChild(userRow);
  meta.appendChild(sub);
  btn.appendChild(thumbWrap);
  btn.appendChild(meta);

  btn.addEventListener("click", () => {
    openPlayerScreen(loginName, { displayName: loginName, subText: "Twitch Custom Player" });
  });
  return btn;
}

async function renderHomeData() {
  followingLiveList.innerHTML = "";
  liveStreamsList.innerHTML = "";

  if (!accessToken || !isConfiguredClientId()) {
    followingEmptyMsg.hidden = false;
    followingEmptyMsg.textContent = favoriteChannels.length > 0
      ? "ログインするとライブ状況が自動表示されます（下はローカルお気に入り）。"
      : "ログインするか、お気に入りを追加してください。";

    if (favoriteChannels.length > 0) {
      favoriteChannels.forEach((ch) => followingLiveList.appendChild(createQuickChannelCard(ch, "お気に入り（タップで再生）")));
    } else {
      followingLiveList.appendChild(createQuickChannelCard("batora324", "サンプル（タップで再生）"));
    }

    liveEmptyMsg.hidden = false;
    liveEmptyMsg.textContent = "Client ID 設定・ログイン後に現在ライブ中のおすすめ配信が表示されます。";
    return;
  }

  if (!currentUser) {
    const me = await twitchApiFetch("users");
    currentUser = me?.data?.[0] || null;
  }

  if (currentUser?.id) {
    const followed = await twitchApiFetch(`streams/followed?user_id=${encodeURIComponent(currentUser.id)}&first=25`);
    const list = followed?.data || [];
    followingEmptyMsg.hidden = list.length > 0;
    followingEmptyMsg.textContent = "現在ライブ配信中のフォローチャンネルはありません。";
    list.forEach((s) => followingLiveList.appendChild(createStreamCard(s)));
  }

  const live = await twitchApiFetch("streams?first=25&language=ja");
  const liveList = live?.data || [];
  liveEmptyMsg.hidden = liveList.length > 0;
  liveList.forEach((s) => liveStreamsList.appendChild(createStreamCard(s)));
}

async function renderBrowseData() {
  categoriesGrid.innerHTML = "";
  browseChannelsList.innerHTML = "";

  if (!accessToken || !isConfiguredClientId()) {
    categoriesEmptyMsg.hidden = false;
    categoriesEmptyMsg.textContent = "ログインするとカテゴリー一覧が表示されます。上の検索バーからチャンネル名を直接入力して再生できます。";
    browseChannelsEmptyMsg.hidden = false;
    browseChannelsEmptyMsg.textContent = "ログインするとライブ配信中のチャンネル一覧が表示されます。";
    return;
  }

  const topGames = await twitchApiFetch("games/top?first=18");
  const games = topGames?.data || [];
  categoriesEmptyMsg.hidden = games.length > 0;
  games.forEach((g) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    const img = document.createElement("img");
    img.className = "category-boxart";
    img.src = buildThumbnailUrl(g.box_art_url, 180, 240);
    img.alt = g.name || "";
    img.loading = "lazy";
    const name = document.createElement("div");
    name.className = "category-name";
    name.textContent = g.name || "";
    card.appendChild(img);
    card.appendChild(name);
    card.addEventListener("click", () => {
      switchBrowseSubtab("channels");
      loadStreamsByGame(g.id);
    });
    categoriesGrid.appendChild(card);
  });

  const live = await twitchApiFetch("streams?first=25&language=ja");
  const liveList = live?.data || [];
  browseChannelsEmptyMsg.hidden = liveList.length > 0;
  liveList.forEach((s) => browseChannelsList.appendChild(createStreamCard(s)));
}

async function loadStreamsByGame(gameId) {
  browseChannelsList.innerHTML = "";
  const data = await twitchApiFetch(`streams?game_id=${encodeURIComponent(gameId)}&first=25`);
  const list = data?.data || [];
  browseChannelsEmptyMsg.hidden = list.length > 0;
  list.forEach((s) => browseChannelsList.appendChild(createStreamCard(s)));
}

async function performBrowseSearch(rawQuery) {
  const q = String(rawQuery || "").trim();
  browseSearchClear.hidden = !q;
  if (!q) {
    browseSearchResultsWrap.hidden = true;
    return;
  }

  browseSearchResultsWrap.hidden = false;
  browseSearchList.innerHTML = "";

  const normalized = normalizeChannel(q);
  if (!accessToken || !isConfiguredClientId()) {
    browseSearchEmpty.hidden = true;
    browseSearchList.appendChild(createQuickChannelCard(normalized, "このチャンネルを再生"));
    return;
  }

  const res = await twitchApiFetch(`search/channels?query=${encodeURIComponent(q)}&live_only=true&first=20`);
  const list = res?.data || [];
  if (list.length === 0) {
    browseSearchEmpty.hidden = false;
    browseSearchList.appendChild(createQuickChannelCard(normalized, "直接入力で再生を試す"));
    return;
  }
  browseSearchEmpty.hidden = true;
  list.forEach((ch) => {
    const card = createStreamCard({
      user_login: ch.broadcaster_login,
      user_name: ch.display_name,
      title: ch.title,
      game_name: ch.game_name,
      thumbnail_url: ch.thumbnail_url,
      viewer_count: ch.is_live ? 1 : 0,
      tags: ch.tags
    });
    browseSearchList.appendChild(card);
  });
}

function switchPage(page) {
  viewHome.hidden = page !== "home";
  viewBrowse.hidden = page !== "browse";
  viewPlayer.hidden = page !== "player";
  bottomNav.hidden = page === "player";

  navHomeBtn.classList.toggle("is-active", page === "home");
  navBrowseBtn.classList.toggle("is-active", page === "browse");

  if (page === "browse" && categoriesGrid.children.length === 0) {
    renderBrowseData();
  }
}

function switchHomeSubtab(tab) {
  const isFollowing = tab === "following";
  homeTabFollowing.classList.toggle("is-active", isFollowing);
  homeTabLive.classList.toggle("is-active", !isFollowing);
  homeFollowingPanel.hidden = !isFollowing;
  homeLivePanel.hidden = isFollowing;
}

function switchBrowseSubtab(tab) {
  const isCategories = tab === "categories";
  browseTabCategories.classList.toggle("is-active", isCategories);
  browseTabChannels.classList.toggle("is-active", !isCategories);
  browseCategoriesPanel.hidden = !isCategories;
  browseChannelsPanel.hidden = isCategories;
}

function syncFavoriteButton() {
  const isFav = Boolean(currentChannel && favoriteChannels.includes(currentChannel));
  favoriteToggleBtn.textContent = isFav ? "♥" : "♡";
  favoriteToggleBtn.classList.toggle("is-fav", isFav);
}

function toggleFavoriteChannel() {
  if (!currentChannel) return;
  if (favoriteChannels.includes(currentChannel)) {
    favoriteChannels = favoriteChannels.filter((c) => c !== currentChannel);
  } else {
    favoriteChannels.push(currentChannel);
  }
  safeStorageSet(FAV_STORAGE_KEY, JSON.stringify(favoriteChannels));
  syncFavoriteButton();
  if (!accessToken || !isConfiguredClientId()) {
    renderHomeData();
  }
}

function openPlayerScreen(channelRaw, meta = {}) {
  if (!viewHome.hidden) lastPageBeforePlayer = "home";
  if (!viewBrowse.hidden) lastPageBeforePlayer = "browse";

  const ch = normalizeChannel(channelRaw);
  if (!ch) return;

  playerChannelName.textContent = meta.displayName || ch || "チャンネル未選択";
  playerChannelSub.textContent = meta.subText || "Twitch Custom Player";
  playerChannelAvatar.textContent = (meta.displayName || ch || "T").slice(0, 1).toUpperCase();

  switchPage("player");
  loadChannel(ch);
  syncFavoriteButton();
}

function backFromPlayer() {
  if (isLandscape) exitLandscape();
  switchPage(lastPageBeforePlayer || "home");
}

// ===== 既存プレイヤー制御（維持） =====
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
  pushStat(statsSettings.danmaku, `弾幕:${settings.enabled ? "ON" : "OFF"}`);
  pushStat(statsSettings.irc, `IRC:${ircConnected ? "接続" : "切断"}`);

  if (statsSettings.clock) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    pushStat(true, `${hh}:${mm}:${ss}`);
  }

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

function syncAddonVisibility() {
  playerContainer.classList.toggle("is-landscape", isLandscape);
  nativeAddonBar.hidden = !isLandscape;
  if (!isLandscape) {
    clearTimeout(addonAutoHideTimer);
    controlsVisible = true;
    nativeAddonBar.classList.add("is-hidden");
    hudFullscreenBtn.classList.remove("is-hidden");
  }
}

function hideOverlayControls() {
  if (!isLandscape) return;
  clearTimeout(addonAutoHideTimer);
  controlsVisible = false;
  nativeAddonBar.classList.add("is-hidden");
  hudFullscreenBtn.classList.add("is-hidden");
}

function showOverlayControls(autoHide = true) {
  controlsVisible = true;
  hudFullscreenBtn.classList.remove("is-hidden");
  if (isLandscape) {
    nativeAddonBar.hidden = false;
    nativeAddonBar.classList.remove("is-hidden");
  } else {
    nativeAddonBar.hidden = true;
  }

  clearTimeout(addonAutoHideTimer);
  if (autoHide && isLandscape) {
    addonAutoHideTimer = setTimeout(() => {
      if (settingsModal.hidden && isLandscape) {
        hideOverlayControls();
      }
    }, 3200);
  }
}

function toggleOverlayControls() {
  if (!isLandscape) return;
  if (controlsVisible) {
    hideOverlayControls();
  } else {
    showOverlayControls(true);
  }
}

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

function createTwitchPlayerInstance(channel) {
  playerReady = false;
  activePlayerChannel = channel;
  playerBox.innerHTML = "";

  twitchPlayer = new window.Twitch.Player("twitch-player", {
    width: "100%",
    height: "100%",
    channel,
    parent: [PARENT_DOMAIN],
    autoplay: true,
    muted: false
  });

  twitchPlayer.addEventListener(window.Twitch.Player.READY, () => {
    playerReady = true;
    const targetCh = pendingChannel || currentChannel || channel;
    pendingChannel = "";
    try {
      if (targetCh && activePlayerChannel !== targetCh && typeof twitchPlayer.setChannel === "function") {
        activePlayerChannel = targetCh;
        twitchPlayer.setChannel(targetCh);
      }
      twitchPlayer.play();
    } catch {}
    refreshQualitySummary();
    updateStatsOverlay();
    syncAddonVisibility();
    setStatus(`「${currentChannel || targetCh}」再生準備OK`);
  });

  twitchPlayer.addEventListener(window.Twitch.Player.PLAY, () => {
    playerReady = true;
  });

  twitchPlayer.addEventListener(window.Twitch.Player.OFFLINE, () => {
    setStatus(`「${currentChannel}」は現在オフラインです。`);
  });
}

let channelLoadSeq = 0;
let activeChatChannel = "";
let activePlayerChannel = "";

function syncChatFrameForChannel(channel, force = false) {
  if (!channel) return;
  const nextSrc = buildDirectChatFallback(channel);
  if (!force && activeChatChannel === channel && chatFrame.getAttribute("src") === nextSrc) {
    return;
  }
  activeChatChannel = channel;
  chatFrame.src = nextSrc;
}

async function loadChannel(rawChannel, { forceReload = false } = {}) {
  const channel = normalizeChannel(rawChannel);
  if (!channel) {
    setStatus("チャンネル名を入力してください。");
    return;
  }

  const seq = ++channelLoadSeq;
  const isSameChannel = (channel === currentChannel) && !forceReload;

  if (channel !== currentChannel) {
    currentRoomId = "";
    thirdPartyLoadedRoomId = "";
    thirdPartyEmotes = new Map();
    lastValidFps = null;
    lastValidLatency = null;
    pendingChannel = "";
  }

  currentChannel = channel;
  input.value = channel;
  syncFavoriteButton();

  playerPlaceholder.classList.add("is-hidden");
  chatPlaceholder.classList.add("is-hidden");

  // 同一チャンネルで既にプレイヤー＆チャットが初期化済みの場合は再読み込みせず維持する
  if (isSameChannel && twitchPlayer && activePlayerChannel === channel && activeChatChannel === channel) {
    syncAddonVisibility();
    if (isLandscape && settings.enabled && !ircConnected) {
      connectIRC(channel, { showStatus: false });
    }
    updateStatsOverlay();
    setStatus(`「${channel}」再生中`);
    return;
  }

  syncChatFrameForChannel(channel, forceReload);
  setStatus(`「${channel}」を読み込み中...`);

  const sdkOk = await waitForTwitchSdk(6000);
  if (seq !== channelLoadSeq) return;

  if (!sdkOk) {
    setStatus("Twitch SDKの読み込みに失敗（通信/拡張機能を確認して再試行）");
    return;
  }

  if (twitchPlayer && playerReady && typeof twitchPlayer.setChannel === "function") {
    try {
      activePlayerChannel = channel;
      pendingChannel = "";
      twitchPlayer.setChannel(channel);
      twitchPlayer.play();
      if (seq === channelLoadSeq) {
        setStatus(`「${channel}」へ切り替えました。`);
      }
    } catch {
      activePlayerChannel = channel;
      createTwitchPlayerInstance(channel);
    }
  } else if (twitchPlayer && !playerReady) {
    pendingChannel = channel;
    activePlayerChannel = channel;
    setStatus(`「${channel}」初期化待ち（完了後に自動切替）`);
  } else {
    activePlayerChannel = channel;
    createTwitchPlayerInstance(channel);
  }

  syncAddonVisibility();

  if (seq === channelLoadSeq && isLandscape && settings.enabled) {
    connectIRC(channel);
  }
}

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
    qualities = [{ group: "auto", name: "自動（配信・SDK取得待ち）" }];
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


// ===== 詳細な再生環境診断（親ページから観測可能な範囲） =====
function diagnosticSafeCall(fn) {
  try { return fn(); } catch (e) { return { error: String(e && e.message || e) }; }
}
function diagnosticJson(value) {
  try { return JSON.stringify(value, (key, val) => {
    if (typeof val === "function") return `[function ${val.name || "anonymous"}]`;
    if (val instanceof Error) return { name: val.name, message: val.message };
    return val;
  }, 2); } catch (e) { return String(value); }
}
function diagnosticMediaTypeSupport() {
  const video = document.createElement("video");
  const types = [
    'application/vnd.apple.mpegurl', 'application/x-mpegURL',
    'video/mp4; codecs="avc1.42E01E"', 'video/mp4; codecs="avc1.64002A"',
    'video/mp4; codecs="hvc1.1.6.L93.B0"', 'video/mp4; codecs="hev1.1.6.L93.B0"',
    'video/mp4; codecs="vp09.00.10.08"', 'video/webm; codecs="vp9"',
    'video/webm; codecs="av01.0.04M.08"', 'audio/mp4; codecs="mp4a.40.2"'
  ];
  return Object.fromEntries(types.map(t => [t, diagnosticSafeCall(() => video.canPlayType(t))]));
}
async function diagnosticDecodeCapabilities() {
  if (!navigator.mediaCapabilities || !navigator.mediaCapabilities.decodingInfo) return "MediaCapabilities.decodingInfo: 非対応";
  const configs = [
    { name:"H.264 1080p60", type:"file", video:{contentType:'video/mp4; codecs="avc1.64002A"', width:1920,height:1080,bitrate:6000000,framerate:60}},
    { name:"H.264 720p60", type:"file", video:{contentType:'video/mp4; codecs="avc1.4D4020"', width:1280,height:720,bitrate:3500000,framerate:60}},
    { name:"HEVC 1080p60", type:"file", video:{contentType:'video/mp4; codecs="hvc1.1.6.L93.B0"', width:1920,height:1080,bitrate:8000000,framerate:60}},
    { name:"VP9 1080p60", type:"file", video:{contentType:'video/webm; codecs="vp09.00.10.08"', width:1920,height:1080,bitrate:6000000,framerate:60}},
    { name:"AV1 1080p60", type:"file", video:{contentType:'video/mp4; codecs="av01.0.04M.08"', width:1920,height:1080,bitrate:6000000,framerate:60}}
  ];
  const out = {};
  for (const c of configs) {
    try {
      const result = await navigator.mediaCapabilities.decodingInfo(c);
      out[c.name] = { supported:result.supported, smooth:result.smooth, powerEfficient:result.powerEfficient };
    } catch (e) { out[c.name] = { error:String(e.message || e) }; }
  }
  return out;
}
async function runAdvancedPlaybackDiagnostics() {
  if (!diagnosticsStatus || !diagnosticsOutput) return;
  runDiagnosticsBtn.disabled = true;
  copyDiagnosticsBtn.disabled = true;
  diagnosticsStatus.textContent = "診断中… 再生統計を複数回サンプリングしています。";
  const started = new Date();
  const nav = navigator;
  const uaData = nav.userAgentData ? diagnosticSafeCall(() => ({
    platform:nav.userAgentData.platform, mobile:nav.userAgentData.mobile,
    brands:nav.userAgentData.brands
  })) : "User-Agent Client Hints: 非対応";
  const msrc = window.MediaSource;
  const mms = window.ManagedMediaSource;
  const mediaSource = {
    MediaSource:!!msrc, ManagedMediaSource:!!mms,
    MediaSource_isTypeSupported: msrc && typeof msrc.isTypeSupported === "function" ? {
      mp4_avc:diagnosticSafeCall(()=>msrc.isTypeSupported('video/mp4; codecs="avc1.64002A"')),
      mp4_hevc:diagnosticSafeCall(()=>msrc.isTypeSupported('video/mp4; codecs="hvc1.1.6.L93.B0"')),
      webm_vp9:diagnosticSafeCall(()=>msrc.isTypeSupported('video/webm; codecs="vp09.00.10.08"'))
    } : "非対応",
    ManagedMediaSource_isTypeSupported: mms && typeof mms.isTypeSupported === "function" ? {
      mp4_avc:diagnosticSafeCall(()=>mms.isTypeSupported('video/mp4; codecs="avc1.64002A"')),
      mp4_hevc:diagnosticSafeCall(()=>mms.isTypeSupported('video/mp4; codecs="hvc1.1.6.L93.B0"')),
      webm_vp9:diagnosticSafeCall(()=>mms.isTypeSupported('video/webm; codecs="vp09.00.10.08"'))
    } : "非対応"
  };
  const iframeInfo = Array.from(document.querySelectorAll("iframe")).map((f,i)=>({
    index:i, title:f.title || "", name:f.name || "",
    srcOrigin:diagnosticSafeCall(()=>new URL(f.src,location.href).origin),
    srcPath:diagnosticSafeCall(()=>new URL(f.src,location.href).pathname),
    sandbox:f.getAttribute("sandbox"), allow:f.getAttribute("allow"),
    width:f.clientWidth,height:f.clientHeight,
    sameOrigin:diagnosticSafeCall(()=>f.contentWindow.location.origin === location.origin)
  }));
  const sampleStats = [];
  const sampleQualities = [];
  for (let i=0;i<5;i++) {
    const sample = { at:new Date().toISOString(), ready:playerReady, channel:currentChannel || "" };
    if (twitchPlayer && playerReady) {
      sample.quality = diagnosticSafeCall(()=>twitchPlayer.getQuality?.() ?? null);
      sample.qualities = diagnosticSafeCall(()=>twitchPlayer.getQualities?.() ?? null);
      sample.stats = diagnosticSafeCall(()=>twitchPlayer.getPlaybackStats?.() ?? null);
      sample.paused = diagnosticSafeCall(()=>twitchPlayer.isPaused?.() ?? null);
      sample.muted = diagnosticSafeCall(()=>twitchPlayer.getMuted?.() ?? null);
      sample.volume = diagnosticSafeCall(()=>twitchPlayer.getVolume?.() ?? null);
    } else sample.note = "Twitch Player未READY";
    sampleStats.push(sample);
    await new Promise(resolve=>setTimeout(resolve,1200));
  }
  const perfResources = diagnosticSafeCall(()=>performance.getEntriesByType("resource")
    .filter(e=>/twitch|ttvnw|jtvnw|cloudfront|amazonaws/i.test(e.name))
    .slice(-80).map(e=>({
      origin:diagnosticSafeCall(()=>new URL(e.name).origin),
      path:diagnosticSafeCall(()=>new URL(e.name).pathname),
      initiatorType:e.initiatorType, duration:Math.round(e.duration),
      transferSize:e.transferSize || 0, encodedBodySize:e.encodedBodySize || 0,
      decodedBodySize:e.decodedBodySize || 0
    })));
  const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
  const battery = nav.getBattery ? await diagnosticSafeCall(()=>nav.getBattery().then(b=>({
    charging:b.charging, level:b.level, chargingTime:b.chargingTime, dischargingTime:b.dischargingTime
  }))) : "Battery API非対応";
  const storage = nav.storage?.estimate ? await diagnosticSafeCall(()=>nav.storage.estimate()) : "Storage estimate非対応";
  const webgl = diagnosticSafeCall(()=>{
    const c=document.createElement("canvas");
    const gl=c.getContext("webgl") || c.getContext("experimental-webgl");
    if(!gl) return "WebGL非対応";
    const ext=gl.getExtension("WEBGL_debug_renderer_info");
    return {version:gl.getParameter(gl.VERSION), shadingLanguage:gl.getParameter(gl.SHADING_LANGUAGE_VERSION),
      vendor:gl.getParameter(gl.VENDOR), renderer:gl.getParameter(gl.RENDERER),
      unmaskedVendor:ext?gl.getParameter(ext.UNMASKED_VENDOR_WEBGL):"取得不可",
      unmaskedRenderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):"取得不可"};
  });
  const report = {
    reportTitle:"Twitch Custom Player 詳細再生環境診断",
    app:{version:APP_VERSION,channel:currentChannel || null,parentOrigin:location.origin,
      pageURL:location.href.split("?")[0],startedAt:started.toISOString(),finishedAt:new Date().toISOString()},
    browser:{userAgent:nav.userAgent,platform:nav.platform,vendor:nav.vendor,
      language:nav.language,languages:nav.languages,cookieEnabled:nav.cookieEnabled,
      doNotTrack:nav.doNotTrack,hardwareConcurrency:nav.hardwareConcurrency,
      deviceMemory:nav.deviceMemory || "非公開",maxTouchPoints:nav.maxTouchPoints,
      pdfViewerEnabled:nav.pdfViewerEnabled,userAgentData:uaData},
    display:{screen:{width:screen.width,height:screen.height,availWidth:screen.availWidth,availHeight:screen.availHeight,
      colorDepth:screen.colorDepth,pixelDepth:screen.pixelDepth},inner:{width:innerWidth,height:innerHeight},
      devicePixelRatio,orientation:screen.orientation?.type || "不明",
      visibilityState:document.visibilityState,online:navigator.onLine,
      reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,
      colorScheme:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"},
    network:connection?{effectiveType:connection.effectiveType,type:connection.type,
      downlink:connection.downlink,rtt:connection.rtt,saveData:connection.saveData}:"Network Information API非対応",
    platformCapabilities:{mediaSource,managedMediaSource:!!mms,
      hlsCanPlayType:diagnosticMediaTypeSupport(),
      mediaCapabilities:await diagnosticDecodeCapabilities(),
      requestVideoFrameCallback:"requestVideoFrameCallback" in HTMLVideoElement.prototype,
      pictureInPicture:"pictureInPictureEnabled" in document,
      documentPictureInPicture:!!window.documentPictureInPicture,
      fullscreen:!!(document.fullscreenEnabled || document.webkitFullscreenEnabled),
      webRTC:!!(window.RTCPeerConnection),webGL:webgl,
      serviceWorker:!!nav.serviceWorker,storageEstimate:storage,battery},
    page:{videoElements:document.querySelectorAll("video").length,
      audioElements:document.querySelectorAll("audio").length,iframes:iframeInfo,
      scripts:Array.from(document.scripts).map(s=>s.src).filter(Boolean).filter(s=>/twitch|player/i.test(s)).map(s=>diagnosticSafeCall(()=>({origin:new URL(s).origin,path:new URL(s).pathname}))),
      resourceTiming:perfResources},
    twitchSDK:{loaded:!!window.Twitch,playerExists:!!twitchPlayer,ready:playerReady,
      channel:diagnosticSafeCall(()=>twitchPlayer?.getChannel?.() || currentChannel || null),
      apiMethods:twitchPlayer?["getQualities","getQuality","setQuality","getPlaybackStats","isPaused","getMuted","getVolume","getChannel","play","pause"]
        .reduce((o,k)=>(o[k]=typeof twitchPlayer[k],o),{}):{},
      samples:sampleStats},
    notes:[
      "この診断は親ページから観測できる情報を収集します。Twitchのクロスオリジンiframe内部のvideo要素、MediaSourceインスタンス、HLS.jsインスタンス、実際のMSE/ネイティブHLS選択は直接読めません。",
      "MediaSource/ManagedMediaSourceのisTypeSupportedはブラウザAPIの対応判定であり、TwitchがそのAPIを実際に使用した証明ではありません。",
      "Resource TimingはブラウザのTiming-Allow-Originやプライバシー制限によりサイズ・詳細が0または欠落する場合があります。"
    ]
  };
  latestDiagnosticsText = diagnosticJson(report);
  diagnosticsOutput.textContent = latestDiagnosticsText;
  diagnosticsStatus.textContent = "診断完了。複数回の再生統計を取得しました。";
  copyDiagnosticsBtn.disabled = false;
  runDiagnosticsBtn.disabled = false;
}
async function copyAdvancedDiagnostics() {
  if (!latestDiagnosticsText) return;
  try {
    await navigator.clipboard.writeText(latestDiagnosticsText);
    diagnosticsStatus.textContent = "診断結果をコピーしました。";
  } catch (e) {
    diagnosticsOutput.focus?.();
    diagnosticsStatus.textContent = "自動コピーできません。結果欄を長押し／選択してコピーしてください。";
  }
}

function showSettingsView(viewName) {
  viewMain.hidden = viewName !== "main";
  viewQuality.hidden = viewName !== "quality";
  viewStats.hidden = viewName !== "stats";
  viewDanmaku.hidden = viewName !== "danmaku";
  viewDiagnostics.hidden = viewName !== "diagnostics";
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
  } else if (viewName === "diagnostics") {
    settingsTitle.textContent = "詳細な再生環境診断";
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
  clearTimeout(addonAutoHideTimer);
}

function closeSettingsModal() {
  settingsModal.hidden = true;
  showOverlayControls(isLandscape);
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
  const channel = normalizeChannel(currentChannel || input.value);
  isLandscape = true;
  landscapeSlot.appendChild(playerContainer);
  landscapeOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  syncOrientationMode();
  syncAddonVisibility();
  showOverlayControls(true);

  if (channel) {
    if (channel !== currentChannel) {
      loadChannel(channel);
    } else if (settings.enabled && !ircConnected) {
      connectIRC(channel, { showStatus: false });
    }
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
  syncAddonVisibility();
  showOverlayControls(false);
}

window.addEventListener("orientationchange", syncOrientationMode);
window.addEventListener("resize", syncOrientationMode);


function findBestVideoForPip() {
  const candidates = [];
  if (playerBox) {
    candidates.push(...playerBox.querySelectorAll("video"));
  }
  const iframes = playerBox ? Array.from(playerBox.querySelectorAll("iframe")) : [];
  for (const frame of iframes) {
    try {
      if (frame.contentDocument) {
        candidates.push(...frame.contentDocument.querySelectorAll("video"));
      }
    } catch {}
  }
  return candidates.find((v) => typeof v.requestPictureInPicture === "function") || null;
}

function syncPipButtonState() {
  if (!hudPipBtn) return;
  const active = Boolean(document.pictureInPictureElement);
  hudPipBtn.classList.toggle("is-pip-active", active);
}

async function togglePictureInPicture() {
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
      syncPipButtonState();
      setStatus("ピクチャインピクチャを終了しました");
      return;
    }

    const videoEl = findBestVideoForPip();
    if (videoEl && !videoEl.disablePictureInPicture) {
      await videoEl.requestPictureInPicture();
      syncPipButtonState();
      setStatus("ピクチャインピクチャを開始しました");
      return;
    }

    // iOS Safari やクロスオリジン iframe 制限で外部JSから直接 PiP を開けない場合の案内
    setStatus("iOS Safari / 埋め込み制限により外部ボタンからは直接PiPを開けません（横画面＋弾幕または動画内の公式PiPをご利用ください）");
    if (!isLandscape) {
      enterLandscape();
    }
  } catch {
    setStatus("この環境では外部ボタンからPiPを起動できません（動画内の公式PiP操作をお試しください）");
  } finally {
    syncPipButtonState();
  }
}

document.addEventListener("enterpictureinpicture", syncPipButtonState);
document.addEventListener("leavepictureinpicture", syncPipButtonState);


function dismissPairingPrompts() {
  const nodes = document.querySelectorAll('[class*="pairing"], [id*="pairing"]');
  nodes.forEach((el) => {
    if (el && el.style) {
      el.style.display = "none";
      el.setAttribute("hidden", "");
    }
  });
}

["scroll", "touchmove", "resize", "orientationchange"].forEach((ev) => {
  window.addEventListener(ev, dismissPairingPrompts, { passive: true });
});
document.addEventListener("DOMContentLoaded", dismissPairingPrompts);

function isEditableTarget(target) {
  return Boolean(target && target.closest("input, textarea"));
}

document.addEventListener("contextmenu", (e) => {
  if (!isEditableTarget(e.target)) {
    e.preventDefault();
  }
});

document.addEventListener("selectstart", (e) => {
  if (!isEditableTarget(e.target)) {
    e.preventDefault();
  }
});

document.addEventListener("touchstart", (e) => {
  if (isLandscape && e.touches.length > 1) {
    e.preventDefault();
    return;
  }
  if (e.touches.length > 1) return;
  if (!isEditableTarget(e.target)) {
    window.getSelection?.()?.removeAllRanges?.();
  }
}, { passive: false });

document.addEventListener("touchmove", (e) => {
  if (!isLandscape) return;
  if (e.target && e.target.closest("#settings-modal .settings-view")) return;
  if (e.touches.length > 1 || !e.target.closest("#player-container")) {
    e.preventDefault();
  }
}, { passive: false });

["gesturestart", "gesturechange", "gestureend"].forEach((evtName) => {
  document.addEventListener(evtName, (e) => {
    if (isLandscape) {
      e.preventDefault();
    }
  }, { passive: false });
});

landscapeOverlay.addEventListener("click", (e) => {
  if (!isLandscape) return;
  if (e.target.closest("#right-control-stack, #settings-modal, #player-container")) return;
  toggleOverlayControls();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  loadChannel(input.value);
});

hudFullscreenBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (isLandscape) {
    exitLandscape();
  } else {
    enterLandscape();
  }
});

if (hudPipBtn) {
  hudPipBtn.classList.add("is-pip-btn");
  hudPipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePictureInPicture();
    showOverlayControls(true);
  });
}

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
  showOverlayControls(true);
});

hudMoreBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  openSettingsModal("main");
});

const reloadStreamBtn = document.getElementById("reload-stream-btn");
if (reloadStreamBtn) {
  reloadStreamBtn.addEventListener("click", () => {
    closeSettingsModal();
    if (currentChannel) {
      loadChannel(currentChannel, { forceReload: true });
    } else {
      setStatus("再接続するチャンネルが選択されていません");
    }
  });
}

openSettingsBtn.addEventListener("click", () => openSettingsModal("main"));
closeSettingsBtn.addEventListener("click", closeSettingsModal);
settingsBackBtn.addEventListener("click", () => showSettingsView("main"));

navQualityBtn.addEventListener("click", () => showSettingsView("quality"));
navStatsBtn.addEventListener("click", () => showSettingsView("stats"));
navDanmakuBtn.addEventListener("click", () => showSettingsView("danmaku"));
if (navDiagnosticsBtn) navDiagnosticsBtn.addEventListener("click", () => showSettingsView("diagnostics"));
if (runDiagnosticsBtn) runDiagnosticsBtn.addEventListener("click", runAdvancedPlaybackDiagnostics);
if (copyDiagnosticsBtn) copyDiagnosticsBtn.addEventListener("click", copyAdvancedDiagnostics);

saveSettingsBtn.addEventListener("click", () => {
  saveSettings();
  showSettingsView("main");
});

testDanmakuBtn.addEventListener("click", () => {
  saveSettings();
  if (!isLandscape) {
    alert("全画面（右上の⛶）にすると弾幕が流れます！");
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

// ===== ナビ・ログイン・検索イベント =====
navHomeBtn.addEventListener("click", () => switchPage("home"));
navBrowseBtn.addEventListener("click", () => switchPage("browse"));

homeTabFollowing.addEventListener("click", () => switchHomeSubtab("following"));
homeTabLive.addEventListener("click", () => switchHomeSubtab("live"));

browseTabCategories.addEventListener("click", () => switchBrowseSubtab("categories"));
browseTabChannels.addEventListener("click", () => switchBrowseSubtab("channels"));

browseSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  performBrowseSearch(browseSearchInput.value);
});
browseSearchInput.addEventListener("input", () => {
  browseSearchClear.hidden = !browseSearchInput.value;
});
browseSearchClear.addEventListener("click", () => {
  browseSearchInput.value = "";
  browseSearchClear.hidden = true;
  browseSearchResultsWrap.hidden = true;
});

loginBtn.addEventListener("click", startTwitchLogin);
loginPromptBtn.addEventListener("click", startTwitchLogin);
logoutBtn.addEventListener("click", logoutTwitch);

backToHomeBtn.addEventListener("click", backFromPlayer);
favoriteToggleBtn.addEventListener("click", toggleFavoriteChannel);


const appVersionBadge = document.getElementById("app-version-badge");
if (appVersionBadge) {
  appVersionBadge.textContent = APP_VERSION;
}

// ===== 初期化 =====
extractTokenFromHash();
if (!accessToken) {
  accessToken = safeStorageGet(TOKEN_STORAGE_KEY) || "";
}
syncAuthUI();
syncSettingsUI();
syncStatsUI();
syncAddonVisibility();
startStatsLoop();
showOverlayControls(false);
renderHomeData();
switchPage("home");
