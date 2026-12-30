const PARENT_DOMAIN = window.location.hostname || "kachandesu15gou.github.io";
const STORAGE_KEY = "tcp_danmaku_settings_v94";
const STATS_STORAGE_KEY = "tcp_stats_overlay_v94";
const TOKEN_STORAGE_KEY = "tcp_twitch_access_token_v1";
const FAV_STORAGE_KEY = "tcp_favorite_channels_v1";

const TWITCH_CLIENT_ID = "u1w57idqri3j2q88bdkgo0tp4qwsg6";
const APP_VERSION = "v9.4.3";

const REDIRECT_URI = window.location.origin + window.location.pathname;
const OAUTH_SCOPES = "user:read:follows";

const FONT_STACKS = {
  system: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", sans-serif',
  rounded: '"Hiragino Maru Gothic ProN", "Rounded Mplus 1c", "Yu Gothic UI", sans-serif',
  serif: '"Hiragino Mincho ProN", "Yu Mincho", Georgia, serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
};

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

// ===== プレイヤー要素 =====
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
const hudSwitchBtn = document.getElementById("hud-switch-btn");
const hudDanmakuBtn = document.getElementById("hud-danmaku-btn");
const hudPipBtn = document.getElementById("hud-pip-btn");
const hudMoreBtn = document.getElementById("hud-more-btn");

const followingSwitcherPopover = document.getElementById("following-switcher-popover");
const followingSwitcherList = document.getElementById("following-switcher-list");
const switcherRefreshBtn = document.getElementById("switcher-refresh-btn");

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
const clearDanmakuBtn = document.getElementById("clear-danmaku-btn");

// 弾幕設定入力
const optEnabled = document.getElementById("opt-enabled");
const optShowUsername = document.getElementById("opt-show-username");
const optTimingMode = document.getElementById("opt-timing-mode");
const optEasing = document.getElementById("opt-easing");
const optSpeed = document.getElementById("opt-speed");
const optDensity = document.getElementById("opt-density");
const optLineHeight = document.getElementById("opt-line-height");
const optSize = document.getElementById("opt-size");
const optFontWeight = document.getElementById("opt-font-weight");
const optFontFamily = document.getElementById("opt-font-family");
const optOpacity = document.getElementById("opt-opacity");
const optTextColor = document.getElementById("opt-text-color");
const optShadow = document.getElementById("opt-shadow");
const optStroke = document.getElementById("opt-stroke");
const optStrokeWidth = document.getElementById("opt-stroke-width");
const optStrokeColor = document.getElementById("opt-stroke-color");
const optThirdParty = document.getElementById("opt-third-party");
const optEmoteScale = document.getElementById("opt-emote-scale");
const optMaxChars = document.getElementById("opt-max-chars");
const optClearOnSwitch = document.getElementById("opt-clear-on-switch");
const optNg = document.getElementById("opt-ng");

const valSpeed = document.getElementById("val-speed");
const valLineHeight = document.getElementById("val-line-height");
const valSize = document.getElementById("val-size");
const valOpacity = document.getElementById("val-opacity");
const valStrokeWidth = document.getElementById("val-stroke-width");
const valEmoteScale = document.getElementById("val-emote-scale");
const valMaxChars = document.getElementById("val-max-chars");

// 情報オーバーレイ設定入力
const statInputs = {
  enabled: document.getElementById("stat-enabled"),
  hideNa: document.getElementById("stat-hide-na"),
  align: document.getElementById("stat-align"),
  vpos: document.getElementById("stat-vpos"),
  fontSize: document.getElementById("stat-font-size"),
  bgOpacity: document.getElementById("stat-bg-opacity"),
  textOpacity: document.getElementById("stat-text-opacity"),
  fontFamily: document.getElementById("stat-font-family"),
  border: document.getElementById("stat-border"),
  blur: document.getElementById("stat-blur"),
  wrap: document.getElementById("stat-wrap"),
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

const valStatFontSize = document.getElementById("val-stat-font-size");
const valStatBgOpacity = document.getElementById("val-stat-bg-opacity");
const valStatTextOpacity = document.getElementById("val-stat-text-opacity");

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
let statsIntervalId = null;
let lastPageBeforePlayer = "home";

let lastValidFps = null;
let lastValidLatency = null;
let thirdPartyEmotes = new Map();
let thirdPartyLoadedRoomId = "";

let accessToken = "";
let currentUser = null;
let favoriteChannels = [];
let followingLiveCache = [];
let switcherOpen = false;

// 弾幕スタック（段）管理
let stackCounts = [];
let maxStack = 10;
let danmakuContainerWidth = 700;
let activeDanmakuTrackers = new Set();
let danmakuRafId = null;

const defaultSettings = {
  enabled: true,
  showUsername: false,
  timingMode: "length", // "length" | "fixed"
  easing: "linear", // "linear" | "curve"
  speed: 7,
  density: 3, // 0..3
  lineHeight: 1.25,
  size: 24,
  fontWeight: "700",
  fontFamily: "system",
  opacity: 85,
  textColor: "#ffffff",
  shadow: true,
  stroke: false,
  strokeWidth: 1.5,
  strokeColor: "#000000",
  thirdPartyEmotes: true,
  emoteScale: 1.15,
  maxChars: 0,
  clearOnSwitch: true,
  ngWords: ""
};

const defaultStatsSettings = {
  enabled: false,
  hideNa: true,
  align: "center",
  vpos: "top",
  fontSize: 12,
  bgOpacity: 62,
  textOpacity: 100,
  fontFamily: "system",
  border: true,
  blur: true,
  wrap: false,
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
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function safeStorageSet(key, val) {
  try { window.localStorage.setItem(key, val); } catch {}
}
function safeStorageRemove(key) {
  try { window.localStorage.removeItem(key); } catch {}
}

function loadSettings() {
  try {
    const raw = safeStorageGet(STORAGE_KEY);
    if (!raw) return { ...defaultSettings };
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch { return { ...defaultSettings }; }
}

function loadStatsSettings() {
  try {
    const raw = safeStorageGet(STATS_STORAGE_KEY);
    if (!raw) return { ...defaultStatsSettings };
    return { ...defaultStatsSettings, ...JSON.parse(raw) };
  } catch { return { ...defaultStatsSettings }; }
}

function loadFavorites() {
  try {
    const raw = safeStorageGet(FAV_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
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
  followingLiveCache = [];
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
    if (res.status === 401) { logoutTwitch(); return null; }
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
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
      subText: `${formatViewerCount(stream.viewer_count)}人視聴中${stream.game_name ? "・" + stream.game_name : ""}`,
      autoLandscape: false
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

  const img = document.createElement("img");
  img.className = "stream-thumb";
  img.src = `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(loginName)}-320x180.jpg`;
  img.alt = loginName;
  img.loading = "lazy";

  const fallback = document.createElement("div");
  fallback.className = "stream-thumb-fallback";
  fallback.hidden = true;
  fallback.innerHTML = `<span>LIVE</span><span class="stream-thumb-fallback-sub">${loginName}</span>`;

  img.addEventListener("error", () => {
    img.hidden = true;
    fallback.hidden = false;
  });

  thumbWrap.appendChild(img);
  thumbWrap.appendChild(fallback);

  const meta = document.createElement("div");
  meta.className = "stream-meta";
  const userRow = document.createElement("div");
  userRow.className = "stream-user-row";
  userRow.textContent = loginName;
  const sub = document.createElement("div");
  sub.className = "stream-game";
  sub.textContent = noteText;

  const pills = document.createElement("div");
  pills.className = "stream-meta-badges";
  const p1 = document.createElement("span");
  p1.className = "stream-meta-pill";
  p1.textContent = "日本語";
  const p2 = document.createElement("span");
  p2.className = "stream-meta-pill";
  p2.textContent = "横画面対応";
  pills.appendChild(p1);
  pills.appendChild(p2);

  meta.appendChild(userRow);
  meta.appendChild(sub);
  meta.appendChild(pills);
  btn.appendChild(thumbWrap);
  btn.appendChild(meta);

  btn.addEventListener("click", () => {
    openPlayerScreen(loginName, { displayName: loginName, subText: "Twitch Custom Player", autoLandscape: false });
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
      favoriteChannels.forEach((ch) => followingLiveList.appendChild(createQuickChannelCard(ch, "お気に入り（タップで横画面再生）")));
    } else {
      const SAMPLE_CHANNELS = [
      { login: "fps_shaka", note: "人気配信サンプル・FPS/雑談（タップで再生）" },
      { login: "stylishnoob4", note: "人気配信サンプル・ゲーム/雑談（タップで再生）" },
      { login: "valorant_jpn", note: "公式/イベントサンプル（タップで再生）" }
    ];
    SAMPLE_CHANNELS.forEach((c) => followingLiveList.appendChild(createQuickChannelCard(c.login, c.note)));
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
    followingLiveCache = list;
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
  if (!q) { browseSearchResultsWrap.hidden = true; return; }

  browseSearchResultsWrap.hidden = false;
  browseSearchList.innerHTML = "";

  const normalized = normalizeChannel(q);
  if (!accessToken || !isConfiguredClientId()) {
    browseSearchEmpty.hidden = true;
    browseSearchList.appendChild(createQuickChannelCard(normalized, "このチャンネルを横画面再生"));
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
    browseSearchList.appendChild(createStreamCard({
      user_login: ch.broadcaster_login,
      user_name: ch.display_name,
      title: ch.title,
      game_name: ch.game_name,
      thumbnail_url: ch.thumbnail_url,
      viewer_count: ch.is_live ? 1 : 0,
      tags: ch.tags
    }));
  });
}

function switchPage(page) {
  viewHome.hidden = page !== "home";
  viewBrowse.hidden = page !== "browse";
  viewPlayer.hidden = page !== "player";
  bottomNav.hidden = page === "player";

  navHomeBtn.classList.toggle("is-active", page === "home");
  navBrowseBtn.classList.toggle("is-active", page === "browse");

  if (page === "browse" && categoriesGrid.children.length === 0) renderBrowseData();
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
  if (!accessToken || !isConfiguredClientId()) renderHomeData();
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

  if (meta.autoLandscape && !isLandscape) enterLandscape();
}

function backFromPlayer() {
  if (isLandscape) exitLandscape();
  switchPage(lastPageBeforePlayer || "home");
}

// ===== 設定保存・UI反映 =====
function saveSettings() {
  settings = {
    enabled: optEnabled.checked,
    showUsername: optShowUsername.checked,
    timingMode: optTimingMode.value,
    easing: optEasing.value,
    speed: Number(optSpeed.value),
    density: Number(optDensity.value),
    lineHeight: Number(optLineHeight.value),
    size: Number(optSize.value),
    fontWeight: optFontWeight.value,
    fontFamily: optFontFamily.value,
    opacity: Number(optOpacity.value),
    textColor: optTextColor.value,
    shadow: optShadow.checked,
    stroke: optStroke.checked,
    strokeWidth: Number(optStrokeWidth.value),
    strokeColor: optStrokeColor.value,
    thirdPartyEmotes: optThirdParty.checked,
    emoteScale: Number(optEmoteScale.value),
    maxChars: Number(optMaxChars.value),
    clearOnSwitch: optClearOnSwitch.checked,
    ngWords: optNg.value.trim()
  };
  safeStorageSet(STORAGE_KEY, JSON.stringify(settings));
  recalcDanmakuMetrics();
  syncSettingsUI();
  if (!settings.enabled) clearAllDanmaku();
  updateStatsOverlay();
}

function saveStatsSettings() {
  statsSettings = {
    enabled: statInputs.enabled.checked,
    hideNa: statInputs.hideNa.checked,
    align: statInputs.align.value,
    vpos: statInputs.vpos.value,
    fontSize: Number(statInputs.fontSize.value),
    bgOpacity: Number(statInputs.bgOpacity.value),
    textOpacity: Number(statInputs.textOpacity.value),
    fontFamily: statInputs.fontFamily.value,
    border: statInputs.border.checked,
    blur: statInputs.blur.checked,
    wrap: statInputs.wrap.checked,
    channel: statInputs.channel.checked,
    quality: statInputs.quality.checked,
    danmaku: statInputs.danmaku.checked,
    irc: statInputs.irc.checked,
    clock: statInputs.clock.checked,
    fps: statInputs.fps.checked,
    latency: statInputs.latency.checked,
    buffer: statInputs.buffer.checked,
    skipped: statInputs.skipped.checked,
    bitrate: statInputs.bitrate.checked,
    resolution: statInputs.resolution.checked
  };
  safeStorageSet(STATS_STORAGE_KEY, JSON.stringify(statsSettings));
  syncStatsUI();
  applyStatsStyle();
  updateStatsOverlay();
}

function syncSettingsUI() {
  optEnabled.checked = settings.enabled;
  optShowUsername.checked = Boolean(settings.showUsername);
  optTimingMode.value = settings.timingMode || "length";
  optEasing.value = settings.easing || "linear";
  optSpeed.value = settings.speed;
  optDensity.value = String(settings.density ?? 3);
  optLineHeight.value = settings.lineHeight ?? 1.25;
  optSize.value = settings.size;
  optFontWeight.value = String(settings.fontWeight || "700");
  optFontFamily.value = settings.fontFamily || "system";
  optOpacity.value = settings.opacity;
  optTextColor.value = settings.textColor || "#ffffff";
  optShadow.checked = Boolean(settings.shadow);
  optStroke.checked = Boolean(settings.stroke);
  optStrokeWidth.value = settings.strokeWidth ?? 1.5;
  optStrokeColor.value = settings.strokeColor || "#000000";
  optThirdParty.checked = Boolean(settings.thirdPartyEmotes);
  optEmoteScale.value = settings.emoteScale ?? 1.15;
  optMaxChars.value = settings.maxChars ?? 0;
  optClearOnSwitch.checked = settings.clearOnSwitch !== false;
  optNg.value = settings.ngWords || "";

  valSpeed.textContent = settings.speed;
  valLineHeight.textContent = Number(settings.lineHeight ?? 1.25).toFixed(2);
  valSize.textContent = settings.size;
  valOpacity.textContent = settings.opacity;
  valStrokeWidth.textContent = Number(settings.strokeWidth ?? 1.5).toFixed(1);
  valEmoteScale.textContent = Number(settings.emoteScale ?? 1.15).toFixed(2);
  valMaxChars.textContent = settings.maxChars ?? 0;

  summaryDanmaku.textContent = settings.enabled ? "ON" : "OFF";
  hudDanmakuBtn.classList.toggle("is-active", settings.enabled);
}

function syncStatsUI() {
  statInputs.enabled.checked = Boolean(statsSettings.enabled);
  statInputs.hideNa.checked = Boolean(statsSettings.hideNa);
  statInputs.align.value = statsSettings.align || "center";
  statInputs.vpos.value = statsSettings.vpos || "top";
  statInputs.fontSize.value = statsSettings.fontSize ?? 12;
  statInputs.bgOpacity.value = statsSettings.bgOpacity ?? 62;
  statInputs.textOpacity.value = statsSettings.textOpacity ?? 100;
  statInputs.fontFamily.value = statsSettings.fontFamily || "system";
  statInputs.border.checked = statsSettings.border !== false;
  statInputs.blur.checked = statsSettings.blur !== false;
  statInputs.wrap.checked = Boolean(statsSettings.wrap);

  ["channel","quality","danmaku","irc","clock","fps","latency","buffer","skipped","bitrate","resolution"].forEach((k) => {
    if (statInputs[k]) statInputs[k].checked = Boolean(statsSettings[k]);
  });

  valStatFontSize.textContent = statsSettings.fontSize ?? 12;
  valStatBgOpacity.textContent = statsSettings.bgOpacity ?? 62;
  valStatTextOpacity.textContent = statsSettings.textOpacity ?? 100;

  summaryStats.textContent = statsSettings.enabled ? "ON" : "OFF";
  applyStatsStyle();
  statsOverlay.hidden = !statsSettings.enabled;
}

function applyStatsStyle() {
  statsOverlay.classList.remove("is-align-left", "is-align-center", "is-align-right");
  const align = statsSettings.align || "center";
  statsOverlay.classList.add(`is-align-${align}`);
  statsOverlay.classList.toggle("is-vpos-bottom", statsSettings.vpos === "bottom");
  statsOverlay.classList.toggle("is-wrap", Boolean(statsSettings.wrap));
  statsOverlay.classList.toggle("is-no-border", statsSettings.border === false);
  statsOverlay.classList.toggle("is-no-blur", statsSettings.blur === false);

  const bgAlpha = Math.max(0, Math.min(1, Number(statsSettings.bgOpacity ?? 62) / 100));
  const textAlpha = Math.max(0.2, Math.min(1, Number(statsSettings.textOpacity ?? 100) / 100));
  statsOverlay.style.backgroundColor = `rgba(18, 18, 22, ${bgAlpha})`;
  statsOverlay.style.color = `rgba(255, 255, 255, ${textAlpha})`;
  statsOverlay.style.fontSize = `${statsSettings.fontSize ?? 12}px`;
  statsOverlay.style.fontFamily = FONT_STACKS[statsSettings.fontFamily] || FONT_STACKS.system;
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
    try { if (typeof twitchPlayer.getPlaybackStats === "function") stats = twitchPlayer.getPlaybackStats() || {}; } catch {}
    try { if (typeof twitchPlayer.getQuality === "function") quality = twitchPlayer.getQuality() || "auto"; } catch {}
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
    items.push(`${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`);
  }
  if (statsSettings.fps) {
    const rawFps = Number(stats.fps);
    if (Number.isFinite(rawFps) && rawFps > 0 && rawFps <= 240) lastValidFps = Math.round(rawFps);
    pushStat(true, lastValidFps !== null ? `${lastValidFps}fps` : "--");
  }
  if (statsSettings.latency) {
    const rawLat = Number(stats.hlsLatencyBroadcaster);
    if (Number.isFinite(rawLat) && rawLat >= 0 && rawLat <= 120) lastValidLatency = rawLat.toFixed(1);
    pushStat(true, lastValidLatency !== null ? `遅延:${lastValidLatency}s` : "--");
  }
  if (statsSettings.buffer) {
    const rawBuf = Number(stats.bufferSize);
    pushStat(true, Number.isFinite(rawBuf) && rawBuf >= 0 && rawBuf <= 120 ? `buf:${rawBuf.toFixed(1)}s` : "--");
  }
  if (statsSettings.skipped) {
    const rawSkip = Number(stats.skippedFrames);
    pushStat(true, Number.isFinite(rawSkip) && rawSkip >= 0 ? `drop:${Math.round(rawSkip)}` : "--");
  }
  if (statsSettings.bitrate) {
    const rawBr = Number(stats.playbackRate);
    pushStat(true, Number.isFinite(rawBr) && rawBr > 0 ? `${Math.round(rawBr)}bps` : "--");
  }
  if (statsSettings.resolution) {
    const res = typeof stats.videoResolution === "string" && stats.videoResolution.includes("x") ? stats.videoResolution : "--";
    pushStat(true, res);
  }

  if (items.length === 0) { statsOverlay.hidden = true; return; }
  statsOverlay.textContent = items.join("  |  ");
  statsOverlay.hidden = false;
}

function startStatsLoop() {
  if (statsIntervalId) clearInterval(statsIntervalId);
  statsIntervalId = setInterval(updateStatsOverlay, 1000);
}

// ===== コントロール＆フォロー中スイッチャー =====
function closeFollowingSwitcher() {
  switcherOpen = false;
  if (followingSwitcherPopover) {
    followingSwitcherPopover.hidden = true;
    followingSwitcherPopover.classList.add("is-hidden");
  }
}

function syncAddonVisibility() {
  playerContainer.classList.toggle("is-landscape", isLandscape);
  nativeAddonBar.hidden = !isLandscape;
  if (!isLandscape) {
    clearTimeout(addonAutoHideTimer);
    closeFollowingSwitcher();
    controlsVisible = true;
    nativeAddonBar.classList.add("is-hidden");
    hudFullscreenBtn.classList.remove("is-hidden");
  }
}

function hideOverlayControls() {
  if (!isLandscape) return;
  clearTimeout(addonAutoHideTimer);
  closeFollowingSwitcher();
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
    closeFollowingSwitcher();
  }

  clearTimeout(addonAutoHideTimer);
  if (autoHide && isLandscape && !switcherOpen && settingsModal.hidden) {
    addonAutoHideTimer = setTimeout(() => {
      if (settingsModal.hidden && isLandscape && !switcherOpen) hideOverlayControls();
    }, 3200);
  }
}

function toggleOverlayControls() {
  if (!isLandscape) return;
  if (controlsVisible) hideOverlayControls(); else showOverlayControls(true);
}

async function fetchFollowingLiveStreams({ force = false } = {}) {
  if (!accessToken || !isConfiguredClientId()) {
    const fallback = favoriteChannels.length > 0 ? favoriteChannels : ["fps_shaka", "stylishnoob4", "valorant_jpn"];
    followingLiveCache = fallback.map((login) => ({
      user_login: login,
      user_name: login,
      title: "お気に入り／候補",
      game_name: "",
      viewer_count: null,
      isFallback: true
    }));
    return followingLiveCache;
  }
  if (!force && followingLiveCache.length > 0) return followingLiveCache;
  if (!currentUser) {
    const me = await twitchApiFetch("users");
    currentUser = me?.data?.[0] || null;
  }
  if (!currentUser?.id) return [];
  const followed = await twitchApiFetch(`streams/followed?user_id=${encodeURIComponent(currentUser.id)}&first=25`);
  followingLiveCache = followed?.data || [];
  return followingLiveCache;
}

async function renderFollowingSwitcher({ force = false } = {}) {
  if (!followingSwitcherList) return;
  followingSwitcherList.innerHTML = `<div class="switcher-item-sub">読み込み中...</div>`;
  const list = await fetchFollowingLiveStreams({ force });
  followingSwitcherList.innerHTML = "";
  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "switcher-item-sub";
    empty.textContent = "現在ライブ中のフォロー配信はありません。";
    followingSwitcherList.appendChild(empty);
    return;
  }
  for (const s of list) {
    const login = normalizeChannel(s.user_login || s.user_name);
    if (!login) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "switcher-item-btn";
    if (login === currentChannel) btn.classList.add("is-current");
    const top = document.createElement("div");
    top.className = "switcher-item-top";
    const nameEl = document.createElement("span");
    nameEl.textContent = s.user_name || login;
    const countEl = document.createElement("span");
    countEl.textContent = s.isFallback ? "候補" : `${formatViewerCount(s.viewer_count)}人`;
    top.appendChild(nameEl);
    top.appendChild(countEl);
    const sub = document.createElement("div");
    sub.className = "switcher-item-sub";
    sub.textContent = s.game_name ? `${s.game_name}・${s.title || ""}` : (s.title || "配信へ切替");
    btn.appendChild(top);
    btn.appendChild(sub);
    const handleSelect = (e) => {
      e.preventDefault();
      e.stopPropagation();
      switchChannelSeamless(login, {
        displayName: s.user_name || login,
        subText: s.isFallback
          ? "Twitch Custom Player"
          : `${formatViewerCount(s.viewer_count)}人視聴中${s.game_name ? "・" + s.game_name : ""}`
      });
    };
    btn.addEventListener("click", handleSelect);
    followingSwitcherList.appendChild(btn);
  }
}

async function toggleFollowingSwitcher() {
  if (!isLandscape) return;
  if (switcherOpen) { closeFollowingSwitcher(); showOverlayControls(true); return; }
  switcherOpen = true;
  clearTimeout(addonAutoHideTimer);
  followingSwitcherPopover.hidden = false;
  followingSwitcherPopover.classList.remove("is-hidden");
  await renderFollowingSwitcher({ force: false });
}

async function switchChannelSeamless(channelRaw, meta = {}) {
  const ch = normalizeChannel(channelRaw);
  if (!ch) return;
  const keepLandscape = isLandscape;
  closeFollowingSwitcher();
  playerChannelName.textContent = meta.displayName || ch;
  playerChannelSub.textContent = meta.subText || "Twitch Custom Player";
  playerChannelAvatar.textContent = (meta.displayName || ch).slice(0, 1).toUpperCase();
  if (settings.clearOnSwitch !== false) clearAllDanmaku();
  currentChannel = "";
  activePlayerChannel = "";
  activeChatChannel = "";
  await loadChannel(ch, { forceReload: true });
  if (keepLandscape && !isLandscape) {
    enterLandscape();
  } else if (isLandscape) {
    syncOrientationMode();
    syncAddonVisibility();
    recalcDanmakuMetrics();
    if (settings.enabled) connectIRC(ch);
  }
  showOverlayControls(true);
}

// ===== Twitch Player SDK =====
function waitForTwitchSdk(timeoutMs = 6000) {
  return new Promise((resolve) => {
    if (typeof window.Twitch !== "undefined" && window.Twitch.Player) { resolve(true); return; }
    if (window.__TWITCH_SDK_FAILED__) { resolve(false); return; }
    const start = Date.now();
    const timer = setInterval(() => {
      if (typeof window.Twitch !== "undefined" && window.Twitch.Player) { clearInterval(timer); resolve(true); }
      else if (window.__TWITCH_SDK_FAILED__ || Date.now() - start >= timeoutMs) { clearInterval(timer); resolve(false); }
    }, 150);
  });
}

function buildDirectChatFallback(channel) {
  const parents = [PARENT_DOMAIN];
  if (PARENT_DOMAIN !== "localhost") parents.push("localhost");
  const parentParams = parents.map((p) => `parent=${encodeURIComponent(p)}`).join("&");
  return `https://www.twitch.tv/embed/${encodeURIComponent(channel)}/chat?${parentParams}&darkpopout`;
}

let channelLoadSeq = 0;
let activeChatChannel = "";
let activePlayerChannel = "";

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
    recalcDanmakuMetrics();
    setStatus(`「${currentChannel || targetCh}」再生準備OK`);
  });

  twitchPlayer.addEventListener(window.Twitch.Player.PLAY, () => { playerReady = true; });
  twitchPlayer.addEventListener(window.Twitch.Player.OFFLINE, () => { setStatus(`「${currentChannel}」は現在オフラインです。`); });
}

function syncChatFrameForChannel(channel, force = false) {
  if (!channel) return;
  const nextSrc = buildDirectChatFallback(channel);
  if (!force && activeChatChannel === channel && chatFrame.getAttribute("src") === nextSrc) return;
  activeChatChannel = channel;
  chatFrame.src = nextSrc;
}

async function loadChannel(rawChannel, { forceReload = false } = {}) {
  const channel = normalizeChannel(rawChannel);
  if (!channel) { setStatus("チャンネル名を入力してください。"); return; }

  const seq = ++channelLoadSeq;
  const isSameChannel = (channel === currentChannel) && !forceReload;

  if (channel !== currentChannel) {
    currentRoomId = "";
    thirdPartyLoadedRoomId = "";
    thirdPartyEmotes = new Map();
    lastValidFps = null;
    lastValidLatency = null;
    pendingChannel = "";
    if (settings.clearOnSwitch !== false) clearAllDanmaku();
  }

  currentChannel = channel;
  input.value = channel;
  syncFavoriteButton();
  playerPlaceholder.classList.add("is-hidden");
  chatPlaceholder.classList.add("is-hidden");

  if (isSameChannel && twitchPlayer && activePlayerChannel === channel && activeChatChannel === channel) {
    syncAddonVisibility();
    if (isLandscape && settings.enabled && !ircConnected) connectIRC(channel, { showStatus: false });
    updateStatsOverlay();
    setStatus(`「${channel}」再生中`);
    return;
  }

  syncChatFrameForChannel(channel, forceReload);
  setStatus(`「${channel}」を読み込み中...`);

  const sdkOk = await waitForTwitchSdk(6000);
  if (seq !== channelLoadSeq) return;
  if (!sdkOk) { setStatus("Twitch SDKの読み込みに失敗（通信/拡張機能を確認して再試行）"); return; }

  if (twitchPlayer && playerReady && typeof twitchPlayer.setChannel === "function") {
    try {
      activePlayerChannel = channel;
      pendingChannel = "";
      twitchPlayer.setChannel(channel);
      twitchPlayer.play();
      if (seq === channelLoadSeq) setStatus(`「${channel}」へ切り替えました。`);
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
  if (seq === channelLoadSeq && isLandscape && settings.enabled) connectIRC(channel);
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
  } catch { summaryQuality.textContent = "自動"; }
}

function renderQualityList() {
  qualityList.innerHTML = "";
  let qualities = [];
  let current = "auto";
  if (twitchPlayer && playerReady) {
    try {
      if (typeof twitchPlayer.getQualities === "function") qualities = twitchPlayer.getQualities() || [];
      if (typeof twitchPlayer.getQuality === "function") current = twitchPlayer.getQuality() || "auto";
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
        if (twitchPlayer && playerReady && typeof twitchPlayer.setQuality === "function") twitchPlayer.setQuality(group);
        summaryQuality.textContent = label;
        updateStatsOverlay();
        setStatus(`画質を「${label}」に変更しました`);
      } catch { setStatus("画質の変更に失敗しました"); }
      renderQualityList();
    });
    qualityList.appendChild(btn);
  }
}

// ===== 外部スタンプ =====
async function loadThirdPartyEmotes(roomId) {
  if (!roomId || thirdPartyLoadedRoomId === roomId) return;
  thirdPartyLoadedRoomId = roomId;

  const map = new Map();
  const fetchSafe = async (url) => {
    try {
      const res = await fetch(url, { cache: "force-cache" });
      if (!res.ok) return null;
      return await res.json();
    } catch { return null; }
  };

  const [stvGlobal, stvUser] = await Promise.all([
    fetchSafe("https://7tv.io/v3/emote-sets/global"),
    fetchSafe(`https://7tv.io/v3/users/twitch/${encodeURIComponent(roomId)}`)
  ]);
  const add7tvSet = (emotesArr) => {
    if (!Array.isArray(emotesArr)) return;
    for (const em of emotesArr) {
      const name = em?.name, host = em?.data?.host;
      if (!name || !host?.url) continue;
      const files = Array.isArray(host.files) ? host.files : [];
      const picked = files.find((f) => f.name === "2x.webp") || files.find((f) => f.name === "2x.gif") || files.find((f) => f.name === "2x.avif") || files.find((f) => f.name === "1x.webp") || files[0];
      if (picked?.name) map.set(name, `https:${host.url}/${picked.name}`);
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
      if (em?.code && em?.id) map.set(em.code, `https://cdn.betterttv.net/emote/${encodeURIComponent(em.id)}/2x`);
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
        if (em?.name && url) map.set(em.name, url.startsWith("http") ? url : `https:${url}`);
      }
    }
  }
  thirdPartyEmotes = map;
}

function parseTagValue(tagsStr, key) {
  if (!tagsStr) return "";
  const m = tagsStr.match(new RegExp(`(?:^|;)${key}=([^;]*)`));
  return m ? m[1] : "";
}

function parseEmotesTag(tagsStr) {
  const raw = parseTagValue(tagsStr, "emotes");
  if (!raw) return [];
  const list = [];
  for (const part of raw.split("/")) {
    const [emoteId, rangesStr] = part.split(":");
    if (!emoteId || !rangesStr) continue;
    for (const r of rangesStr.split(",")) {
      const [startStr, endStr] = r.split("-");
      const start = Number(startStr), end = Number(endStr);
      if (!Number.isNaN(start) && !Number.isNaN(end) && end >= start) list.push({ id: emoteId, start, end });
    }
  }
  list.sort((a, b) => a.start - b.start);
  return list;
}

function buildDanmakuBody(text, emotes) {
  const body = document.createElement("span");
  body.className = "danmaku-body";
  const emoteHeight = Math.round(settings.size * Number(settings.emoteScale ?? 1.15));

  const appendTextWithThirdParty = (chunk) => {
    if (!chunk) return;
    if (!settings.thirdPartyEmotes || thirdPartyEmotes.size === 0) {
      body.appendChild(document.createTextNode(chunk));
      return;
    }
    for (const tok of chunk.split(/(\s+)/)) {
      if (!tok) continue;
      const url = thirdPartyEmotes.get(tok);
      if (url) {
        const img = document.createElement("img");
        img.className = "danmaku-emote";
        img.src = url; img.alt = tok; img.decoding = "async";
        img.style.height = `${emoteHeight}px`;
        body.appendChild(img);
      } else body.appendChild(document.createTextNode(tok));
    }
  };

  if (!emotes || emotes.length === 0) {
    appendTextWithThirdParty(text);
    return body;
  }

  let cursor = 0;
  for (const em of emotes) {
    if (em.start < cursor) continue;
    if (em.start > cursor) appendTextWithThirdParty(text.slice(cursor, em.start));
    const img = document.createElement("img");
    img.className = "danmaku-emote";
    img.src = `https://static-cdn.jtvnw.net/emoticons/v2/${encodeURIComponent(em.id)}/default/dark/2.0`;
    img.alt = text.slice(em.start, em.end + 1); img.decoding = "async";
    img.style.height = `${emoteHeight}px`;
    body.appendChild(img);
    cursor = em.end + 1;
  }
  if (cursor < text.length) appendTextWithThirdParty(text.slice(cursor));
  return body;
}

// ===== 弾幕エンジン（PC/iOS疑似横画面共通・上から優先レーン・実時間rAF移動） =====
let danmakuLanes = [];
let danmakuLaneCount = 10;
let danmakuStageWidth = 700;
let danmakuStageHeight = 480;
let activeDanmakuItems = new Set();
let danmakuAnimRafId = null;
let danmakuLastFrameTs = 0;
let danmakuSeqCounter = 0;

function getDanmakuStageRect() {
  if (!danmakuLayer) return { width: 700, height: 480, left: 0, right: 700 };
  const rect = danmakuLayer.getBoundingClientRect();
  // CSS疑似横画面（rotate(90deg)）時は rect.width / rect.height が縦横入れ替わることがあるため
  // clientWidth / clientHeight を優先し、フォールバックで rect を使う
  const clientW = danmakuLayer.clientWidth || 0;
  const clientH = danmakuLayer.clientHeight || 0;
  const isRotated90 = isLandscape && !window.matchMedia("(orientation: landscape)").matches;

  let width = clientW > 0 ? clientW : (isRotated90 ? rect.height : rect.width);
  let height = clientH > 0 ? clientH : (isRotated90 ? rect.width : rect.height);
  if (!Number.isFinite(width) || width < 100) width = window.innerWidth || 700;
  if (!Number.isFinite(height) || height < 80) height = window.innerHeight || 480;
  return { width, height, left: rect.left, right: rect.right };
}

function recalcDanmakuMetrics() {
  if (!danmakuLayer) return;
  const { width, height } = getDanmakuStageRect();
  danmakuStageWidth = width;
  danmakuStageHeight = height;

  const fontSize = Math.max(12, Number(settings.size) || 24);
  const lhMult = Math.max(1.0, Number(settings.lineHeight) || 1.25);
  const laneHeight = fontSize * lhMult;
  const density = Math.max(0, Math.min(3, Number(settings.density ?? 3)));
  const usableRatio = (density + 1) / 4;

  const nextCount = Math.max(1, Math.floor((height * usableRatio) / laneHeight));
  danmakuLaneCount = nextCount;
  danmakuLayer.style.setProperty("--width", `${width}px`);
  danmakuLayer.style.setProperty("--line-height-em", `${lhMult}em`);

  if (danmakuLanes.length < nextCount) {
    while (danmakuLanes.length < nextCount) {
      danmakuLanes.push({ freeAt: 0, lastSpeed: 0, lastWidth: 0 });
    }
  } else if (danmakuLanes.length > nextCount) {
    danmakuLanes = danmakuLanes.slice(0, nextCount);
  }
}

function pickDanmakuLane(itemWidth, speedPxPerSec, nowMs) {
  if (danmakuLanes.length !== danmakuLaneCount) recalcDanmakuMetrics();
  const minGapPx = Math.max(28, (Number(settings.size) || 24) * 1.15);
  const stageW = danmakuStageWidth;

  // 1. 上（0）から順に「今の弾幕が追いつかないか」をチェックして最上段を選ぶ
  for (let i = 0; i < danmakuLanes.length; i++) {
    const lane = danmakuLanes[i];
    if (nowMs >= lane.freeAt) {
      return i;
    }
  }

  // 2. どこも空いていない場合、前弾幕より遅い弾幕が同じ段に入ると重なるので、
  //    「追いつきにくい段（最下段に近い空き待ち最小）」をフォールバックで選ぶ
  let bestIdx = danmakuLanes.length - 1;
  let bestFreeAt = Infinity;
  for (let i = 0; i < danmakuLanes.length; i++) {
    const lane = danmakuLanes[i];
    if (lane.lastSpeed > 0 && speedPxPerSec > lane.lastSpeed) {
      // 速い弾幕は少し余裕が必要
      const adjusted = lane.freeAt + minGapPx / Math.max(60, lane.lastSpeed);
      if (adjusted < bestFreeAt) {
        bestFreeAt = adjusted;
        bestIdx = i;
      }
    } else if (lane.freeAt < bestFreeAt) {
      bestFreeAt = lane.freeAt;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function ensureDanmakuLoop() {
  if (danmakuAnimRafId !== null) return;
  danmakuLastFrameTs = performance.now();

  const step = (now) => {
    if (!isLandscape || activeDanmakuItems.size === 0) {
      danmakuAnimRafId = null;
      return;
    }
    const dtSec = Math.min(0.05, Math.max(0, (now - danmakuLastFrameTs) / 1000));
    danmakuLastFrameTs = now;

    const stageW = danmakuStageWidth;
    for (const item of Array.from(activeDanmakuItems)) {
      if (!item.el.isConnected) {
        activeDanmakuItems.delete(item);
        continue;
      }
      // 速度カーブ
      let speedFactor = 1;
      if (item.easing === "curve" || item.easing === "exitFast") {
        const totalDist = stageW + item.width;
        const progress = totalDist > 0 ? Math.min(1, Math.max(0, (stageW - item.x) / totalDist)) : 0;
        if (item.easing === "curve") {
          // 端（入る瞬間・出る瞬間）が速く、中盤は普通〜ゆったり
          const edge = Math.abs(progress - 0.5) * 2; // 0(中央) .. 1(端)
          speedFactor = 0.85 + 0.65 * Math.pow(edge, 2.2);
        } else {
          // 前半〜中盤は普通に流れて、出る瞬間（後半）だけ加速
          speedFactor = progress < 0.6 ? 0.92 : 0.92 + 0.95 * Math.pow((progress - 0.6) / 0.4, 2);
        }
      }

      item.x -= item.speedPxPerSec * speedFactor * dtSec;
      item.el.style.transform = `translate3d(${item.x.toFixed(1)}px, 0, 0)`;

      // 完全に左端から抜けたか、安全上限を超えたら削除
      if (item.x <= -item.width - 24 || (now - item.createdAt) > item.maxLifeMs) {
        item.el.remove();
        activeDanmakuItems.delete(item);
      }
    }

    if (activeDanmakuItems.size > 0) {
      danmakuAnimRafId = requestAnimationFrame(step);
    } else {
      danmakuAnimRafId = null;
    }
  };

  danmakuAnimRafId = requestAnimationFrame(step);
}

function clearAllDanmaku() {
  if (danmakuLayer) danmakuLayer.innerHTML = "";
  activeDanmakuItems.clear();
  danmakuLanes = [];
  recalcDanmakuMetrics();
  if (danmakuAnimRafId !== null) {
    cancelAnimationFrame(danmakuAnimRafId);
    danmakuAnimRafId = null;
  }
}

function isOverMaxChars(text) {
  const limit = Number(settings.maxChars) || 0;
  return limit > 0 && Array.from(text).length > limit;
}

function isBlockedByNG(text) {
  if (!settings.ngWords) return false;
  const tokens = settings.ngWords.split(",").map((w) => w.trim()).filter(Boolean);
  const lower = text.toLowerCase();
  for (const tok of tokens) {
    if (tok.startsWith("/") && tok.lastIndexOf("/") > 0) {
      const lastSlash = tok.lastIndexOf("/");
      const pattern = tok.slice(1, lastSlash);
      const flags = tok.slice(lastSlash + 1);
      try {
        const re = new RegExp(pattern, flags);
        if (re.test(text)) return true;
        continue;
      } catch {}
    }
    if (lower.includes(tok.toLowerCase())) return true;
  }
  return false;
}

function spawnDanmaku(text, emotes = [], { username = "", color = "", bypassLimit = false } = {}) {
  if (!isLandscape || !settings.enabled || !text || !danmakuLayer) return;
  if (!bypassLimit && (isOverMaxChars(text) || isBlockedByNG(text))) return;

  recalcDanmakuMetrics();
  const stageW = danmakuStageWidth;
  const baseDuration = Math.max(2, Math.min(20, Number(settings.speed) || 7));
  const fontSize = Math.max(12, Number(settings.size) || 24);
  const lhMult = Math.max(1.0, Number(settings.lineHeight) || 1.25);

  const el = document.createElement("div");
  el.className = "danmaku-item";
  el.dataset.seq = String(++danmakuSeqCounter);
  if (settings.shadow) el.classList.add("has-shadow");
  if (settings.stroke) el.classList.add("has-stroke");

  el.style.setProperty("--stroke-width", `${settings.strokeWidth ?? 1.5}px`);
  el.style.setProperty("--stroke-color", settings.strokeColor || "#000000");
  el.style.fontSize = `${fontSize}px`;
  el.style.lineHeight = `${lhMult}`;
  el.style.fontWeight = String(settings.fontWeight || "700");
  el.style.fontFamily = FONT_STACKS[settings.fontFamily] || FONT_STACKS.system;
  el.style.opacity = `${(settings.opacity ?? 85) / 100}`;
  el.style.color = settings.textColor || "#ffffff";

  if (settings.showUsername && username) {
    const uEl = document.createElement("span");
    uEl.className = "danmaku-username";
    uEl.textContent = `${username}:`;
    if (color) uEl.style.color = color;
    el.appendChild(uEl);
  }

  const bodyEl = buildDanmakuBody(text, emotes);
  el.appendChild(bodyEl);

  // 画面外で幅を正確に測る（iOS回転時のクリップ・折り返し防止）
  el.style.left = "0px";
  el.style.top = "0px";
  el.style.right = "auto";
  el.style.transform = `translate3d(${stageW}px, 0, 0)`;
  el.style.visibility = "hidden";
  danmakuLayer.appendChild(el);

  const measuredWidth = Math.max(40, el.offsetWidth || el.getBoundingClientRect().width || 120);

  // 基準速度（例: 7秒で画面幅を通過）を基本とし、長文補正モード時はわずかにだけ余裕を持たせる
  const lengthRatio = settings.timingMode === "fixed" ? 0 : Math.min(0.45, measuredWidth / Math.max(300, stageW * 2.2));
  const durationSec = baseDuration * (1 + lengthRatio);
  const totalDistance = stageW + measuredWidth;
  const speedPxPerSec = totalDistance / durationSec;

  const nowMs = performance.now();
  const laneIdx = pickDanmakuLane(measuredWidth, speedPxPerSec, nowMs);
  const topPx = Math.round(laneIdx * fontSize * lhMult);

  // レーン占有時間：尾部が右端から完全に抜ける＋安全マージン
  const minGapPx = Math.max(36, fontSize * 1.4);
  const tailClearSec = (measuredWidth + minGapPx) / Math.max(40, speedPxPerSec);
  const lane = danmakuLanes[laneIdx] || { freeAt: 0, lastSpeed: 0, lastWidth: 0 };
  lane.freeAt = nowMs + tailClearSec * 1000;
  lane.lastSpeed = speedPxPerSec;
  lane.lastWidth = measuredWidth;
  danmakuLanes[laneIdx] = lane;

  el.style.top = `${topPx}px`;
  el.style.visibility = "visible";

  const item = {
    el,
    x: stageW,
    width: measuredWidth,
    speedPxPerSec,
    easing: (settings.easing === "curve" || settings.easing === "exitFast") ? settings.easing : "linear",
    createdAt: nowMs,
    maxLifeMs: Math.ceil((durationSec + 4) * 1000)
  };
  activeDanmakuItems.add(item);
  ensureDanmakuLoop();
}

// ===== 匿名IRC接続 =====
function disconnectIRC() {
  ircConnected = false;
  if (ircSocket) {
    try { ircSocket.close(); } catch {}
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
    for (const line of String(event.data).split("\r\n")) {
      if (!line) continue;
      if (line.startsWith("PING ")) { ws.send(line.replace("PING", "PONG")); continue; }
      if (line.includes(" PRIVMSG #")) {
        let tagsStr = "", rest = line;
        if (rest.startsWith("@")) {
          const sp = rest.indexOf(" ");
          if (sp !== -1) { tagsStr = rest.slice(1, sp); rest = rest.slice(sp + 1); }
        }
        const roomId = parseTagValue(tagsStr, "room-id");
        if (roomId && roomId !== currentRoomId) {
          currentRoomId = roomId;
          loadThirdPartyEmotes(roomId);
        }
        const displayName = parseTagValue(tagsStr, "display-name");
        const color = parseTagValue(tagsStr, "color");
        const idx = rest.indexOf(" PRIVMSG #");
        if (idx === -1) continue;
        const after = rest.slice(idx);
        const msgStart = after.indexOf(" :");
        if (msgStart !== -1) {
          spawnDanmaku(after.slice(msgStart + 2).trim(), parseEmotesTag(tagsStr), {
            username: displayName,
            color
          });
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

// ===== 詳細診断 =====
function diagnosticSafeCall(fn) { try { return fn(); } catch (e) { return { error: String(e && e.message || e) }; } }
function diagnosticJson(value) {
  try { return JSON.stringify(value, (k, v) => typeof v === "function" ? `[function ${v.name || "anonymous"}]` : v instanceof Error ? { name: v.name, message: v.message } : v, 2); } catch (e) { return String(value); }
}
function diagnosticMediaTypeSupport() {
  const video = document.createElement("video");
  const types = ['application/vnd.apple.mpegurl','application/x-mpegURL','video/mp4; codecs="avc1.42E01E"','video/mp4; codecs="avc1.64002A"','video/mp4; codecs="hvc1.1.6.L93.B0"','video/mp4; codecs="hev1.1.6.L93.B0"','video/mp4; codecs="vp09.00.10.08"','video/webm; codecs="vp9"','video/webm; codecs="av01.0.04M.08"','audio/mp4; codecs="mp4a.40.2"'];
  return Object.fromEntries(types.map(t => [t, diagnosticSafeCall(() => video.canPlayType(t))]));
}
async function diagnosticDecodeCapabilities() {
  if (!navigator.mediaCapabilities?.decodingInfo) return "MediaCapabilities.decodingInfo: 非対応";
  const configs = [
    { name:"H.264 1080p60", type:"file", video:{contentType:'video/mp4; codecs="avc1.64002A"', width:1920,height:1080,bitrate:6000000,framerate:60}},
    { name:"H.264 720p60", type:"file", video:{contentType:'video/mp4; codecs="avc1.4D4020"', width:1280,height:720,bitrate:3500000,framerate:60}},
    { name:"HEVC 1080p60", type:"file", video:{contentType:'video/mp4; codecs="hvc1.1.6.L93.B0"', width:1920,height:1080,bitrate:8000000,framerate:60}},
    { name:"VP9 1080p60", type:"file", video:{contentType:'video/webm; codecs="vp09.00.10.08"', width:1920,height:1080,bitrate:6000000,framerate:60}},
    { name:"AV1 1080p60", type:"file", video:{contentType:'video/mp4; codecs="av01.0.04M.08"', width:1920,height:1080,bitrate:6000000,framerate:60}}
  ];
  const out = {};
  for (const c of configs) {
    try { const r = await navigator.mediaCapabilities.decodingInfo(c); out[c.name] = { supported:r.supported, smooth:r.smooth, powerEfficient:r.powerEfficient }; }
    catch (e) { out[c.name] = { error:String(e.message || e) }; }
  }
  return out;
}
async function runAdvancedPlaybackDiagnostics() {
  if (!diagnosticsStatus || !diagnosticsOutput) return;
  runDiagnosticsBtn.disabled = true; copyDiagnosticsBtn.disabled = true;
  diagnosticsStatus.textContent = "診断中… 再生統計を複数回サンプリングしています。";
  const started = new Date(), nav = navigator;
  const sampleStats = [];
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
    await new Promise(r=>setTimeout(r,1200));
  }
  const report = {
    reportTitle:"Twitch Custom Player 詳細再生環境診断",
    app:{version:APP_VERSION,channel:currentChannel || null,parentOrigin:location.origin,startedAt:started.toISOString(),finishedAt:new Date().toISOString()},
    browser:{userAgent:nav.userAgent,platform:nav.platform,language:nav.language,hardwareConcurrency:nav.hardwareConcurrency,maxTouchPoints:nav.maxTouchPoints},
    display:{screen:{width:screen.width,height:screen.height},inner:{width:innerWidth,height:innerHeight},devicePixelRatio,orientation:screen.orientation?.type || "不明"},
    platformCapabilities:{hlsCanPlayType:diagnosticMediaTypeSupport(),mediaCapabilities:await diagnosticDecodeCapabilities()},
    twitchSDK:{loaded:!!window.Twitch,playerExists:!!twitchPlayer,ready:playerReady,samples:sampleStats}
  };
  latestDiagnosticsText = diagnosticJson(report);
  diagnosticsOutput.textContent = latestDiagnosticsText;
  diagnosticsStatus.textContent = "診断完了。";
  copyDiagnosticsBtn.disabled = false; runDiagnosticsBtn.disabled = false;
}
async function copyAdvancedDiagnostics() {
  if (!latestDiagnosticsText) return;
  try { await navigator.clipboard.writeText(latestDiagnosticsText); diagnosticsStatus.textContent = "診断結果をコピーしました。"; }
  catch { diagnosticsStatus.textContent = "自動コピーできません。結果欄を長押ししてコピーしてください。"; }
}

function showSettingsView(viewName) {
  viewMain.hidden = viewName !== "main";
  viewQuality.hidden = viewName !== "quality";
  viewStats.hidden = viewName !== "stats";
  viewDanmaku.hidden = viewName !== "danmaku";
  viewDiagnostics.hidden = viewName !== "diagnostics";
  settingsBackBtn.hidden = viewName === "main";
  if (viewName === "main") { settingsTitle.textContent = "設定"; refreshQualitySummary(); syncSettingsUI(); syncStatsUI(); }
  else if (viewName === "quality") { settingsTitle.textContent = "画質選択"; renderQualityList(); }
  else if (viewName === "stats") { settingsTitle.textContent = "情報オーバーレイ"; syncStatsUI(); }
  else if (viewName === "danmaku") { settingsTitle.textContent = "弾幕設定"; }
  else if (viewName === "diagnostics") { settingsTitle.textContent = "詳細な再生環境診断"; }
}

function openSettingsModal(initialView = "main") {
  closeFollowingSwitcher();
  syncSettingsUI(); syncStatsUI(); refreshQualitySummary(); showSettingsView(initialView);
  if (isLandscape && landscapeOverlay && settingsModal.parentElement !== landscapeOverlay) {
    landscapeOverlay.appendChild(settingsModal);
  } else if (!isLandscape && settingsModal.parentElement !== document.body) {
    document.body.appendChild(settingsModal);
  }
  settingsModal.classList.remove("is-landscape");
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
  if (!settingsModal.hidden) settingsModal.classList.toggle("is-landscape", !osIsLandscape);
  recalcDanmakuMetrics();
}

function enterLandscape() {
  const channel = normalizeChannel(currentChannel || input.value);
  isLandscape = true;
  landscapeSlot.appendChild(playerContainer);
  landscapeOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  syncOrientationMode();
  syncAddonVisibility();
  recalcDanmakuMetrics();
  showOverlayControls(true);

  if (channel) {
    if (channel !== currentChannel) loadChannel(channel);
    else if (settings.enabled && !ircConnected) connectIRC(channel, { showStatus: false });
  } else setStatus("全画面中（チャンネル未指定：弾幕テストは可能）");
}

function exitLandscape() {
  isLandscape = false;
  closeFollowingSwitcher();
  settingsModal.classList.remove("is-landscape");
  landscapeOverlay.classList.remove("is-os-landscape");
  playerWrap.appendChild(playerContainer);
  landscapeOverlay.hidden = true;
  document.body.style.overflow = "";
  clearAllDanmaku();
  disconnectIRC();
  syncAddonVisibility();
  showOverlayControls(false);
}

window.addEventListener("orientationchange", syncOrientationMode);
window.addEventListener("resize", () => { syncOrientationMode(); recalcDanmakuMetrics(); });

function findBestVideoForPip() {
  const candidates = [];
  if (playerBox) candidates.push(...playerBox.querySelectorAll("video"));
  for (const frame of (playerBox ? Array.from(playerBox.querySelectorAll("iframe")) : [])) {
    try { if (frame.contentDocument) candidates.push(...frame.contentDocument.querySelectorAll("video")); } catch {}
  }
  return candidates.find((v) => typeof v.requestPictureInPicture === "function") || null;
}
function syncPipButtonState() {
  if (hudPipBtn) hudPipBtn.classList.toggle("is-pip-active", Boolean(document.pictureInPictureElement));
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
    setStatus("iOS Safari / 埋め込み制限により外部ボタンからは直接PiPを開けません");
    if (!isLandscape) enterLandscape();
  } catch {
    setStatus("この環境では外部ボタンからPiPを起動できません");
  } finally { syncPipButtonState(); }
}
document.addEventListener("enterpictureinpicture", syncPipButtonState);
document.addEventListener("leavepictureinpicture", syncPipButtonState);

function dismissPairingPrompts() {
  document.querySelectorAll('[class*="pairing"], [id*="pairing"]').forEach((el) => {
    if (el?.style) { el.style.display = "none"; el.setAttribute("hidden", ""); }
  });
}
["scroll", "touchmove", "resize", "orientationchange"].forEach((ev) => window.addEventListener(ev, dismissPairingPrompts, { passive: true }));
document.addEventListener("DOMContentLoaded", dismissPairingPrompts);

function isEditableTarget(target) { return Boolean(target && target.closest("input, textarea, select")); }
document.addEventListener("contextmenu", (e) => { if (!isEditableTarget(e.target)) e.preventDefault(); });
document.addEventListener("selectstart", (e) => { if (!isEditableTarget(e.target)) e.preventDefault(); });
document.addEventListener("touchstart", (e) => {
  if (isLandscape && e.touches.length > 1) { e.preventDefault(); return; }
  if (e.touches.length <= 1 && !isEditableTarget(e.target)) window.getSelection?.()?.removeAllRanges?.();
}, { passive: false });
document.addEventListener("touchmove", (e) => {
  if (!isLandscape) return;
  if (e.target?.closest("#settings-modal .settings-view, #following-switcher-list")) return;
  if (e.touches.length > 1 || !e.target.closest("#player-container")) e.preventDefault();
}, { passive: false });
["gesturestart", "gesturechange", "gestureend"].forEach((evtName) => document.addEventListener(evtName, (e) => { if (isLandscape) e.preventDefault(); }, { passive: false }));

landscapeOverlay.addEventListener("click", (e) => {
  if (!isLandscape) return;
  if (e.target.closest("#right-control-stack, #following-switcher-popover, #settings-modal, #player-container")) return;
  toggleOverlayControls();
});

form.addEventListener("submit", (e) => { e.preventDefault(); loadChannel(input.value); });

hudFullscreenBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (isLandscape) exitLandscape(); else enterLandscape();
});

if (hudSwitchBtn) hudSwitchBtn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); toggleFollowingSwitcher(); });
if (followingSwitcherPopover) followingSwitcherPopover.addEventListener("click", (e) => { e.stopPropagation(); });
if (switcherRefreshBtn) switcherRefreshBtn.addEventListener("click", (e) => { e.stopPropagation(); renderFollowingSwitcher({ force: true }); });

if (hudPipBtn) {
  hudPipBtn.classList.add("is-pip-btn");
  hudPipBtn.addEventListener("click", (e) => { e.stopPropagation(); togglePictureInPicture(); showOverlayControls(true); });
}

hudDanmakuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  settings.enabled = !settings.enabled;
  safeStorageSet(STORAGE_KEY, JSON.stringify(settings));
  syncSettingsUI();
  updateStatsOverlay();
  if (!settings.enabled) {
    clearAllDanmaku();
    disconnectIRC();
    setStatus("弾幕をOFFにしました");
  } else if (isLandscape && currentChannel) {
    connectIRC(currentChannel);
    spawnDanmaku("弾幕ON（チャット接続中）", [], { username: "System", bypassLimit: true });
  } else setStatus("弾幕をONにしました");
  showOverlayControls(true);
});

hudMoreBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  openSettingsModal("main");
});

const reloadStreamBtn = document.getElementById("reload-stream-btn");
if (reloadStreamBtn) {
  reloadStreamBtn.addEventListener("click", () => {
    closeSettingsModal();
    if (currentChannel) loadChannel(currentChannel, { forceReload: true });
    else setStatus("再接続するチャンネルが選択されていません");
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

saveSettingsBtn.addEventListener("click", () => { saveSettings(); showSettingsView("main"); });
if (clearDanmakuBtn) clearDanmakuBtn.addEventListener("click", () => { clearAllDanmaku(); setStatus("弾幕を消去しました"); });

testDanmakuBtn.addEventListener("click", () => {
  saveSettings();
  if (!isLandscape) { alert("全画面（右上の⛶）にすると弾幕が流れます！"); return; }
  spawnDanmaku("テスト弾幕 Kappa いい感じ！長文テストもしっかり速度補正されるよ！", [{ id: "25", start: 6, end: 10 }], { username: "TCP", color: "#bf94ff", bypassLimit: true });
});

// オーバーレイ設定の即時反映
Object.values(statInputs).forEach((el) => {
  if (!el) return;
  el.addEventListener("change", saveStatsSettings);
  if (el.type === "range") {
    el.addEventListener("input", () => {
      valStatFontSize.textContent = statInputs.fontSize.value;
      valStatBgOpacity.textContent = statInputs.bgOpacity.value;
      valStatTextOpacity.textContent = statInputs.textOpacity.value;
      saveStatsSettings();
    });
  }
});

// 弾幕スライダー数値即時表示
[
  [optSpeed, valSpeed, (v) => v],
  [optLineHeight, valLineHeight, (v) => Number(v).toFixed(2)],
  [optSize, valSize, (v) => v],
  [optOpacity, valOpacity, (v) => v],
  [optStrokeWidth, valStrokeWidth, (v) => Number(v).toFixed(1)],
  [optEmoteScale, valEmoteScale, (v) => Number(v).toFixed(2)],
  [optMaxChars, valMaxChars, (v) => v]
].forEach(([el, label, fmt]) => {
  if (el && label) el.addEventListener("input", () => { label.textContent = fmt(el.value); });
});

navHomeBtn.addEventListener("click", () => switchPage("home"));
navBrowseBtn.addEventListener("click", () => switchPage("browse"));
homeTabFollowing.addEventListener("click", () => switchHomeSubtab("following"));
homeTabLive.addEventListener("click", () => switchHomeSubtab("live"));
browseTabCategories.addEventListener("click", () => switchBrowseSubtab("categories"));
browseTabChannels.addEventListener("click", () => switchBrowseSubtab("channels"));

browseSearchForm.addEventListener("submit", (e) => { e.preventDefault(); performBrowseSearch(browseSearchInput.value); });
browseSearchInput.addEventListener("input", () => { browseSearchClear.hidden = !browseSearchInput.value; });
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
if (appVersionBadge) appVersionBadge.textContent = APP_VERSION;

extractTokenFromHash();
if (!accessToken) accessToken = safeStorageGet(TOKEN_STORAGE_KEY) || "";
syncAuthUI();
syncSettingsUI();
syncStatsUI();
syncAddonVisibility();
recalcDanmakuMetrics();
startStatsLoop();
showOverlayControls(false);
renderHomeData();
switchPage("home");
