const PARENT_DOMAIN = window.location.hostname || "kachandesu15gou.github.io";
const STORAGE_KEY = "tcp_danmaku_settings_v94";
const STATS_STORAGE_KEY = "tcp_stats_overlay_v94";
const TOKEN_STORAGE_KEY = "tcp_twitch_access_token_v1";
const FAV_STORAGE_KEY = "tcp_favorite_channels_v1";

const TWITCH_CLIENT_ID = "u1w57idqri3j2q88bdkgo0tp4qwsg6";
const APP_VERSION = "v9.7.32";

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
const viewChannel = document.getElementById("view-channel");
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
const liveToastContainer = document.getElementById("live-toast-container");

const chatFrame = document.getElementById("twitch-chat");
const chatPlaceholder = document.getElementById("chat-placeholder");

const landscapeOverlay = document.getElementById("landscape-overlay");
const landscapeStage = document.getElementById("landscape-stage");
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
const switcherCloseBtn = document.getElementById("switcher-close-btn");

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
const optOverlapMode = document.getElementById("opt-overlap-mode");
const valCalcLanes = document.getElementById("val-calc-lanes");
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
let playbackMode = "live"; // "live" | "vod"
let currentVideoId = "";
let currentVideoTitle = "";
let currentChannel = "";
let currentRoomId = "";
let isLandscape = false;
let controlsVisible = true;
let addonAutoHideTimer = null;
let ircSocket = null;
let ircConnected = false;
let statsIntervalId = null;
let lastPageBeforePlayer = "home";

const channelBackBtn = document.getElementById("channel-back-btn");
const channelHeaderTitle = document.getElementById("channel-header-title");
const channelFavBtn = document.getElementById("channel-fav-btn");
const channelAvatarImg = document.getElementById("channel-avatar-img");
const channelAvatarFallback = document.getElementById("channel-avatar-fallback");
const channelDisplayName = document.getElementById("channel-display-name");
const channelStatusLine = document.getElementById("channel-status-line");
const channelHomeHero = document.getElementById("channel-home-hero");
const channelHomeRecentWrap = document.getElementById("channel-home-recent-wrap");
const channelHomeRecentList = document.getElementById("channel-home-recent-list");
const channelHomeNote = document.getElementById("channel-home-note");
const channelFollowers = document.getElementById("channel-followers");
const channelBio = document.getElementById("channel-bio");
const channelOpenPlayerBtn = document.getElementById("channel-open-player-btn");
const channelExternalLink = document.getElementById("channel-external-link");
const channelLiveBanner = document.getElementById("channel-live-banner");
const channelLiveTitle = document.getElementById("channel-live-title");
const channelLiveMeta = document.getElementById("channel-live-meta");
const channelTabHome = document.getElementById("channel-tab-home");
const channelTabVideos = document.getElementById("channel-tab-videos");
const channelTabClips = document.getElementById("channel-tab-clips");
const channelPanelHome = document.getElementById("channel-panel-home");
const channelPanelVideos = document.getElementById("channel-panel-videos");
const channelPanelClips = document.getElementById("channel-panel-clips");
const channelVideosList = document.getElementById("channel-videos-list");
const channelVideosEmpty = document.getElementById("channel-videos-empty");
const channelVideosMoreBtn = document.getElementById("channel-videos-more-btn");
const channelClipsList = document.getElementById("channel-clips-list");
const channelClipsEmpty = document.getElementById("channel-clips-empty");
const channelClipsMoreBtn = document.getElementById("channel-clips-more-btn");

let activeChannelVideosCursor = null;
let activeChannelClipsCursor = null;
let isLoadingMoreVideos = false;
let isLoadingMoreClips = false;

let lastPageBeforeChannel = "home";
let activeChannelLogin = "";
let activeChannelInfo = null;
let activeChannelStream = null;


let lastValidFps = null;
let lastValidLatency = null;
let thirdPartyEmotes = new Map();
let thirdPartyLoadedRoomId = "";

let accessToken = "";
let currentUser = null;
let favoriteChannels = [];
let followingLiveCache = [];
let switcherOpen = false;

// 配信開始通知ポーリング用
let knownLiveStreamIds = new Set();
let livePollInitialized = false;
let livePollIntervalId = null;
const LIVE_POLL_INTERVAL_MS = 60000;

const defaultSettings = {
  enabled: true, showUsername: false, timingMode: "length", easing: "linear",
  speed: 7, density: 3, lineHeight: 1.25, size: 24, fontWeight: "700", fontFamily: "system",
  opacity: 85, textColor: "#ffffff", shadow: true, stroke: false, strokeWidth: 1.5,
  strokeColor: "#000000", thirdPartyEmotes: true, emoteScale: 1.15, maxChars: 0,
  clearOnSwitch: true, overlapMode: "drop", ngWords: ""
};

const defaultStatsSettings = {
  enabled: false, hideNa: true, align: "center", vpos: "top", fontSize: 12,
  bgOpacity: 62, textOpacity: 100, fontFamily: "system", border: true, blur: true,
  wrap: false, channel: true, quality: true, danmaku: false, irc: true, clock: true,
  fps: false, latency: false, buffer: false, skipped: false, bitrate: false, resolution: false
};

function safeStorageGet(k) { try { return window.localStorage.getItem(k); } catch { return null; } }
function safeStorageSet(k, v) { try { window.localStorage.setItem(k, v); } catch {} }
function safeStorageRemove(k) { try { window.localStorage.removeItem(k); } catch {} }

function loadSettings() {
  try { const r = safeStorageGet(STORAGE_KEY); return r ? { ...defaultSettings, ...JSON.parse(r) } : { ...defaultSettings }; }
  catch { return { ...defaultSettings }; }
}
function loadStatsSettings() {
  try { const r = safeStorageGet(STATS_STORAGE_KEY); return r ? { ...defaultStatsSettings, ...JSON.parse(r) } : { ...defaultStatsSettings }; }
  catch { return { ...defaultStatsSettings }; }
}
function loadFavorites() {
  try { const r = safeStorageGet(FAV_STORAGE_KEY); const p = r ? JSON.parse(r) : []; return Array.isArray(p) ? p : []; }
  catch { return []; }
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
  return n >= 10000 ? `${(n / 10000).toFixed(1)}万` : n.toLocaleString("ja-JP");
}
function buildThumbnailUrl(tpl, width = 320, height = 180) {
  return tpl ? tpl.replace("{width}", String(width)).replace("{height}", String(height)) : "";
}
function extractTokenFromHash() {
  const hash = window.location.hash;
  if (!hash || !hash.includes("access_token=")) return;
  const token = new URLSearchParams(hash.slice(1)).get("access_token");
  if (token) {
    accessToken = token;
    safeStorageSet(TOKEN_STORAGE_KEY, token);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}
function startTwitchLogin() {
  if (!isConfiguredClientId()) { alert("app.js の TWITCH_CLIENT_ID を設定してください。"); return; }
  window.location.href = `https://id.twitch.tv/oauth2/authorize?client_id=${encodeURIComponent(TWITCH_CLIENT_ID)}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=token&scope=${encodeURIComponent(OAUTH_SCOPES)}`;
}
function logoutTwitch() {
  accessToken = ""; currentUser = null; followingLiveCache = [];
  knownLiveStreamIds.clear(); livePollInitialized = false;
  if (livePollIntervalId) { clearInterval(livePollIntervalId); livePollIntervalId = null; }
  safeStorageRemove(TOKEN_STORAGE_KEY); syncAuthUI(); renderHomeData();
}
function syncAuthUI() {
  const loggedIn = Boolean(accessToken && isConfiguredClientId());
  loginBtn.hidden = loggedIn; logoutBtn.hidden = !loggedIn; homeLoginPrompt.hidden = loggedIn;
}
async function twitchApiFetch(path) {
  if (!accessToken || !isConfiguredClientId()) return null;
  try {
    const res = await fetch(`https://api.twitch.tv/helix/${path}`, {
      headers: { "Client-ID": TWITCH_CLIENT_ID, "Authorization": `Bearer ${accessToken}` }
    });
    if (res.status === 401) { logoutTwitch(); return null; }
    return res.ok ? await res.json() : null;
  } catch { return null; }
}

// ===== 配信開始通知トースト表示 =====
function showLiveNotificationToast(stream) {
  if (!liveToastContainer || !stream) return;
  const login = normalizeChannel(stream.user_login || stream.user_name);
  if (!login) return;

  const toast = document.createElement("button");
  toast.type = "button";
  toast.className = "live-toast";

  if (stream.profile_image_url) {
    const av = document.createElement("img");
    av.className = "live-toast-avatar";
    av.src = stream.profile_image_url;
    av.alt = "";
    toast.appendChild(av);
  } else {
    const avFallback = document.createElement("div");
    avFallback.className = "live-toast-avatar-fallback";
    avFallback.textContent = (stream.user_name || login).slice(0, 1).toUpperCase();
    toast.appendChild(avFallback);
  }

  const body = document.createElement("div");
  body.className = "live-toast-body";
  const head = document.createElement("div");
  head.className = "live-toast-head";
  head.innerHTML = `<span class="live-toast-dot"></span><span>配信開始！</span>`;
  const nameEl = document.createElement("div");
  nameEl.className = "live-toast-name";
  nameEl.textContent = stream.user_name || login;
  const titleEl = document.createElement("div");
  titleEl.className = "live-toast-title";
  titleEl.textContent = stream.title || stream.game_name || "ライブ配信中";
  body.appendChild(head);
  body.appendChild(nameEl);
  body.appendChild(titleEl);
  toast.appendChild(body);

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    toast.classList.remove("is-show");
    toast.classList.add("is-hide");
    setTimeout(() => { toast.remove(); }, 280);
  };

  toast.addEventListener("click", (e) => {
    e.stopPropagation();
    dismiss();
    switchChannelSeamless(login, {
      displayName: stream.user_name || login,
      subText: `${formatViewerCount(stream.viewer_count)}人視聴中${stream.game_name ? "・" + stream.game_name : ""}`
    });
  });

  liveToastContainer.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add("is-show");
    });
  });

  setTimeout(dismiss, 7000);
}

async function checkFollowingLiveUpdates() {
  if (!accessToken || !isConfiguredClientId()) return;
  const list = await fetchFollowingLiveStreams({ force: true });
  const currentIds = new Set(list.map((s) => s.id).filter(Boolean));
  if (!livePollInitialized) {
    knownLiveStreamIds = currentIds;
    livePollInitialized = true;
    return;
  }
  const newlyStarted = list.filter((s) => s.id && !knownLiveStreamIds.has(s.id));
  knownLiveStreamIds = currentIds;
  newlyStarted.forEach((s) => showLiveNotificationToast(s));
}

function startFollowingLivePolling() {
  if (livePollIntervalId) clearInterval(livePollIntervalId);
  if (!accessToken || !isConfiguredClientId()) return;
  livePollIntervalId = setInterval(() => {
    checkFollowingLiveUpdates();
  }, LIVE_POLL_INTERVAL_MS);
}

function createStreamCard(stream) {
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "stream-card";
  const thumbWrap = document.createElement("div"); thumbWrap.className = "stream-thumb-wrap";
  if (stream.thumbnail_url) {
    const img = document.createElement("img"); img.className = "stream-thumb";
    img.src = buildThumbnailUrl(stream.thumbnail_url, 320, 180); img.alt = stream.title || stream.user_name || ""; img.loading = "lazy";
    thumbWrap.appendChild(img);
  }
  const badge = document.createElement("div"); badge.className = "viewer-badge";
  badge.innerHTML = `<span class="viewer-dot"></span>${formatViewerCount(stream.viewer_count)}`;
  thumbWrap.appendChild(badge);
  const meta = document.createElement("div"); meta.className = "stream-meta";
  const userRow = document.createElement("div"); userRow.className = "stream-user-row";
  const loginName = normalizeChannel(stream.user_login || stream.user_name);
  const displayName = stream.user_name || stream.user_login || "";
  const userLink = document.createElement("button");
  userLink.type = "button";
  userLink.className = "stream-user-link";
  if (stream.profile_image_url) {
    const av = document.createElement("img");
    av.className = "stream-user-avatar";
    av.src = stream.profile_image_url;
    av.alt = "";
    av.loading = "lazy";
    av.addEventListener("error", () => {
      const fb = document.createElement("span");
      fb.className = "stream-user-avatar-fallback";
      fb.textContent = displayName.slice(0, 1).toUpperCase();
      av.replaceWith(fb);
    });
    userLink.appendChild(av);
  } else {
    const fb = document.createElement("span");
    fb.className = "stream-user-avatar-fallback";
    fb.textContent = displayName.slice(0, 1).toUpperCase();
    userLink.appendChild(fb);
  }
  const userName = document.createElement("span");
  userName.className = "stream-user-name";
  userName.textContent = displayName;
  userLink.appendChild(userName);
  userLink.addEventListener("click", (e) => {
    e.stopPropagation();
    openChannelPage(loginName, { displayName, thumbnail: stream.profile_image_url || "" });
  });
  userRow.appendChild(userLink);
  const title = document.createElement("div"); title.className = "stream-title"; title.textContent = stream.title || "ライブ配信中";
  const game = document.createElement("div"); game.className = "stream-game"; game.textContent = stream.game_name || "";
  meta.appendChild(userRow); meta.appendChild(title); if (stream.game_name) meta.appendChild(game);
  if (Array.isArray(stream.tags) && stream.tags.length > 0) {
    const tagRow = document.createElement("div"); tagRow.className = "tag-row";
    stream.tags.slice(0, 2).forEach((t) => { const pill = document.createElement("span"); pill.className = "tag-pill"; pill.textContent = t; tagRow.appendChild(pill); });
    meta.appendChild(tagRow);
  }
  btn.appendChild(thumbWrap); btn.appendChild(meta);
  btn.addEventListener("click", () => openPlayerScreen(stream.user_login || stream.user_name, {
    displayName: stream.user_name || stream.user_login,
    subText: `${formatViewerCount(stream.viewer_count)}人視聴中${stream.game_name ? "・" + stream.game_name : ""}`,
    autoLandscape: false
  }));
  return btn;
}

function createQuickChannelCard(loginName, noteText = "タップして再生") {
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "stream-card";
  const thumbWrap = document.createElement("div"); thumbWrap.className = "stream-thumb-wrap";
  const img = document.createElement("img"); img.className = "stream-thumb";
  img.src = `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(loginName)}-320x180.jpg`; img.alt = loginName; img.loading = "lazy";
  const fallback = document.createElement("div"); fallback.className = "stream-thumb-fallback"; fallback.hidden = true;
  fallback.innerHTML = `<span>LIVE</span><span class="stream-thumb-fallback-sub">${loginName}</span>`;
  img.addEventListener("error", () => { img.hidden = true; fallback.hidden = false; });
  thumbWrap.appendChild(img); thumbWrap.appendChild(fallback);
  const meta = document.createElement("div"); meta.className = "stream-meta";
  const userRow = document.createElement("div"); userRow.className = "stream-user-row"; userRow.textContent = loginName;
  const sub = document.createElement("div"); sub.className = "stream-game"; sub.textContent = noteText;
  const pills = document.createElement("div"); pills.className = "stream-meta-badges";
  pills.innerHTML = `<span class="stream-meta-pill">日本語</span><span class="stream-meta-pill">横画面対応</span>`;
  meta.appendChild(userRow); meta.appendChild(sub); meta.appendChild(pills);
  btn.appendChild(thumbWrap); btn.appendChild(meta);
  btn.addEventListener("click", () => openPlayerScreen(loginName, { displayName: loginName, subText: "Twitch Custom Player", autoLandscape: false }));
  return btn;
}

async function attachAvatarsToStreams(streams) {
  if (!Array.isArray(streams) || streams.length === 0) return streams;
  const need = streams.filter((s) => s.user_id && !s.profile_image_url);
  if (need.length === 0) return streams;
  const uniqueIds = Array.from(new Set(need.map((s) => s.user_id))).slice(0, 100);
  const query = uniqueIds.map((id) => `id=${encodeURIComponent(id)}`).join("&");
  const usersRes = await twitchApiFetch(`users?${query}`);
  const avatarMap = new Map((usersRes?.data || []).map((u) => [u.id, u.profile_image_url]));
  streams.forEach((s) => {
    if (!s.profile_image_url && avatarMap.has(s.user_id)) {
      s.profile_image_url = avatarMap.get(s.user_id);
    }
  });
  return streams;
}

async function renderHomeData() {
  followingLiveList.innerHTML = ""; liveStreamsList.innerHTML = "";
  if (!accessToken || !isConfiguredClientId()) {
    followingEmptyMsg.hidden = false;
    followingEmptyMsg.textContent = favoriteChannels.length > 0 ? "ログインするとライブ状況が自動表示されます（下はローカルお気に入り）。" : "ログインするか、お気に入りを追加してください。";
    if (favoriteChannels.length > 0) favoriteChannels.forEach((ch) => followingLiveList.appendChild(createQuickChannelCard(ch, "お気に入り（タップで再生）")));
    else [{ login: "fps_shaka", note: "人気配信サンプル・FPS/雑談" }, { login: "stylishnoob4", note: "人気配信サンプル・ゲーム/雑談" }, { login: "valorant_jpn", note: "公式/イベントサンプル" }]
      .forEach((c) => followingLiveList.appendChild(createQuickChannelCard(c.login, c.note)));
    liveEmptyMsg.hidden = false; liveEmptyMsg.textContent = "ログイン後に現在ライブ中のおすすめ配信が表示されます。";
    return;
  }
  if (!currentUser) { const me = await twitchApiFetch("users"); currentUser = me?.data?.[0] || null; }
  if (currentUser?.id) {
    const [list, followedAll] = await Promise.all([
      fetchFollowingLiveStreams({ force: true }),
      fetchAllFollowedChannels(currentUser.id)
    ]);
    knownLiveStreamIds = new Set(list.map((s) => s.id).filter(Boolean));
    livePollInitialized = true;
    startFollowingLivePolling();
    followingEmptyMsg.hidden = list.length > 0; followingEmptyMsg.textContent = "現在ライブ配信中のフォローチャンネルはありません。";
    list.forEach((s) => followingLiveList.appendChild(createStreamCard(s)));
    renderFollowingAllList(followedAll, list);
  }
  const live = await twitchApiFetch("streams?first=25&language=ja");
  const liveList = await attachAvatarsToStreams(live?.data || []);
  liveEmptyMsg.hidden = liveList.length > 0;
  liveList.forEach((s) => liveStreamsList.appendChild(createStreamCard(s)));
}

async function renderBrowseData() {
  categoriesGrid.innerHTML = ""; browseChannelsList.innerHTML = "";
  if (!accessToken || !isConfiguredClientId()) {
    categoriesEmptyMsg.hidden = false; categoriesEmptyMsg.textContent = "ログインするとカテゴリー一覧が表示されます。";
    browseChannelsEmptyMsg.hidden = false; browseChannelsEmptyMsg.textContent = "ログインするとライブ配信中のチャンネル一覧が表示されます。";
    return;
  }
  const topGames = await twitchApiFetch("games/top?first=18");
  const games = topGames?.data || [];
  categoriesEmptyMsg.hidden = games.length > 0;
  games.forEach((g) => {
    const card = document.createElement("button"); card.type = "button"; card.className = "category-card";
    const boxImg = document.createElement("img"); boxImg.className = "category-boxart";
    boxImg.src = buildThumbnailUrl(g.box_art_url, 180, 240); boxImg.alt = g.name || ""; boxImg.loading = "lazy";
    const catName = document.createElement("div"); catName.className = "category-name"; catName.textContent = g.name || "";
    card.append(boxImg, catName);
    card.addEventListener("click", () => { switchBrowseSubtab("channels"); loadStreamsByGame(g.id); });
    categoriesGrid.appendChild(card);
  });
  const live = await twitchApiFetch("streams?first=25&language=ja");
  const liveList = await attachAvatarsToStreams(live?.data || []);
  browseChannelsEmptyMsg.hidden = liveList.length > 0;
  liveList.forEach((s) => browseChannelsList.appendChild(createStreamCard(s)));
}

async function loadStreamsByGame(gameId) {
  browseChannelsList.innerHTML = "";
  const data = await twitchApiFetch(`streams?game_id=${encodeURIComponent(gameId)}&first=25`);
  const list = await attachAvatarsToStreams(data?.data || []);
  browseChannelsEmptyMsg.hidden = list.length > 0;
  list.forEach((s) => browseChannelsList.appendChild(createStreamCard(s)));
}

async function performBrowseSearch(rawQuery) {
  const q = String(rawQuery || "").trim();
  browseSearchClear.hidden = !q;
  if (!q) { browseSearchResultsWrap.hidden = true; return; }
  browseSearchResultsWrap.hidden = false; browseSearchList.innerHTML = "";
  const normalized = normalizeChannel(q);
  if (!accessToken || !isConfiguredClientId()) {
    browseSearchEmpty.hidden = true; browseSearchList.appendChild(createQuickChannelCard(normalized, "このチャンネルを再生")); return;
  }
  const res = await twitchApiFetch(`search/channels?query=${encodeURIComponent(q)}&live_only=false&first=25`);
  const list = (res?.data || []).slice().sort((a, b) => Number(Boolean(b.is_live)) - Number(Boolean(a.is_live)));
  if (!list.length) { browseSearchEmpty.hidden = false; browseSearchList.appendChild(createQuickChannelCard(normalized, "チャンネルページを開く")); return; }
  browseSearchEmpty.hidden = true;
  list.forEach((ch) => {
    const login = normalizeChannel(ch.broadcaster_login || ch.display_name);
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "stream-card";
    const thumbWrap = document.createElement("div"); thumbWrap.className = "stream-thumb-wrap";
    const img = document.createElement("img"); img.className = "stream-thumb";
    img.src = ch.thumbnail_url || `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(login)}-320x180.jpg`;
    img.alt = ch.display_name || login; img.loading = "lazy";
    thumbWrap.appendChild(img);
    if (ch.is_live) {
      const badge = document.createElement("div"); badge.className = "viewer-badge";
      badge.innerHTML = `<span class="viewer-dot"></span>LIVE`;
      thumbWrap.appendChild(badge);
    }
    const meta = document.createElement("div"); meta.className = "stream-meta";
    const row = document.createElement("div"); row.className = "stream-user-row";
    const nameSpan = document.createElement("span"); nameSpan.className = "stream-user-name"; nameSpan.textContent = ch.display_name || login;
    const pillSpan = document.createElement("span"); pillSpan.className = ch.is_live ? "status-pill-live" : "status-pill-offline"; pillSpan.textContent = ch.is_live ? "LIVE" : "オフライン";
    row.append(nameSpan, pillSpan);
    const title = document.createElement("div"); title.className = "stream-title"; title.textContent = ch.title || (ch.is_live ? "ライブ配信中" : "現在オフライン");
    const game = document.createElement("div"); game.className = "stream-game"; game.textContent = ch.game_name || "";
    meta.appendChild(row); meta.appendChild(title); if (ch.game_name) meta.appendChild(game);
    btn.appendChild(thumbWrap); btn.appendChild(meta);
    btn.addEventListener("click", () => openChannelPage(login, { displayName: ch.display_name || login, thumbnail: ch.thumbnail_url || "" }));
    browseSearchList.appendChild(btn);
  });
}

function switchPage(page) {
  viewHome.hidden = page !== "home"; viewBrowse.hidden = page !== "browse"; viewPlayer.hidden = page !== "player"; if (viewChannel) viewChannel.hidden = page !== "channel"; bottomNav.hidden = page === "player" || page === "channel";
  navHomeBtn.classList.toggle("is-active", page === "home"); navBrowseBtn.classList.toggle("is-active", page === "browse");
  if (page === "browse" && categoriesGrid.children.length === 0) renderBrowseData();
}
function switchHomeSubtab(tab) {
  const isF = tab === "following";
  homeTabFollowing.classList.toggle("is-active", isF); homeTabLive.classList.toggle("is-active", !isF);
  homeFollowingPanel.hidden = !isF; homeLivePanel.hidden = isF;
}
function switchBrowseSubtab(tab) {
  const isC = tab === "categories";
  browseTabCategories.classList.toggle("is-active", isC); browseTabChannels.classList.toggle("is-active", !isC);
  browseCategoriesPanel.hidden = !isC; browseChannelsPanel.hidden = isC;
}
function syncFavoriteButton() {
  const isFav = Boolean(currentChannel && favoriteChannels.includes(currentChannel));
  favoriteToggleBtn.textContent = isFav ? "♥" : "♡"; favoriteToggleBtn.classList.toggle("is-fav", isFav);
}
function toggleFavoriteChannel() {
  if (!currentChannel) return;
  favoriteChannels = favoriteChannels.includes(currentChannel) ? favoriteChannels.filter((c) => c !== currentChannel) : [...favoriteChannels, currentChannel];
  safeStorageSet(FAV_STORAGE_KEY, JSON.stringify(favoriteChannels)); syncFavoriteButton();
  if (!accessToken || !isConfiguredClientId()) renderHomeData();
}
function openPlayerScreen(channelRaw, meta = {}) {
  if (!viewHome.hidden) lastPageBeforePlayer = "home";
  else if (!viewBrowse.hidden) lastPageBeforePlayer = "browse";
  else if (viewChannel && !viewChannel.hidden) lastPageBeforePlayer = "channel";
  const ch = normalizeChannel(channelRaw); if (!ch) return;
  playbackMode = "live";
  if (viewPlayer) viewPlayer.classList.remove("is-vod");
  currentVideoId = "";
  currentVideoTitle = "";
  playerChannelName.textContent = meta.displayName || ch;
  playerChannelSub.textContent = meta.subText || "Twitch Custom Player";
  playerChannelAvatar.textContent = (meta.displayName || ch).slice(0, 1).toUpperCase();
  switchPage("player"); loadChannel(ch); syncFavoriteButton();
  if (meta.autoLandscape && !isLandscape) enterLandscape();
}

function normalizeVideoId(raw) {
  const s = String(raw || "").trim();
  const m = s.match(/(?:videos\/|^v?)(\d{6,})/i);
  return m ? m[1] : "";
}

function openVideoInPlayer(video, meta = {}) {
  if (!viewHome.hidden) lastPageBeforePlayer = "home";
  else if (!viewBrowse.hidden) lastPageBeforePlayer = "browse";
  else if (viewChannel && !viewChannel.hidden) lastPageBeforePlayer = "channel";
  const vid = normalizeVideoId(video?.id || video?.url);
  if (!vid) return;
  const ch = normalizeChannel(meta.channelLogin || video?.user_login || video?.user_name || activeChannelLogin || currentChannel);
  if (ch !== currentChannel) { currentRoomId = ""; thirdPartyLoadedRoomId = ""; thirdPartyEmotes = new Map(); }
  playbackMode = "vod";
  vodPlaybackPaused = null;
  vodClockLastApiSec = -1;
  vodClockLastApiAt = 0;
  if (viewPlayer) viewPlayer.classList.add("is-vod");
  currentVideoId = vid;
  currentVideoTitle = video?.title || `VOD ${vid}`;
  if (ch) currentChannel = ch;
  playerChannelName.textContent = meta.displayName || video?.user_name || ch || "アーカイブ";
  const subParts = ["VOD"];
  if (video?.duration) subParts.push(formatDurationText(video.duration));
  if (video?.created_at) subParts.push(formatRelativeTime(video.created_at));
  playerChannelSub.textContent = meta.subText || subParts.join("・");
  playerChannelAvatar.textContent = (meta.displayName || video?.user_name || ch || "V").slice(0, 1).toUpperCase();
  switchPage("player");
  loadVideo(vid, ch, currentVideoTitle, vodResumeSec(vid));
  syncFavoriteButton();
  if (meta.autoLandscape && !isLandscape) enterLandscape();
}
function backFromPlayer() {
  saveVodPosition();
  if (isLandscape) exitLandscape();
  channelLoadSeq += 1;
  stopVodReplayLoop();
  disconnectIRC();
  clearAllDanmaku();
  document.querySelectorAll("[data-vod-id]").forEach(c => { c.querySelector(".media-sub").textContent = c.dataset.base + vodProgressLabel(c.dataset.vodId); });
  if (twitchPlayer && typeof twitchPlayer.pause === "function") {
    try { twitchPlayer.pause(); } catch {}
  }
  destroyTwitchPlayerInstance();
  if (chatFrame) {
    activeChatChannel = "";
    try { chatFrame.src = "about:blank"; } catch {}
  }
  if (vodChatPanel) vodChatPanel.hidden = true;
  if (vodChatMessages) vodChatMessages.innerHTML = "";
  currentVideoId = "";
  currentVideoTitle = "";
  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = "none";
    } catch {}
  }
  switchPage(lastPageBeforePlayer || "home");
}

function saveSettings() {
  settings = {
    enabled: optEnabled.checked, showUsername: optShowUsername.checked, timingMode: optTimingMode.value,
    easing: optEasing.value, speed: Number(optSpeed.value), density: Number(optDensity.value),
    lineHeight: Number(optLineHeight.value), size: Number(optSize.value), fontWeight: optFontWeight.value,
    fontFamily: optFontFamily.value, opacity: Number(optOpacity.value), textColor: optTextColor.value,
    shadow: optShadow.checked, stroke: optStroke.checked, strokeWidth: Number(optStrokeWidth.value),
    strokeColor: optStrokeColor.value, thirdPartyEmotes: optThirdParty.checked, emoteScale: Number(optEmoteScale.value),
    maxChars: Number(optMaxChars.value), clearOnSwitch: optClearOnSwitch.checked,
    overlapMode: optOverlapMode ? optOverlapMode.value : "drop",
    ngWords: optNg.value.trim()
  };
  safeStorageSet(STORAGE_KEY, JSON.stringify(settings)); recalcDanmakuMetrics(); syncSettingsUI();
  if (!settings.enabled) clearAllDanmaku(); updateStatsOverlay();
}
function saveStatsSettings() {
  statsSettings = {
    enabled: statInputs.enabled.checked, hideNa: statInputs.hideNa.checked, align: statInputs.align.value,
    vpos: statInputs.vpos.value, fontSize: Number(statInputs.fontSize.value), bgOpacity: Number(statInputs.bgOpacity.value),
    textOpacity: Number(statInputs.textOpacity.value), fontFamily: statInputs.fontFamily.value,
    border: statInputs.border.checked, blur: statInputs.blur.checked, wrap: statInputs.wrap.checked,
    channel: statInputs.channel.checked, quality: statInputs.quality.checked, danmaku: statInputs.danmaku.checked,
    irc: statInputs.irc.checked, clock: statInputs.clock.checked, fps: statInputs.fps.checked,
    latency: statInputs.latency.checked, buffer: statInputs.buffer.checked, skipped: statInputs.skipped.checked,
    bitrate: statInputs.bitrate.checked, resolution: statInputs.resolution.checked
  };
  safeStorageSet(STATS_STORAGE_KEY, JSON.stringify(statsSettings)); syncStatsUI(); applyStatsStyle(); updateStatsOverlay();
}
function syncSettingsUI() {
  optEnabled.checked = settings.enabled; optShowUsername.checked = Boolean(settings.showUsername);
  optTimingMode.value = settings.timingMode || "length"; optEasing.value = settings.easing || "linear";
  optSpeed.value = settings.speed; optDensity.value = String(settings.density ?? 3); optLineHeight.value = settings.lineHeight ?? 1.25;
  optSize.value = settings.size; optFontWeight.value = String(settings.fontWeight || "700"); optFontFamily.value = settings.fontFamily || "system";
  optOpacity.value = settings.opacity; optTextColor.value = settings.textColor || "#ffffff"; optShadow.checked = Boolean(settings.shadow);
  optStroke.checked = Boolean(settings.stroke); optStrokeWidth.value = settings.strokeWidth ?? 1.5; optStrokeColor.value = settings.strokeColor || "#000000";
  optThirdParty.checked = Boolean(settings.thirdPartyEmotes); optEmoteScale.value = settings.emoteScale ?? 1.15;
  optMaxChars.value = settings.maxChars ?? 0; optClearOnSwitch.checked = settings.clearOnSwitch !== false; optNg.value = settings.ngWords || "";
  valSpeed.textContent = settings.speed; valLineHeight.textContent = Number(settings.lineHeight ?? 1.25).toFixed(2);
  valSize.textContent = settings.size; valOpacity.textContent = settings.opacity; valStrokeWidth.textContent = Number(settings.strokeWidth ?? 1.5).toFixed(1);
  valEmoteScale.textContent = Number(settings.emoteScale ?? 1.15).toFixed(2); valMaxChars.textContent = settings.maxChars ?? 0;
  if (optOverlapMode) optOverlapMode.value = settings.overlapMode || "drop";
  if (typeof updateCalcLanesDisplay === "function") updateCalcLanesDisplay();
  summaryDanmaku.textContent = settings.enabled ? "ON" : "OFF"; hudDanmakuBtn.classList.toggle("is-active", settings.enabled);
  if (typeof syncCustomSelectLabels === "function") syncCustomSelectLabels();
}
function syncStatsUI() {
  statInputs.enabled.checked = Boolean(statsSettings.enabled); statInputs.hideNa.checked = Boolean(statsSettings.hideNa);
  statInputs.align.value = statsSettings.align || "center"; statInputs.vpos.value = statsSettings.vpos || "top";
  statInputs.fontSize.value = statsSettings.fontSize ?? 12; statInputs.bgOpacity.value = statsSettings.bgOpacity ?? 62;
  statInputs.textOpacity.value = statsSettings.textOpacity ?? 100; statInputs.fontFamily.value = statsSettings.fontFamily || "system";
  statInputs.border.checked = statsSettings.border !== false; statInputs.blur.checked = statsSettings.blur !== false; statInputs.wrap.checked = Boolean(statsSettings.wrap);
  ["channel","quality","danmaku","irc","clock","fps","latency","buffer","skipped","bitrate","resolution"].forEach((k) => { if (statInputs[k]) statInputs[k].checked = Boolean(statsSettings[k]); });
  valStatFontSize.textContent = statsSettings.fontSize ?? 12; valStatBgOpacity.textContent = statsSettings.bgOpacity ?? 62; valStatTextOpacity.textContent = statsSettings.textOpacity ?? 100;
  summaryStats.textContent = statsSettings.enabled ? "ON" : "OFF"; applyStatsStyle(); statsOverlay.hidden = !statsSettings.enabled;
  if (typeof syncCustomSelectLabels === "function") syncCustomSelectLabels();
}
function applyStatsStyle() {
  statsOverlay.classList.remove("is-align-left", "is-align-center", "is-align-right");
  statsOverlay.classList.add(`is-align-${statsSettings.align || "center"}`);
  statsOverlay.classList.toggle("is-vpos-bottom", statsSettings.vpos === "bottom");
  statsOverlay.classList.toggle("is-wrap", Boolean(statsSettings.wrap));
  statsOverlay.classList.toggle("is-no-border", statsSettings.border === false);
  statsOverlay.classList.toggle("is-no-blur", statsSettings.blur === false);
  statsOverlay.style.backgroundColor = `rgba(18, 18, 22, ${Math.max(0, Math.min(1, Number(statsSettings.bgOpacity ?? 62) / 100))})`;
  statsOverlay.style.color = `rgba(255, 255, 255, ${Math.max(0.2, Math.min(1, Number(statsSettings.textOpacity ?? 100) / 100))})`;
  statsOverlay.style.fontSize = `${statsSettings.fontSize ?? 12}px`;
  statsOverlay.style.fontFamily = FONT_STACKS[statsSettings.fontFamily] || FONT_STACKS.system;
}
function escapeHtml(v) { return String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`); }
function setStatus(text) { if (statusMsg) statusMsg.textContent = text; }
function normalizeChannel(raw) {
  return String(raw || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?twitch\.tv\//, "").replace(/[/?#].*$/, "");
}
function updateStatsOverlay() {
  if (!statsSettings.enabled) { statsOverlay.hidden = true; return; }
  let stats = {}, quality = "auto";
  if (twitchPlayer && playerReady) {
    try { stats = twitchPlayer.getPlaybackStats?.() || {}; } catch {}
    try { quality = twitchPlayer.getQuality?.() || "auto"; } catch {}
  }
  const items = [];
  const push = (en, v) => { if (!en) return; const na = v === "--" || v == null || v === ""; if (na && statsSettings.hideNa) return; items.push(na ? "--" : v); };
  push(statsSettings.channel, playbackMode === "vod" ? `VOD:${currentChannel || currentVideoId}` : (currentChannel || "--"));
  push(statsSettings.quality, quality === "auto" ? "自動" : quality);
  if (playbackMode === "live") {
    push(statsSettings.danmaku, `弾幕:${settings.enabled ? "ON" : "OFF"}`);
    push(statsSettings.irc, `IRC:${ircConnected ? "接続" : "切断"}`);
  }
  if (statsSettings.clock) { const n = new Date(); items.push(`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`); }
  if (statsSettings.fps) { const f = Number(stats.fps); if (Number.isFinite(f) && f > 0 && f <= 240) lastValidFps = Math.round(f); push(true, lastValidFps !== null ? `${lastValidFps}fps` : "--"); }
  if (statsSettings.latency) { const l = Number(stats.hlsLatencyBroadcaster); if (Number.isFinite(l) && l >= 0 && l <= 120) lastValidLatency = l.toFixed(1); push(true, lastValidLatency !== null ? `遅延:${lastValidLatency}s` : "--"); }
  if (statsSettings.buffer) { const b = Number(stats.bufferSize); push(true, Number.isFinite(b) && b >= 0 && b <= 120 ? `buf:${b.toFixed(1)}s` : "--"); }
  if (statsSettings.skipped) { const s = Number(stats.skippedFrames); push(true, Number.isFinite(s) && s >= 0 ? `drop:${Math.round(s)}` : "--"); }
  if (statsSettings.bitrate) { const br = Number(stats.playbackRate); push(true, Number.isFinite(br) && br > 0 ? `${Math.round(br)}bps` : "--"); }
  if (statsSettings.resolution) { const r = typeof stats.videoResolution === "string" && stats.videoResolution.includes("x") ? stats.videoResolution : "--"; push(true, r); }
  if (!items.length) { statsOverlay.hidden = true; return; }
  statsOverlay.textContent = items.join("  |  "); statsOverlay.hidden = false;
}
function startStatsLoop() { if (statsIntervalId) clearInterval(statsIntervalId); statsIntervalId = setInterval(updateStatsOverlay, 1000); }

// ===== コントロール＆フォロー中スイッチャー =====
function closeFollowingSwitcher() {
  switcherOpen = false;
  if (followingSwitcherPopover) { followingSwitcherPopover.hidden = true; followingSwitcherPopover.classList.add("is-hidden"); }
}
function syncAddonVisibility() {
  playerContainer.classList.toggle("is-landscape", isLandscape);
  nativeAddonBar.hidden = !isLandscape;
  if (!isLandscape) { clearTimeout(addonAutoHideTimer); closeFollowingSwitcher(); controlsVisible = true; nativeAddonBar.classList.add("is-hidden"); hudFullscreenBtn.classList.remove("is-hidden"); }
}
function syncSkipBarControlVisibility() {
  const bar = document.getElementById("vod-skip-bar");
  if (!bar) return;
  const show = playbackMode === "vod" && vodOpts.skipOn && !viewPlayer.hidden;
  // 表示/非表示の本体はnativeAddonBarと同じコントロール状態に追従させる。
  // hidden属性で即時に消すと、弾幕・三点リーダーより先に消えて見えるため使わない。
  bar.hidden = !show;
  bar.classList.toggle("is-controls-hidden", isLandscape && !controlsVisible);
}
function hideOverlayControls() {
  if (!isLandscape) return; clearTimeout(addonAutoHideTimer); closeFollowingSwitcher();
  controlsVisible = false; nativeAddonBar.classList.add("is-hidden"); hudFullscreenBtn.classList.add("is-hidden");
  syncSkipBarControlVisibility();
}
function showOverlayControls(autoHide = true) {
  controlsVisible = true; hudFullscreenBtn.classList.remove("is-hidden");
  if (isLandscape) { nativeAddonBar.hidden = false; nativeAddonBar.classList.remove("is-hidden"); } else { nativeAddonBar.hidden = true; closeFollowingSwitcher(); }
  syncSkipBarControlVisibility();
  clearTimeout(addonAutoHideTimer);
  if (autoHide && isLandscape && !switcherOpen && settingsModal.hidden) {
    addonAutoHideTimer = setTimeout(() => { if (settingsModal.hidden && isLandscape && !switcherOpen) hideOverlayControls(); }, 3200);
  }
}
function toggleOverlayControls() { if (!isLandscape) return; if (controlsVisible) hideOverlayControls(); else showOverlayControls(true); }

async function fetchFollowingLiveStreams({ force = false } = {}) {
  if (!accessToken || !isConfiguredClientId()) {
    const fallback = favoriteChannels.length > 0 ? favoriteChannels : ["fps_shaka", "stylishnoob4", "valorant_jpn"];
    followingLiveCache = fallback.map((login) => ({
      user_login: login, user_name: login, title: "お気に入り／候補", game_name: "", viewer_count: null, profile_image_url: "", isFallback: true
    }));
    return followingLiveCache;
  }
  if (!force && followingLiveCache.length > 0) return followingLiveCache;
  if (!currentUser) { const me = await twitchApiFetch("users"); currentUser = me?.data?.[0] || null; }
  if (!currentUser?.id) return [];
  const followed = await twitchApiFetch(`streams/followed?user_id=${encodeURIComponent(currentUser.id)}&first=25`);
  const streams = followed?.data || [];
  if (streams.length > 0) {
    const ids = streams.map((s) => `id=${encodeURIComponent(s.user_id)}`).join("&");
    const usersRes = await twitchApiFetch(`users?${ids}`);
    const avatarMap = new Map((usersRes?.data || []).map((u) => [u.id, u.profile_image_url]));
    streams.forEach((s) => { s.profile_image_url = avatarMap.get(s.user_id) || ""; });
  }
  followingLiveCache = streams;
  return followingLiveCache;
}

async function renderFollowingSwitcher({ force = false } = {}) {
  if (!followingSwitcherList) return;
  followingSwitcherList.innerHTML = `<div class="switcher-item-sub">読み込み中...</div>`;
  const list = await fetchFollowingLiveStreams({ force });
  followingSwitcherList.innerHTML = "";
  if (!list.length) {
    followingSwitcherList.innerHTML = `<div class="switcher-item-sub">現在ライブ中のフォロー配信はありません。</div>`;
    return;
  }
  for (const s of list) {
    const login = normalizeChannel(s.user_login || s.user_name); if (!login) continue;
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "switcher-item-btn";
    if (login === currentChannel) btn.classList.add("is-current");

    const thumbWrap = document.createElement("div"); thumbWrap.className = "switcher-thumb-wrap";
    const thumb = document.createElement("img"); thumb.className = "switcher-thumb";
    thumb.src = s.thumbnail_url ? buildThumbnailUrl(s.thumbnail_url, 320, 180) : `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(login)}-320x180.jpg`;
    thumb.alt = s.user_name || login; thumb.loading = "lazy";
    thumbWrap.appendChild(thumb);
    const badge = document.createElement("div"); badge.className = "switcher-viewer-badge";
    badge.innerHTML = `<span class="viewer-dot"></span>${s.isFallback ? "LIVE" : formatViewerCount(s.viewer_count)}`;
    thumbWrap.appendChild(badge);

    const meta = document.createElement("div"); meta.className = "switcher-meta";
    const userRow = document.createElement("div"); userRow.className = "switcher-user-row";
    if (s.profile_image_url) {
      const av = document.createElement("img"); av.className = "switcher-avatar"; av.src = s.profile_image_url; av.alt = "";
      userRow.appendChild(av);
    }
    const nameEl = document.createElement("span"); nameEl.className = "switcher-user-name"; nameEl.textContent = s.user_name || login;
    userRow.appendChild(nameEl);
    const titleEl = document.createElement("div"); titleEl.className = "switcher-title-text"; titleEl.textContent = s.title || "ライブ配信中";
    const gameEl = document.createElement("div"); gameEl.className = "switcher-game-text"; gameEl.textContent = s.game_name || "";
    meta.appendChild(userRow); meta.appendChild(titleEl); if (s.game_name) meta.appendChild(gameEl);
    if (Array.isArray(s.tags) && s.tags.length > 0) {
      const tagRow = document.createElement("div"); tagRow.className = "tag-row";
      s.tags.slice(0, 2).forEach((t) => { const pill = document.createElement("span"); pill.className = "tag-pill"; pill.textContent = t; tagRow.appendChild(pill); });
      meta.appendChild(tagRow);
    }

    btn.appendChild(thumbWrap); btn.appendChild(meta);

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchChannelSeamless(login, {
        displayName: s.user_name || login,
        subText: s.isFallback ? "Twitch Custom Player" : `${formatViewerCount(s.viewer_count)}人視聴中${s.game_name ? "・" + s.game_name : ""}`
      });
    });
    followingSwitcherList.appendChild(btn);
  }
}

async function toggleFollowingSwitcher() {
  if (!isLandscape) return;
  if (switcherOpen) { closeFollowingSwitcher(); showOverlayControls(true); return; }
  switcherOpen = true; clearTimeout(addonAutoHideTimer);
  followingSwitcherPopover.hidden = false; followingSwitcherPopover.classList.remove("is-hidden");
  await renderFollowingSwitcher({ force: false });
}

async function switchChannelSeamless(channelRaw, meta = {}) {
  const ch = normalizeChannel(channelRaw); if (!ch) return;
  const keepLandscape = isLandscape;
  closeFollowingSwitcher();
  if (viewPlayer.hidden) {
    lastPageBeforePlayer = !viewHome.hidden ? "home" : !viewBrowse.hidden ? "browse" : "channel";
    switchPage("player");
  }
  playerChannelName.textContent = meta.displayName || ch;
  playerChannelSub.textContent = meta.subText || "Twitch Custom Player";
  playerChannelAvatar.textContent = (meta.displayName || ch).slice(0, 1).toUpperCase();
  if (settings.clearOnSwitch !== false) clearAllDanmaku();

  destroyTwitchPlayerInstance();
  currentChannel = "";
  activeChatChannel = "";

  await loadChannel(ch, { forceReload: true });
  if (keepLandscape && !isLandscape) enterLandscape();
  else if (isLandscape) { syncOrientationMode(); syncAddonVisibility(); recalcDanmakuMetrics(); if (settings.enabled) connectIRC(ch); }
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
  const parents = [PARENT_DOMAIN]; if (PARENT_DOMAIN !== "localhost") parents.push("localhost");
  return `https://www.twitch.tv/embed/${encodeURIComponent(channel)}/chat?${parents.map((p) => `parent=${encodeURIComponent(p)}`).join("&")}&darkpopout`;
}

let channelLoadSeq = 0, activeChatChannel = "", activePlayerChannel = "";

function destroyTwitchPlayerInstance() {
  playerReady = false;
  activePlayerChannel = "";
  pendingChannel = "";
  if (twitchPlayer && typeof twitchPlayer.destroy === "function") {
    try { twitchPlayer.destroy(); } catch {}
  }
  twitchPlayer = null;
  if (playerBox) playerBox.innerHTML = "";
}

function createTwitchPlayerInstance(channel) {
  destroyTwitchPlayerInstance();
  activePlayerChannel = channel;
  const mySeq = channelLoadSeq;
  const instance = new window.Twitch.Player("twitch-player", { width: "100%", height: "100%", channel, parent: [PARENT_DOMAIN], autoplay: true, muted: false });
  twitchPlayer = instance;
  instance.addEventListener(window.Twitch.Player.READY, () => {
    if (twitchPlayer !== instance || mySeq !== channelLoadSeq || playbackMode !== "live") return;
    playerReady = true;
    const targetCh = pendingChannel || currentChannel || channel; pendingChannel = "";
    try { if (targetCh && activePlayerChannel !== targetCh && typeof instance.setChannel === "function") { activePlayerChannel = targetCh; instance.setChannel(targetCh); } instance.play(); } catch {}
    setStatus(`「${currentChannel || targetCh}」再生準備OK`);
    refreshQualitySummary(); updateStatsOverlay(); syncAddonVisibility(); recalcDanmakuMetrics();
  });
  instance.addEventListener(window.Twitch.Player.PLAY, () => {
    if (twitchPlayer !== instance || mySeq !== channelLoadSeq) return;
    playerReady = true;
  });
  instance.addEventListener(window.Twitch.Player.OFFLINE, () => {
    if (twitchPlayer !== instance || mySeq !== channelLoadSeq || playbackMode !== "live") return;
    setStatus(`「${currentChannel}」は現在オフラインです。`);
  });
}

function createTwitchVideoPlayerInstance(videoId, resumeSec = 0) {
  destroyTwitchPlayerInstance();
  const mySeq = channelLoadSeq;
  const instance = new window.Twitch.Player("twitch-player", { width: "100%", height: "100%", video: String(videoId), ...(resumeSec > 0 && { time: twitchTime(resumeSec) }), parent: [PARENT_DOMAIN], autoplay: true, muted: false });
  twitchPlayer = instance;
  instance.addEventListener(window.Twitch.Player.READY, () => {
    if (twitchPlayer !== instance || mySeq !== channelLoadSeq || playbackMode !== "vod" || currentVideoId !== String(videoId)) return;
    playerReady = true;
    try { if (resumeSec > 0) instance.seek(resumeSec); instance.play(); } catch {}
    refreshQualitySummary(); updateStatsOverlay(); syncAddonVisibility(); recalcDanmakuMetrics();
    setStatus(`アーカイブ再生準備OK`);
  });
  instance.addEventListener(window.Twitch.Player.PLAY, () => {
    if (twitchPlayer !== instance || mySeq !== channelLoadSeq) return;
    playerReady = true;
    vodPlaybackPaused = false;
    // 再開時は補助時計を現在のSDK時刻から再同期する。
    try {
      const sec = Number(instance.getCurrentTime?.());
      if (Number.isFinite(sec) && sec >= 0) {
        vodClockLastApiSec = sec;
        vodClockLastApiAt = performance.now();
      }
    } catch {}
  });
  if (window.Twitch.Player.PAUSE) {
    instance.addEventListener(window.Twitch.Player.PAUSE, () => {
      if (twitchPlayer !== instance || mySeq !== channelLoadSeq) return;
      vodPlaybackPaused = true;
      // 停止時点を時計の基準に固定し、停止中の経過時間を加算させない。
      try {
        const sec = Number(instance.getCurrentTime?.());
        if (Number.isFinite(sec) && sec >= 0) vodClockLastApiSec = sec;
        vodClockLastApiAt = performance.now();
      } catch {}
    });
  }
  // READY時点の状態も取得。イベントが届く前の一時停止を取りこぼさない。
  instance.addEventListener(window.Twitch.Player.READY, () => {
    if (twitchPlayer !== instance || mySeq !== channelLoadSeq || playbackMode !== "vod") return;
    try { vodPlaybackPaused = !!instance.isPaused?.(); } catch { vodPlaybackPaused = null; }
  });
}

async function loadVideo(rawVideoId, channelLogin = "", title = "", resumeSec = 0) {
  const vid = normalizeVideoId(rawVideoId);
  if (!vid) { setStatus("有効なアーカイブIDではありません。"); return; }
  const seq = ++channelLoadSeq;
  playbackMode = "vod";
  if (viewPlayer) viewPlayer.classList.add("is-vod");
  currentVideoId = vid;
  currentVideoTitle = title || `VOD ${vid}`;
  if (channelLogin) { currentChannel = normalizeChannel(channelLogin); input.value = currentChannel; }
  disconnectIRC();
  stopVodReplayLoop();
  clearAllDanmaku();
  activeChatChannel = "";
  chatFrame.hidden = true;
  chatFrame.src = "about:blank";
  chatPlaceholder.classList.add("is-hidden");
  if (settings.thirdPartyEmotes && currentChannel) {
    (async () => {
      try {
        let rid = (activeChannelInfo && normalizeChannel(activeChannelInfo.login) === currentChannel) ? activeChannelInfo.id : "";
        if (!rid) {
          const uRes = await twitchApiFetch(`users?login=${encodeURIComponent(currentChannel)}`);
          rid = uRes?.data?.[0]?.id || "";
        }
        if (rid && seq === channelLoadSeq) {
          currentRoomId = rid;
          await loadThirdPartyEmotes(rid);
        }
      } catch {}
    })();
  }
  startVodReplayLoop(vid);
  playerPlaceholder.classList.add("is-hidden");
  setStatus(`アーカイブを読み込み中...`);
  const sdkOk = await waitForTwitchSdk(6000);
  if (seq !== channelLoadSeq) return;
  if (!sdkOk) { setStatus("Twitch SDKの読み込みに失敗"); return; }
  destroyTwitchPlayerInstance();
  createTwitchVideoPlayerInstance(vid, resumeSec);
  syncAddonVisibility();
  updateStatsOverlay();
}
function syncChatFrameForChannel(channel, force = false) {
  if (!channel) return;
  const nextSrc = buildDirectChatFallback(channel);
  if (!force && activeChatChannel === channel && chatFrame.getAttribute("src") === nextSrc) return;
  activeChatChannel = channel; chatFrame.src = nextSrc;
}
async function loadChannel(rawChannel, { forceReload = false } = {}) {
  const channel = normalizeChannel(rawChannel);
  if (!channel) { setStatus("チャンネル名を入力してください。"); return; }
  const seq = ++channelLoadSeq;
  const wasVod = playbackMode === "vod";
  playbackMode = "live";
  if (viewPlayer) viewPlayer.classList.remove("is-vod");
  currentVideoId = "";
  currentVideoTitle = "";
  const isSameChannel = (channel === currentChannel) && !forceReload && !wasVod;
  if (channel !== currentChannel) {
    currentRoomId = ""; thirdPartyLoadedRoomId = ""; thirdPartyEmotes = new Map();
    lastValidFps = null; lastValidLatency = null; pendingChannel = "";
    if (settings.clearOnSwitch !== false) clearAllDanmaku();
  }
  currentChannel = channel; input.value = channel; syncFavoriteButton();
  stopVodReplayLoop();
  if (vodChatPanel) vodChatPanel.hidden = true;
  chatFrame.hidden = false;
  playerPlaceholder.classList.add("is-hidden"); chatPlaceholder.classList.add("is-hidden");
  if (isSameChannel && twitchPlayer && activePlayerChannel === channel && activeChatChannel === channel) {
    syncAddonVisibility(); if (settings.enabled && !ircConnected) connectIRC(channel, { showStatus: false });
    updateStatsOverlay(); setStatus(`「${channel}」再生中`); return;
  }
  syncChatFrameForChannel(channel, forceReload); setStatus(`「${channel}」を読み込み中...`);
  const sdkOk = await waitForTwitchSdk(6000);
  if (seq !== channelLoadSeq) return;
  if (!sdkOk) { setStatus("Twitch SDKの読み込みに失敗"); return; }
  if (wasVod || forceReload) {
    destroyTwitchPlayerInstance();
  }
  if (twitchPlayer && playerReady && typeof twitchPlayer.setChannel === "function") {
    try { activePlayerChannel = channel; pendingChannel = ""; twitchPlayer.setChannel(channel); twitchPlayer.play(); if (seq === channelLoadSeq) setStatus(`「${channel}」へ切り替えました。`); }
    catch { activePlayerChannel = channel; createTwitchPlayerInstance(channel); }
  } else if (twitchPlayer && !playerReady) {
    pendingChannel = channel; activePlayerChannel = channel; setStatus(`「${channel}」初期化待ち`);
  } else {
    activePlayerChannel = channel; createTwitchPlayerInstance(channel);
  }
  syncAddonVisibility(); if (seq === channelLoadSeq && settings.enabled) connectIRC(channel);
}

function getQualityLabel(q) { return !q ? "自動" : typeof q === "string" ? (q === "auto" ? "自動" : q) : (q.name || q.group || "自動"); }
function refreshQualitySummary() {
  if (!twitchPlayer || !playerReady || typeof twitchPlayer.getQuality !== "function") { summaryQuality.textContent = "自動"; return; }
  try { const q = twitchPlayer.getQuality(); summaryQuality.textContent = q === "auto" || !q ? "自動" : q; } catch { summaryQuality.textContent = "自動"; }
}
function renderQualityList() {
  qualityList.innerHTML = "";
  let qualities = [], current = "auto";
  if (twitchPlayer && playerReady) { try { qualities = twitchPlayer.getQualities?.() || []; current = twitchPlayer.getQuality?.() || "auto"; } catch {} }
  if (!Array.isArray(qualities) || !qualities.length) qualities = [{ group: "auto", name: "自動（配信・SDK取得待ち）" }];
  for (const item of qualities) {
    const group = typeof item === "string" ? item : item.group;
    const label = getQualityLabel(item);
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "quality-option-btn";
    if (group === current) btn.classList.add("is-selected");
    btn.textContent = group === current ? `✓ ${label}` : label;
    btn.addEventListener("click", () => {
      try { if (twitchPlayer && playerReady) twitchPlayer.setQuality?.(group); summaryQuality.textContent = label; updateStatsOverlay(); setStatus(`画質を「${label}」に変更しました`); }
      catch { setStatus("画質の変更に失敗しました"); }
      renderQualityList();
    });
    qualityList.appendChild(btn);
  }
}

// ===== 外部スタンプ =====
async function loadThirdPartyEmotes(roomId) {
  if (!roomId || thirdPartyLoadedRoomId === roomId) return; thirdPartyLoadedRoomId = roomId;
  const map = new Map();
  const fetchSafe = async (u) => { try { const r = await fetch(u, { cache: "force-cache" }); return r.ok ? await r.json() : null; } catch { return null; } };
  const [stvG, stvU] = await Promise.all([fetchSafe("https://7tv.io/v3/emote-sets/global"), fetchSafe(`https://7tv.io/v3/users/twitch/${encodeURIComponent(roomId)}`)]);
  const add7 = (arr) => { if (!Array.isArray(arr)) return; for (const em of arr) { const n = em?.name, h = em?.data?.host; if (!n || !h?.url) continue; const f = Array.isArray(h.files) ? h.files : []; const p = f.find((x)=>x.name==="2x.webp") || f.find((x)=>x.name==="2x.gif") || f[0]; if (p?.name) map.set(n, `https:${h.url}/${p.name}`); } };
  add7(stvG?.emotes); add7(stvU?.emote_set?.emotes);
  const [bG, bU] = await Promise.all([fetchSafe("https://api.betterttv.net/3/cached/emotes/global"), fetchSafe(`https://api.betterttv.net/3/cached/users/twitch/${encodeURIComponent(roomId)}`)]);
  const addB = (l) => { if (!Array.isArray(l)) return; for (const em of l) if (em?.code && em?.id) map.set(em.code, `https://cdn.betterttv.net/emote/${encodeURIComponent(em.id)}/2x`); };
  addB(bG); addB(bU?.channelEmotes); addB(bU?.sharedEmotes);
  const ffz = await fetchSafe(`https://api.frankerfacez.com/v1/room/id/${encodeURIComponent(roomId)}`);
  if (ffz?.sets && typeof ffz.sets === "object") { for (const so of Object.values(ffz.sets)) if (Array.isArray(so?.emoticons)) for (const em of so.emoticons) { const u = em?.urls?.["2"] || em?.urls?.["1"]; if (em?.name && u) map.set(em.name, u.startsWith("http") ? u : `https:${u}`); } }
  thirdPartyEmotes = map;
}
function parseTagValue(t, k) { if (!t) return ""; const m = t.match(new RegExp(`(?:^|;)${k}=([^;]*)`)); return m ? m[1] : ""; }
function parseEmotesTag(t) {
  const raw = parseTagValue(t, "emotes"); if (!raw) return [];
  const list = [];
  for (const part of raw.split("/")) {
    const [id, rs] = part.split(":"); if (!id || !rs) continue;
    for (const r of rs.split(",")) { const [s, e] = r.split("-").map(Number); if (!Number.isNaN(s) && !Number.isNaN(e) && e >= s) list.push({ id, start: s, end: e }); }
  }
  return list.sort((a, b) => a.start - b.start);
}
function createEmoteImgElement(emote, heightPx, className) {
  const img = document.createElement("img");
  img.className = className;
  img.src = emote.url || `https://static-cdn.jtvnw.net/emoticons/v2/${encodeURIComponent(emote.id)}/default/dark/2.0`;
  img.alt = emote.name || "emote";
  img.loading = "eager";
  img.decoding = "async";
  if (heightPx) img.style.height = `${heightPx}px`;
  img.addEventListener("error", () => {
    img.replaceWith(document.createTextNode(emote.name || ""));
  }, { once: true });
  return img;
}

function getEffectiveDanmakuSize() {
  // 古い保存値・不正値・横画面切替直後の再計算でも、弾幕の文字サイズを一定範囲に固定。
  const raw = Number(settings.size);
  const base = Math.max(10, Math.min(32, Number.isFinite(raw) && raw > 0 ? raw : 24));
  return isLandscape ? base : Math.max(10, Math.round(base * 0.62));
}
function getEffectiveDanmakuWeight() {
  const w = Number(settings.fontWeight || 700);
  if (isLandscape) return String(w);
  return String(Math.max(400, w >= 700 ? 600 : 400));
}

function buildDanmakuBody(text, emotes) {
  const body = document.createElement("span"); body.className = "danmaku-body";
  const h = Math.round(getEffectiveDanmakuSize() * Number(settings.emoteScale ?? 1.15));
  const addTxt = (c) => {
    if (!c) return; if (!settings.thirdPartyEmotes || !thirdPartyEmotes.size) { body.appendChild(document.createTextNode(c)); return; }
    for (const tok of c.split(/(\s+)/)) {
      const u = thirdPartyEmotes.get(tok);
      if (u) { body.appendChild(createEmoteImgElement({ url: u, name: tok }, h, "danmaku-emote")); }
      else body.appendChild(document.createTextNode(tok));
    }
  };
  let cur = 0;
  for (const em of emotes || []) {
    if (em.start < cur) continue; if (em.start > cur) addTxt(text.slice(cur, em.start));
    body.appendChild(createEmoteImgElement(em, h, "danmaku-emote"));
    cur = em.end + 1;
  }
  if (cur < text.length) addTxt(text.slice(cur)); return body;
}

// ===== 弾幕エンジン =====
let danmakuLanes = [], danmakuLaneCount = 10, danmakuLanePitch = 30, danmakuStageWidth = 700, danmakuStageHeight = 480;
let activeDanmakuItems = new Set(), danmakuQueue = [], danmakuQueueTimer = null, danmakuAnimRafId = null, danmakuLastFrameTs = 0, danmakuSeqCounter = 0;
const DANMAKU_QUEUE_MAX = 80;

function getDanmakuStageRect() {
  if (!danmakuLayer) return { width: 700, height: 480 };
  const rect = danmakuLayer.getBoundingClientRect();
  const cW = danmakuLayer.clientWidth || 0, cH = danmakuLayer.clientHeight || 0;
  const rot = isLandscape && !window.matchMedia("(orientation: landscape)").matches;
  return { width: cW > 0 ? cW : (rot ? rect.height : rect.width) || 700, height: cH > 0 ? cH : (rot ? rect.width : rect.height) || 480 };
}
function updateCalcLanesDisplay() {
  if (!valCalcLanes) return;
  const rect = getDanmakuStageRect();
  const h = rect.height || 0;
  const fs = Math.max(10, Number(optSize ? optSize.value : settings.size) || 24);
  const lh = Math.max(1.0, Number(optLineHeight ? optLineHeight.value : settings.lineHeight) || 1.25);
  const densityVal = Math.max(0, Math.min(3, Number(optDensity ? optDensity.value : settings.density ?? 3)));
  const lanes = Math.max(1, Math.floor((h * ((densityVal + 1) / 4)) / (fs * lh)));
  valCalcLanes.textContent = `約 ${lanes} 行`;
}
function recalcDanmakuMetrics() {
  if (!danmakuLayer) return;
  const { width, height } = getDanmakuStageRect(); danmakuStageWidth = width; danmakuStageHeight = height;
  const fs = getEffectiveDanmakuSize(), lh = Math.max(1.0, Number(settings.lineHeight) || 1.25);
  danmakuLanePitch = fs * lh;
  danmakuLaneCount = Math.max(1, Math.floor((height * ((Math.max(0, Math.min(3, Number(settings.density ?? 3))) + 1) / 4)) / danmakuLanePitch));
  while (danmakuLanes.length < danmakuLaneCount) danmakuLanes.push({ freeAt: 0, lastSpeed: 0, lastWidth: 0, lastItem: null });
  if (danmakuLanes.length > danmakuLaneCount) danmakuLanes = danmakuLanes.slice(0, danmakuLaneCount);
  updateCalcLanesDisplay();
}
function pickDanmakuLane(w, spd, now, allowOverwrite = false) {
  if (danmakuLanes.length !== danmakuLaneCount) recalcDanmakuMetrics();
  for (let i = 0; i < danmakuLanes.length; i++) {
    const lane = danmakuLanes[i];
    const prev = lane.lastItem;
    const prevClear = !prev || !prev.el.isConnected || (prev.x + prev.width + 28 <= danmakuStageWidth);
    if (now >= lane.freeAt && prevClear) return i;
  }
  if (!allowOverwrite) return -1;
  let best = danmakuLanes.length - 1, bestT = Infinity;
  for (let i = 0; i < danmakuLanes.length; i++) if (danmakuLanes[i].freeAt < bestT) { bestT = danmakuLanes[i].freeAt; best = i; }
  return best;
}
function ensureDanmakuLoop() {
  if (danmakuAnimRafId !== null) return;
  danmakuLastFrameTs = performance.now();
  const step = (now) => {
    if (!activeDanmakuItems.size) { danmakuAnimRafId = null; return; }
    const dt = Math.min(0.05, Math.max(0, (now - danmakuLastFrameTs) / 1000)); danmakuLastFrameTs = now;
    const sw = danmakuStageWidth;
    for (const item of Array.from(activeDanmakuItems)) {
      if (!item.el.isConnected) { activeDanmakuItems.delete(item); continue; }
      let f = 1;
      if (item.easing === "curve" || item.easing === "exitFast" || item.easing === "edgeAccel") {
        const p = Math.min(1, Math.max(0, (sw - item.x) / (sw + item.width)));
        if (item.easing === "curve") {
          f = 0.85 + 0.65 * Math.pow(Math.abs(p - 0.5) * 2, 2.2);
        } else if (item.easing === "exitFast") {
          f = p < 0.6 ? 0.92 : 0.92 + 0.95 * Math.pow((p - 0.6) / 0.4, 2);
        } else {
          const enterBoost = p < 0.18 ? 0.45 * Math.pow(1 - p / 0.18, 2) : 0;
          const exitBoost = p > 0.82 ? 0.45 * Math.pow((p - 0.82) / 0.18, 2) : 0;
          f = 0.96 + enterBoost + exitBoost;
        }
      }
      let nextVx = item.speedPxPerSec * f;
      if (settings.overlapMode !== "overwrite" && item.laneIdx >= 0 && danmakuLanes[item.laneIdx]) {
        const prev = danmakuLanes[item.laneIdx].lastItem;
        if (prev && prev !== item && prev.el.isConnected && prev.x > item.x) {
          const gap = prev.x - (item.x + item.width);
          if (gap < 36) nextVx = Math.min(nextVx, prev.currentVx || prev.speedPxPerSec);
        }
      }
      item.currentVx = nextVx;
      item.x -= nextVx * dt;
      item.el.style.transform = `translate3d(${item.x.toFixed(1)}px, 0, 0)`;
      if (item.x <= -item.width - 24 || now - item.createdAt > item.maxLifeMs) { item.el.remove(); activeDanmakuItems.delete(item); }
    }
    danmakuAnimRafId = activeDanmakuItems.size ? requestAnimationFrame(step) : null;
  };
  danmakuAnimRafId = requestAnimationFrame(step);
}
function flushDanmakuQueue() {
  if (!danmakuQueue.length) return;
  const remain = [];
  for (const job of danmakuQueue) {
    if (!emitDanmakuNow(job.text, job.emotes, job.opts, { fromQueue: true })) remain.push(job);
  }
  danmakuQueue = remain.slice(-DANMAKU_QUEUE_MAX);
}
function scheduleDanmakuQueueFlush() {
  if (danmakuQueueTimer !== null) return;
  danmakuQueueTimer = setInterval(() => {
    flushDanmakuQueue();
    if (!danmakuQueue.length) { clearInterval(danmakuQueueTimer); danmakuQueueTimer = null; }
  }, 160);
}
function clearAllDanmaku() {
  if (danmakuLayer) danmakuLayer.innerHTML = ""; activeDanmakuItems.clear(); danmakuQueue = [];
  if (danmakuQueueTimer !== null) { clearInterval(danmakuQueueTimer); danmakuQueueTimer = null; }
  danmakuLanes = []; recalcDanmakuMetrics();
  if (danmakuAnimRafId !== null) { cancelAnimationFrame(danmakuAnimRafId); danmakuAnimRafId = null; }
}
function isOverMaxChars(t) { const l = Number(settings.maxChars) || 0; return l > 0 && Array.from(t).length > l; }
function isBlockedByNG(t) {
  if (!settings.ngWords) return false;
  const lo = t.toLowerCase();
  for (const tok of settings.ngWords.split(",").map((w) => w.trim()).filter(Boolean)) {
    if (tok.startsWith("/") && tok.lastIndexOf("/") > 0) {
      try { if (new RegExp(tok.slice(1, tok.lastIndexOf("/")), tok.slice(tok.lastIndexOf("/") + 1)).test(t)) return true; continue; } catch {}
    }
    if (lo.includes(tok.toLowerCase())) return true;
  }
  return false;
}
function emitDanmakuNow(text, emotes = [], { username = "", color = "", bypassLimit = false } = {}, { fromQueue = false } = {}) {
  if (!settings.enabled || !text || !danmakuLayer) return true;
  if (!bypassLimit && (isOverMaxChars(text) || isBlockedByNG(text))) return true;
  recalcDanmakuMetrics();
  const sw = danmakuStageWidth, dur0 = Math.max(2, Math.min(20, Number(settings.speed) || 7));
  const fs = getEffectiveDanmakuSize(), lh = Math.max(1.0, Number(settings.lineHeight) || 1.25);
  const el = document.createElement("div"); el.className = "danmaku-item"; el.dataset.seq = String(++danmakuSeqCounter);
  if (settings.shadow) el.classList.add("has-shadow"); if (settings.stroke) el.classList.add("has-stroke");
  const strokeW = isLandscape ? (settings.strokeWidth ?? 1.5) : Math.max(0.5, Number(settings.strokeWidth ?? 1.5) * 0.65);
  el.style.setProperty("--stroke-width", `${strokeW}px`); el.style.setProperty("--stroke-color", settings.strokeColor || "#000000");
  el.style.fontSize = `${fs}px`; el.style.lineHeight = `${lh}`; el.style.fontWeight = getEffectiveDanmakuWeight();
  el.style.fontFamily = FONT_STACKS[settings.fontFamily] || FONT_STACKS.system; el.style.opacity = `${(settings.opacity ?? 85) / 100}`;
  el.style.color = settings.textColor || "#ffffff";
  if (settings.showUsername && username) { const u = document.createElement("span"); u.className = "danmaku-username"; u.textContent = `${username}:`; if (color) u.style.color = color; el.appendChild(u); }
  el.appendChild(buildDanmakuBody(text, emotes));
  el.style.left = "0px"; el.style.top = "0px"; el.style.transform = `translate3d(${sw}px, 0, 0)`; el.style.visibility = "hidden";
  danmakuLayer.appendChild(el);
  const mw = Math.max(40, el.offsetWidth || 120);
  const dur = dur0 * (1 + (settings.timingMode === "fixed" ? 0 : Math.min(0.45, mw / Math.max(300, sw * 2.2))));
  const spd = (sw + mw) / dur, now = performance.now();
  const mode = settings.overlapMode || "drop";
  let idx = pickDanmakuLane(mw, spd, now, mode === "overwrite" || bypassLimit);
  if (idx < 0) {
    el.remove();
    if (mode === "queue" && !fromQueue) {
      if (danmakuQueue.length >= DANMAKU_QUEUE_MAX) danmakuQueue.shift();
      danmakuQueue.push({ text, emotes, opts: { username, color, bypassLimit } });
      scheduleDanmakuQueueFlush();
    }
    return false;
  }
  const item = { el, x: sw, width: mw, speedPxPerSec: spd, currentVx: spd, laneIdx: idx, easing: settings.easing || "linear", createdAt: now, maxLifeMs: Math.ceil((dur + 4) * 1000) };
  danmakuLanes[idx] = { freeAt: now + ((mw + Math.max(44, fs * 1.6)) / Math.max(40, spd)) * 1000, lastSpeed: spd, lastWidth: mw, lastItem: item };
  const topPx = Math.round(idx * fs * lh);
  el.style.top = `${topPx}px`; el.style.visibility = "visible";
  activeDanmakuItems.add(item);
  ensureDanmakuLoop();
  return true;
}
function spawnDanmaku(text, emotes = [], opts = {}) {
  emitDanmakuNow(text, emotes, opts, { fromQueue: false });
}

// Bits・サブスク等のTwitchシステム通知は、英文のまま弾幕に流さない。
function isTwitchMonetizationNotice(text, tagsStr = "") {
  const msgId = parseTagValue(tagsStr, "msg-id").toLowerCase();
  const systemIds = /^(?:bits?|bitsbadgetier|cheer|sub|resub|subgift|anonsubgift|submysterygift|giftpaidupgrade|primepaidupgrade|standardpayforward|communitypayforward|payforward|announcement)$/;
  if (systemIds.test(msgId)) return true;
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (!t) return false;
  return /(?:\b(?:cheer(?:ed)?(?:\s+\d+(?:\s+bits?)?)?|\d+\s+bits?\s+(?:cheer|cheered)|bits?\s+cheer|subscribed(?:\s+with\s+prime|\s+at\s+tier\s+\d+|\s+for\s+\d+\s+months?)?|resubscribed|renewed\s+(?:their|the)\s+subscription|subscription\s+(?:renewed|continued)|gifted\s+(?:(?:a|one)\s+)?tier\s+\d+\s+sub|gifted\s+a\s+subscription|is\s+gifting\s+\d+\s+tier\s+\d+\s+subs|gift(?:ed)?\s+(?:a\s+)?sub(?:scription)?|converted\s+from\s+a\s+prime\s+sub|anonymous\s+gifter|community\s+gift|prime\s+gaming\s+sub)\b)/i.test(t);
}

function isTwitchSystemNoticeNode(node, text = "") {
  const typeValues = [node?.type, node?.message?.type, node?.message?.messageType, node?.message?.noticeType]
    .map(v => String(v || "").toLowerCase());
  if (typeValues.some(v => /(?:cheer|bits|subscr|subscription|gift|system|notice|announcement|raid|follow)/.test(v))) return true;
  if (node?.message?.isSystem === true || node?.message?.isNotice === true || node?.isSystem === true) return true;
  const badges = Array.isArray(node?.message?.userBadges) ? node.message.userBadges : [];
  if (badges.some(b => /(?:subscriber|founder|bits)/i.test(String(b?.setID || b?.setId || b?.id || "")))) {
    // バッジ単独では通常コメントも除外しない。通知文と組み合わさった場合だけ判定。
    return isTwitchMonetizationNotice(text);
  }
  return isTwitchMonetizationNotice(text);
}

// ===== 匿名IRC接続 =====
function disconnectIRC() { ircConnected = false; if (ircSocket) { try { ircSocket.close(); } catch {} ircSocket = null; } updateStatsOverlay(); }
function connectIRC(channel, { showStatus = true } = {}) {
  disconnectIRC(); if (!channel) return;
  const ws = new WebSocket("wss://irc-ws.chat.twitch.tv:443"); ircSocket = ws;
  ws.addEventListener("open", () => {
    ircConnected = true; ws.send("CAP REQ :twitch.tv/tags twitch.tv/commands"); ws.send("PASS SCHMOOPIIE");
    ws.send(`NICK justinfan${Math.floor(10000 + Math.random() * 89999)}`); ws.send(`JOIN #${channel}`);
    updateStatsOverlay(); if (showStatus) setStatus(`「${channel}」横画面＋弾幕接続中`);
  });
  ws.addEventListener("message", (ev) => {
    for (const line of String(ev.data).split("\r\n")) {
      if (!line) continue; if (line.startsWith("PING ")) { ws.send(line.replace("PING", "PONG")); continue; }
      if (line.includes(" PRIVMSG #")) {
        let tagsStr = "", rest = line;
        if (rest.startsWith("@")) { const sp = rest.indexOf(" "); if (sp !== -1) { tagsStr = rest.slice(1, sp); rest = rest.slice(sp + 1); } }
        const rid = parseTagValue(tagsStr, "room-id"); if (rid && rid !== currentRoomId) { currentRoomId = rid; loadThirdPartyEmotes(rid); }
        const idx = rest.indexOf(" PRIVMSG #"); if (idx === -1) continue;
        const ms = rest.slice(idx).indexOf(" :");
        if (ms !== -1) {
          const messageText = rest.slice(idx + ms + 2).trim();
          if (!isTwitchMonetizationNotice(messageText, tagsStr)) spawnDanmaku(messageText, parseEmotesTag(tagsStr), { username: parseTagValue(tagsStr, "display-name"), color: parseTagValue(tagsStr, "color") });
        }
      }
    }
  });
  ws.addEventListener("close", () => { if (ircSocket === ws) { ircSocket = null; ircConnected = false; updateStatsOverlay(); } });
}

// ===== 詳細診断 =====
function diagnosticSafeCall(fn) { try { return fn(); } catch (e) { return { error: String(e?.message || e) }; } }
function diagnosticJson(v) { try { return JSON.stringify(v, null, 2); } catch { return String(v); } }
async function runAdvancedPlaybackDiagnostics() {
  if (!diagnosticsStatus || !diagnosticsOutput) return;
  runDiagnosticsBtn.disabled = true; copyDiagnosticsBtn.disabled = true;
  diagnosticsStatus.textContent = "診断中…";
  const samples = [];
  for (let i = 0; i < 5; i++) {
    samples.push({ at: new Date().toISOString(), ready: playerReady, channel: currentChannel || "", stats: twitchPlayer && playerReady ? diagnosticSafeCall(() => twitchPlayer.getPlaybackStats?.() ?? null) : null });
    await new Promise((r) => setTimeout(r, 1200));
  }
  latestDiagnosticsText = diagnosticJson({ app: { version: APP_VERSION, channel: currentChannel || null }, ua: navigator.userAgent, samples });
  diagnosticsOutput.textContent = latestDiagnosticsText; diagnosticsStatus.textContent = "診断完了。";
  copyDiagnosticsBtn.disabled = false; runDiagnosticsBtn.disabled = false;
}
async function copyAdvancedDiagnostics() {
  if (!latestDiagnosticsText) return;
  try { await navigator.clipboard.writeText(latestDiagnosticsText); diagnosticsStatus.textContent = "コピーしました。"; }
  catch { diagnosticsStatus.textContent = "結果欄を長押ししてコピーしてください。"; }
}

function showSettingsView(viewName) { if (typeof closeCustomSelectMenu === "function") closeCustomSelectMenu();
  viewMain.hidden = viewName !== "main"; viewQuality.hidden = viewName !== "quality"; viewStats.hidden = viewName !== "stats";
  viewDanmaku.hidden = viewName !== "danmaku"; viewDiagnostics.hidden = viewName !== "diagnostics"; settingsBackBtn.hidden = viewName === "main";
  settingsTitle.textContent = viewName === "quality" ? "画質選択" : viewName === "stats" ? "情報オーバーレイ" : viewName === "danmaku" ? "弾幕設定" : viewName === "diagnostics" ? "詳細な再生環境診断" : "設定";
  if (viewName === "main") { refreshQualitySummary(); syncSettingsUI(); syncStatsUI(); }
  else if (viewName === "quality") renderQualityList();
  else if (viewName === "stats") syncStatsUI();
}

function openSettingsModal(initialView = "main") {
  renderVodSettings();
  closeFollowingSwitcher();
  syncSettingsUI(); syncStatsUI(); refreshQualitySummary(); showSettingsView(initialView);
  if (isLandscape && settingsModal.parentElement !== playerContainer) {
    playerContainer.appendChild(settingsModal);
  } else if (!isLandscape && settingsModal.parentElement !== document.body) {
    document.body.appendChild(settingsModal);
  }
  settingsModal.classList.remove("is-landscape");
  settingsModal.hidden = false;
  clearTimeout(addonAutoHideTimer);
}
function closeSettingsModal() { if (typeof closeCustomSelectMenu === "function") closeCustomSelectMenu(); settingsModal.hidden = true; showOverlayControls(isLandscape); }

function syncOrientationMode() {
  if (!isLandscape) { landscapeOverlay.classList.remove("is-os-landscape"); settingsModal.classList.remove("is-landscape"); return; }
  const osIsLandscape = window.matchMedia("(orientation: landscape)").matches;
  landscapeOverlay.classList.toggle("is-os-landscape", osIsLandscape);
  settingsModal.classList.remove("is-landscape");
  recalcDanmakuMetrics();
}
function enterLandscape() {
  const ch = normalizeChannel(currentChannel || input.value); isLandscape = true;
  landscapeOverlay.hidden = false; document.body.style.overflow = "hidden";
  clearAllDanmaku();
  syncOrientationMode(); syncAddonVisibility(); recalcDanmakuMetrics(); showOverlayControls(true);
  if (playbackMode === "vod" && twitchPlayer && playerReady) {
    try { if (twitchPlayer.isPaused?.()) twitchPlayer.play?.(); } catch {}
  } else if (playbackMode === "live" && ch) {
    if (ch !== currentChannel) loadChannel(ch); else if (settings.enabled && !ircConnected) connectIRC(ch, { showStatus: false });
  }
}
function exitLandscape() {
  isLandscape = false; closeFollowingSwitcher(); settingsModal.classList.remove("is-landscape"); landscapeOverlay.classList.remove("is-os-landscape");
  if (settingsModal.parentElement !== document.body) document.body.appendChild(settingsModal);
  landscapeOverlay.hidden = true; document.body.style.overflow = "";
  recalcDanmakuMetrics(); syncAddonVisibility(); showOverlayControls(false);
  if (playbackMode === "vod" && twitchPlayer && playerReady) {
    try { if (twitchPlayer.isPaused?.()) twitchPlayer.play?.(); } catch {}
  }
}

window.addEventListener("orientationchange", syncOrientationMode);
window.addEventListener("resize", () => { syncOrientationMode(); recalcDanmakuMetrics(); });

function twitchTime(sec) { const n = Math.max(0, Math.floor(sec)); return `${Math.floor(n / 3600)}h${Math.floor(n / 60) % 60}m${n % 60}s`; }
function openInTwitchApp() {
  let url = "";
  if (playbackMode === "vod" && currentVideoId) {
    let sec = 0; try { sec = Number(twitchPlayer?.getCurrentTime?.()) || 0; } catch {}
    url = `twitch://video/${currentVideoId}?t=${twitchTime(sec)}`;
    setStatus(`アプリで開きます（現在位置 ${twitchTime(sec)}）`);
  } else if (currentChannel) url = `twitch://stream/${currentChannel}`;
  if (!url) return;
  try { twitchPlayer?.pause?.(); } catch {}
  window.location.href = url;
}

function isEditableTarget(t) { return Boolean(t && t.closest("input, textarea, select")); }
document.addEventListener("contextmenu", (e) => { if (!isEditableTarget(e.target)) e.preventDefault(); });
document.addEventListener("selectstart", (e) => { if (!isEditableTarget(e.target)) e.preventDefault(); });
document.addEventListener("touchmove", (e) => {
  if (!isLandscape) return;
  if (e.target?.closest("#settings-modal .settings-view, #following-switcher-popover .switcher-list")) return;
  if (e.touches.length > 1 || !e.target.closest("#player-container")) e.preventDefault();
}, { passive: false });

landscapeOverlay.addEventListener("click", (e) => {
  if (!isLandscape) return;
  if (e.target.closest("#right-control-stack, #following-switcher-popover, #settings-modal, #player-container")) return;
  toggleOverlayControls();
});

form.addEventListener("submit", (e) => { e.preventDefault(); loadChannel(input.value); });
hudFullscreenBtn.addEventListener("click", (e) => { e.stopPropagation(); if (isLandscape) exitLandscape(); else enterLandscape(); });
if (hudSwitchBtn) hudSwitchBtn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); toggleFollowingSwitcher(); });
if (followingSwitcherPopover) followingSwitcherPopover.addEventListener("click", (e) => { e.stopPropagation(); });
if (switcherRefreshBtn) switcherRefreshBtn.addEventListener("click", (e) => { e.stopPropagation(); renderFollowingSwitcher({ force: true }); });
if (switcherCloseBtn) switcherCloseBtn.addEventListener("click", (e) => { e.stopPropagation(); closeFollowingSwitcher(); showOverlayControls(true); });
if (hudPipBtn) { hudPipBtn.addEventListener("click", (e) => { e.stopPropagation(); openInTwitchApp(); showOverlayControls(true); }); }
hudDanmakuBtn.addEventListener("click", (e) => {
  e.stopPropagation(); settings.enabled = !settings.enabled; safeStorageSet(STORAGE_KEY, JSON.stringify(settings));
  syncSettingsUI(); updateStatsOverlay();
  if (!settings.enabled) { clearAllDanmaku(); disconnectIRC(); setStatus("弾幕をOFFにしました"); }
  else if (playbackMode === "vod") { setStatus("アーカイブ再生中はリアルタイム弾幕は利用できません"); }
  else if (isLandscape && currentChannel) { connectIRC(currentChannel); spawnDanmaku("弾幕ON（チャット接続中）", [], { username: "System", bypassLimit: true }); }
  showOverlayControls(true);
});
hudMoreBtn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); openSettingsModal("main"); });
const reloadStreamBtn = document.getElementById("reload-stream-btn");
if (reloadStreamBtn) reloadStreamBtn.addEventListener("click", () => { closeSettingsModal(); if (playbackMode === "vod" && currentVideoId) { let sec = 0; try { sec = Number(twitchPlayer?.getCurrentTime?.()) || 0; } catch {} loadVideo(currentVideoId, currentChannel, currentVideoTitle, sec); } else if (currentChannel) loadChannel(currentChannel, { forceReload: true }); });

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
  spawnDanmaku("テスト弾幕 Kappa いい感じ！", [{ id: "25", start: 6, end: 10 }], { username: "TCP", color: "#bf94ff", bypassLimit: true });
});

Object.values(statInputs).forEach((el) => {
  if (!el) return; el.addEventListener("change", saveStatsSettings);
  if (el.type === "range") el.addEventListener("input", () => { valStatFontSize.textContent = statInputs.fontSize.value; valStatBgOpacity.textContent = statInputs.bgOpacity.value; valStatTextOpacity.textContent = statInputs.textOpacity.value; saveStatsSettings(); });
});
[[optSpeed,valSpeed,(v)=>v],[optLineHeight,valLineHeight,(v)=>Number(v).toFixed(2)],[optSize,valSize,(v)=>v],[optOpacity,valOpacity,(v)=>v],[optStrokeWidth,valStrokeWidth,(v)=>Number(v).toFixed(1)],[optEmoteScale,valEmoteScale,(v)=>Number(v).toFixed(2)],[optMaxChars,valMaxChars,(v)=>v]].forEach(([el,lb,fn])=>{ if(el&&lb) el.addEventListener("input",()=>{ lb.textContent=fn(el.value); if(el===optSize||el===optLineHeight) updateCalcLanesDisplay(); }); });
if (optDensity) optDensity.addEventListener("change", updateCalcLanesDisplay);

navHomeBtn.addEventListener("click", () => switchPage("home"));
navBrowseBtn.addEventListener("click", () => switchPage("browse"));
homeTabFollowing.addEventListener("click", () => switchHomeSubtab("following"));
homeTabLive.addEventListener("click", () => switchHomeSubtab("live"));
browseTabCategories.addEventListener("click", () => switchBrowseSubtab("categories"));
browseTabChannels.addEventListener("click", () => switchBrowseSubtab("channels"));
browseSearchForm.addEventListener("submit", (e) => { e.preventDefault(); performBrowseSearch(browseSearchInput.value); });
browseSearchInput.addEventListener("input", () => { browseSearchClear.hidden = !browseSearchInput.value; });
browseSearchClear.addEventListener("click", () => { browseSearchInput.value = ""; browseSearchClear.hidden = true; browseSearchResultsWrap.hidden = true; });
loginBtn.addEventListener("click", startTwitchLogin);
loginPromptBtn.addEventListener("click", startTwitchLogin);
logoutBtn.addEventListener("click", logoutTwitch);
backToHomeBtn.addEventListener("click", backFromPlayer);
favoriteToggleBtn.addEventListener("click", toggleFavoriteChannel);


// ===== カスタムセレクト（横画面回転時にiOS標準ピッカーの向きが崩れる問題を回避） =====
let activeCustomSelectMenu = null;
let activeCustomSelectTrigger = null;

function closeCustomSelectMenu() {
  if (activeCustomSelectMenu) {
    activeCustomSelectMenu.remove();
    activeCustomSelectMenu = null;
  }
  activeCustomSelectTrigger = null;
}

function syncCustomSelectLabels() {
  document.querySelectorAll("select.setting-select[data-custom-ready='1']").forEach((sel) => {
    const trigger = sel.nextElementSibling;
    if (!trigger || !trigger.classList.contains("custom-select-trigger")) return;
    const labelEl = trigger.querySelector(".custom-select-label");
    if (!labelEl) return;
    const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
    labelEl.textContent = selectedOpt ? selectedOpt.textContent : "";
  });
}

function openCustomSelectMenu(sel, trigger) {
  if (activeCustomSelectTrigger === trigger) {
    closeCustomSelectMenu();
    return;
  }
  closeCustomSelectMenu();

  const host = (isLandscape && settingsModal.parentElement === playerContainer)
    ? playerContainer
    : document.body;

  const menu = document.createElement("div");
  menu.className = "custom-select-menu";

  Array.from(sel.options).forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "custom-select-option";
    const isSel = opt.value === sel.value;
    if (isSel) btn.classList.add("is-selected");
    const check = document.createElement("span");
    check.className = "custom-select-check";
    check.textContent = isSel ? "✓" : "";
    const txt = document.createElement("span");
    txt.textContent = opt.textContent;
    btn.appendChild(check);
    btn.appendChild(txt);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (sel.value !== opt.value) {
        sel.value = opt.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      syncCustomSelectLabels();
      closeCustomSelectMenu();
    });
    menu.appendChild(btn);
  });

  menu.addEventListener("click", (e) => e.stopPropagation());
  host.appendChild(menu);

  // 位置計算（rotationを考慮するためhost内の相対座標またはclient座標で配置）
  const hostRect = host.getBoundingClientRect();
  const trigRect = trigger.getBoundingClientRect();
  const rotated = isLandscape && !window.matchMedia("(orientation: landscape)").matches && host === playerContainer;

  menu.style.position = rotated ? "absolute" : "fixed";
  if (rotated) {
    // 90deg回転しているlandscapeStage内でのローカル座標へ変換
    const stageW = host.clientWidth;
    const stageH = host.clientHeight;
    const relX = trigRect.top - hostRect.top;
    const relY = hostRect.right - trigRect.right;
    const trigH = trigRect.width;
    const menuW = Math.min(240, Math.max(150, menu.offsetWidth || 160));
    const menuH = Math.min(220, menu.offsetHeight || 140);
    let left = Math.max(8, Math.min(stageW - menuW - 8, relX - menuW + trigRect.height));
    let top = relY + trigH + 6;
    if (top + menuH > stageH - 8) top = Math.max(8, relY - menuH - 6);
    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
  } else {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const menuW = Math.min(240, Math.max(150, menu.offsetWidth || 160));
    const menuH = Math.min(220, menu.offsetHeight || 140);
    let left = Math.max(8, Math.min(vw - menuW - 8, trigRect.right - menuW));
    let top = trigRect.bottom + 6;
    if (top + menuH > vh - 8) top = Math.max(8, trigRect.top - menuH - 6);
    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
  }

  activeCustomSelectMenu = menu;
  activeCustomSelectTrigger = trigger;
}

function initCustomSelects() {
  document.querySelectorAll("select.setting-select").forEach((sel) => {
    if (sel.dataset.customReady === "1") return;
    sel.dataset.customReady = "1";
    sel.style.display = "none";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "custom-select-trigger";
    const label = document.createElement("span");
    label.className = "custom-select-label";
    const arrow = document.createElement("span");
    arrow.className = "custom-select-arrow";
    arrow.textContent = "▾";
    trigger.appendChild(label);
    trigger.appendChild(arrow);

    sel.insertAdjacentElement("afterend", trigger);
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCustomSelectMenu(sel, trigger);
    });
  });
  syncCustomSelectLabels();
}

document.addEventListener("click", (e) => {
  if (activeCustomSelectMenu && !e.target.closest(".custom-select-menu, .custom-select-trigger")) {
    closeCustomSelectMenu();
  }
});



function formatRelativeTime(isoStr) {
  if (!isoStr) return "";
  const t = new Date(isoStr).getTime();
  if (!Number.isFinite(t)) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - t) / 1000));
  if (diffSec < 60) return "たった今";
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min}分前`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}時間前`;
  const day = Math.floor(hr / 24);
  if (day < 30) return `${day}日前`;
  const mon = Math.floor(day / 30);
  if (mon < 12) return `${mon}か月前`;
  return `${Math.floor(mon / 12)}年前`;
}
function buildVideoThumbUrl(tpl, width = 320, height = 180) {
  if (!tpl) return "";
  return String(tpl)
    .replace(/%\{width\}/g, String(width))
    .replace(/%\{height\}/g, String(height))
    .replace(/\{width\}/g, String(width))
    .replace(/\{height\}/g, String(height));
}

function formatDurationText(raw) {
  if (!raw) return "";
  const m = String(raw).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
  if (!m) return String(raw);
  const h = Number(m[1] || 0), min = Number(m[2] || 0), s = Number(m[3] || 0);
  return h > 0 ? `${h}:${String(min).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${min}:${String(s).padStart(2, "0")}`;
}
function switchChannelTab(tab) {
  channelTabHome.classList.toggle("is-active", tab === "home");
  channelTabVideos.classList.toggle("is-active", tab === "videos");
  channelTabClips.classList.toggle("is-active", tab === "clips");
  channelPanelHome.hidden = tab !== "home";
  channelPanelVideos.hidden = tab !== "videos";
  channelPanelClips.hidden = tab !== "clips";
}
function syncChannelFavButton() {
  if (!channelFavBtn) return;
  const isFav = Boolean(activeChannelLogin && favoriteChannels.includes(activeChannelLogin));
  channelFavBtn.textContent = isFav ? "♥" : "♡";
  channelFavBtn.classList.toggle("is-fav", isFav);
}
async function openChannelPage(loginRaw, hint = {}) {
  const login = normalizeChannel(loginRaw);
  if (!login) return;
  if (!viewHome.hidden) lastPageBeforeChannel = "home";
  else if (!viewBrowse.hidden) lastPageBeforeChannel = "browse";
  else if (!viewPlayer.hidden) lastPageBeforeChannel = "player";

  activeChannelLogin = login;
  activeChannelInfo = null;
  activeChannelStream = null;
  switchChannelTab("home");
  switchPage("channel");

  const name = hint.displayName || login;
  if (channelHeaderTitle) channelHeaderTitle.textContent = name;
  if (channelDisplayName) channelDisplayName.textContent = name;
  if (channelStatusLine) channelStatusLine.textContent = `@${login}`;
  if (channelFollowers) channelFollowers.textContent = "フォロワー数: 取得中...";
  if (channelBio) channelBio.textContent = "";
  if (channelExternalLink) channelExternalLink.href = `https://www.twitch.tv/${encodeURIComponent(login)}`;
  if (channelHomeHero) { channelHomeHero.innerHTML = ""; channelHomeHero.hidden = true; }
  if (channelHomeRecentList) channelHomeRecentList.innerHTML = "";
  if (channelHomeRecentWrap) channelHomeRecentWrap.hidden = true;
  if (channelHomeNote) channelHomeNote.hidden = false;
  if (channelVideosList) channelVideosList.innerHTML = "";
  if (channelClipsList) channelClipsList.innerHTML = "";
  if (channelVideosEmpty) channelVideosEmpty.hidden = true;
  if (channelClipsEmpty) channelClipsEmpty.hidden = true;
  if (channelVideosMoreBtn) { channelVideosMoreBtn.hidden = true; channelVideosMoreBtn.disabled = false; channelVideosMoreBtn.textContent = "もっと見る"; }
  if (channelClipsMoreBtn) { channelClipsMoreBtn.hidden = true; channelClipsMoreBtn.disabled = false; channelClipsMoreBtn.textContent = "もっと見る"; }
  activeChannelVideosCursor = null;
  activeChannelClipsCursor = null;
  syncChannelFavButton();

  if (hint.thumbnail) {
    channelAvatarImg.src = hint.thumbnail;
    channelAvatarImg.hidden = false;
    channelAvatarFallback.hidden = true;
  } else {
    channelAvatarImg.hidden = true;
    channelAvatarFallback.hidden = false;
    channelAvatarFallback.textContent = name.slice(0, 1).toUpperCase();
  }

  if (!accessToken || !isConfiguredClientId()) {
    if (channelFollowers) channelFollowers.textContent = "ログインすると詳細・アーカイブを取得できます";
    return;
  }

  const userRes = await twitchApiFetch(`users?login=${encodeURIComponent(login)}`);
  if (activeChannelLogin !== login) return;
  const user = userRes?.data?.[0];
  if (!user) {
    if (channelFollowers) channelFollowers.textContent = "チャンネル情報を取得できませんでした";
    return;
  }
  activeChannelInfo = user;
  if (channelHeaderTitle) channelHeaderTitle.textContent = user.display_name || login;
  if (channelDisplayName) channelDisplayName.textContent = user.display_name || login;
  if (channelBio) channelBio.textContent = user.description || "";
  if (user.profile_image_url) {
    channelAvatarImg.src = user.profile_image_url;
    channelAvatarImg.hidden = false;
    channelAvatarFallback.hidden = true;
  }

  const [folRes, streamRes, vidRes, clipRes] = await Promise.all([
    twitchApiFetch(`channels/followers?broadcaster_id=${encodeURIComponent(user.id)}&first=1`),
    twitchApiFetch(`streams?user_id=${encodeURIComponent(user.id)}`),
    twitchApiFetch(`videos?user_id=${encodeURIComponent(user.id)}&type=archive&first=20`),
    twitchApiFetch(`clips?broadcaster_id=${encodeURIComponent(user.id)}&first=20`)
  ]);

  if (activeChannelLogin !== login) return;
  const totalFollowers = folRes?.total;
  if (channelFollowers) {
    channelFollowers.textContent = typeof totalFollowers === "number" ? `${formatViewerCount(totalFollowers)}人のフォロワー` : "フォロワー数: --";
  }

  const stream = streamRes?.data?.[0] || null;
  const videos = vidRes?.data || [];
  const clips = clipRes?.data || [];
  activeChannelStream = stream;

  if (stream) {
    if (channelStatusLine) channelStatusLine.textContent = `ライブ配信中・${formatViewerCount(stream.viewer_count)}人視聴中`;
    if (channelHomeNote) channelHomeNote.hidden = true;
    if (channelHomeHero) {
      const thumb = buildVideoThumbUrl(stream.thumbnail_url, 640, 360) || `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(login)}-640x360.jpg`;
      const hero = document.createElement("button");
      hero.type = "button";
      hero.className = "channel-hero-card";
      hero.innerHTML = `<div class="channel-hero-thumb-wrap"><img class="channel-hero-thumb" src="${escapeHtml(thumb)}" alt="" loading="lazy"><span class="channel-hero-live-pill">ライブ配信</span><span class="channel-hero-viewer-pill">${formatViewerCount(stream.viewer_count)}人が視聴中</span></div><div class="channel-hero-title">${escapeHtml(stream.title || "ライブ配信中")}</div><div class="channel-hero-sub">${escapeHtml(stream.game_name || "")}</div>`;
      hero.addEventListener("click", () => {
        if (channelOpenPlayerBtn) channelOpenPlayerBtn.click();
      });
      channelHomeHero.appendChild(hero);
      channelHomeHero.hidden = false;
    }
    if (videos.length > 0 && channelHomeRecentList && channelHomeRecentWrap) {
      videos.slice(0, 4).forEach((v) => channelHomeRecentList.appendChild(createVideoCardEl(v)));
      channelHomeRecentWrap.hidden = false;
    }
  } else {
    const latest = videos[0] || null;
    if (channelStatusLine) {
      channelStatusLine.textContent = latest?.created_at ? `前回の配信: ${formatRelativeTime(latest.created_at)}` : `@${login}`;
    }
    if (latest && channelHomeHero) {
      if (channelHomeNote) channelHomeNote.hidden = true;
      const thumb = buildVideoThumbUrl(latest.thumbnail_url, 640, 360);
      const ago = formatRelativeTime(latest.created_at);
      const hero = document.createElement("button");
      hero.type = "button";
      hero.className = "channel-hero-card";
      hero.innerHTML = `<div class="channel-hero-thumb-wrap">${thumb ? `<img class="channel-hero-thumb" src="${escapeHtml(thumb)}" alt="" loading="lazy">` : ""}<span class="channel-hero-duration-pill">${formatDurationText(latest.duration)}</span></div><div class="channel-hero-title">${escapeHtml(latest.title || "直近の配信アーカイブ")}</div><div class="channel-hero-sub">${ago ? ago + "・" : ""}${formatViewerCount(latest.view_count)}回視聴</div>`;
      hero.addEventListener("click", () => {
        openVideoInPlayer(latest, {
          channelLogin: login,
          displayName: activeChannelInfo?.display_name || login
        });
      });
      channelHomeHero.appendChild(hero);
      channelHomeHero.hidden = false;
    }
    if (videos.length > 1 && channelHomeRecentList && channelHomeRecentWrap) {
      videos.slice(1, 5).forEach((v) => channelHomeRecentList.appendChild(createVideoCardEl(v)));
      channelHomeRecentWrap.hidden = false;
    }
  }

  function createVideoCardEl(v) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "media-card";
    const thumb = buildVideoThumbUrl(v.thumbnail_url, 320, 180);
    const ago = formatRelativeTime(v.created_at);
    const subText = [ago, `${formatViewerCount(v.view_count)}回視聴`].filter(Boolean).join("・") + vodProgressLabel(v.id);
    card.dataset.vodId = v.id;
    card.dataset.base = subText.replace(vodProgressLabel(v.id), "");
    card.innerHTML = `<div class="media-thumb-wrap">${thumb ? `<img class="media-thumb" src="${escapeHtml(thumb)}" alt="" loading="lazy">` : ""}<span class="media-duration-badge">${formatDurationText(v.duration)}</span></div><div class="media-meta"><div class="media-title">${escapeHtml(v.title || "アーカイブ")}</div><div class="media-sub">${subText}</div></div>`;
    card.addEventListener("click", () => {
      openVideoInPlayer(v, {
        channelLogin: login,
        displayName: activeChannelInfo?.display_name || login
      });
    });
    return card;
  }

  function createClipCardEl(c) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "media-card";
    const thumb = c.thumbnail_url || "";
    const ago = formatRelativeTime(c.created_at);
    const subText = [ago, `${formatViewerCount(c.view_count)}回視聴`].filter(Boolean).join("・");
    card.innerHTML = `<div class="media-thumb-wrap">${thumb ? `<img class="media-thumb" src="${escapeHtml(thumb)}" alt="" loading="lazy">` : ""}<span class="media-duration-badge">${Math.round(Number(c.duration || 0))}s</span></div><div class="media-meta"><div class="media-title">${escapeHtml(c.title || "クリップ")}</div><div class="media-sub">${subText}</div></div>`;
    card.addEventListener("click", () => {
      if (c.url) window.open(c.url, "_blank", "noopener,noreferrer");
    });
    return card;
  }

  if (channelVideosEmpty) channelVideosEmpty.hidden = videos.length > 0;
  videos.forEach((v) => channelVideosList.appendChild(createVideoCardEl(v)));
  activeChannelVideosCursor = vidRes?.pagination?.cursor || null;
  if (channelVideosMoreBtn) {
    channelVideosMoreBtn.hidden = !activeChannelVideosCursor;
    channelVideosMoreBtn.onclick = async () => {
      if (!activeChannelVideosCursor || isLoadingMoreVideos || !activeChannelInfo) return;
      isLoadingMoreVideos = true;
      channelVideosMoreBtn.disabled = true;
      channelVideosMoreBtn.textContent = "読み込み中...";
      try {
        const res = await twitchApiFetch(`videos?user_id=${encodeURIComponent(activeChannelInfo.id)}&type=archive&first=20&after=${encodeURIComponent(activeChannelVideosCursor)}`);
        if (activeChannelLogin !== login) return;
        const more = res?.data || [];
        more.forEach((v) => channelVideosList.appendChild(createVideoCardEl(v)));
        activeChannelVideosCursor = res?.pagination?.cursor || null;
        channelVideosMoreBtn.hidden = !activeChannelVideosCursor;
      } finally {
        isLoadingMoreVideos = false;
        channelVideosMoreBtn.disabled = false;
        channelVideosMoreBtn.textContent = "もっと見る";
      }
    };
  }

  if (channelClipsEmpty) channelClipsEmpty.hidden = clips.length > 0;
  clips.forEach((c) => channelClipsList.appendChild(createClipCardEl(c)));
  activeChannelClipsCursor = clipRes?.pagination?.cursor || null;
  if (channelClipsMoreBtn) {
    channelClipsMoreBtn.hidden = !activeChannelClipsCursor;
    channelClipsMoreBtn.onclick = async () => {
      if (!activeChannelClipsCursor || isLoadingMoreClips || !activeChannelInfo) return;
      isLoadingMoreClips = true;
      channelClipsMoreBtn.disabled = true;
      channelClipsMoreBtn.textContent = "読み込み中...";
      try {
        const res = await twitchApiFetch(`clips?broadcaster_id=${encodeURIComponent(activeChannelInfo.id)}&first=20&after=${encodeURIComponent(activeChannelClipsCursor)}`);
        if (activeChannelLogin !== login) return;
        const more = res?.data || [];
        more.forEach((c) => channelClipsList.appendChild(createClipCardEl(c)));
        activeChannelClipsCursor = res?.pagination?.cursor || null;
        channelClipsMoreBtn.hidden = !activeChannelClipsCursor;
      } finally {
        isLoadingMoreClips = false;
        channelClipsMoreBtn.disabled = false;
        channelClipsMoreBtn.textContent = "もっと見る";
      }
    };
  }
}

const appVersionBadge = document.getElementById("app-version-badge");
if (appVersionBadge) appVersionBadge.textContent = APP_VERSION;

extractTokenFromHash();
if (!accessToken) accessToken = safeStorageGet(TOKEN_STORAGE_KEY) || "";
initCustomSelects(); syncAuthUI(); syncSettingsUI(); syncStatsUI(); syncAddonVisibility(); recalcDanmakuMetrics(); startStatsLoop(); showOverlayControls(false); renderHomeData(); switchPage("home");

if (channelBackBtn) channelBackBtn.addEventListener("click", () => switchPage(lastPageBeforeChannel || "home"));
if (channelFavBtn) channelFavBtn.addEventListener("click", () => {
  if (!activeChannelLogin) return;
  favoriteChannels = favoriteChannels.includes(activeChannelLogin)
    ? favoriteChannels.filter((c) => c !== activeChannelLogin)
    : [...favoriteChannels, activeChannelLogin];
  safeStorageSet(FAV_STORAGE_KEY, JSON.stringify(favoriteChannels));
  syncChannelFavButton();
  syncFavoriteButton();
});
if (channelOpenPlayerBtn) channelOpenPlayerBtn.addEventListener("click", () => {
  if (!activeChannelLogin) return;
  const s = activeChannelStream;
  openPlayerScreen(activeChannelLogin, {
    displayName: activeChannelInfo?.display_name || activeChannelLogin,
    subText: s ? `${formatViewerCount(s.viewer_count)}人視聴中${s.game_name ? "・" + s.game_name : ""}` : "Twitch Custom Player"
  });
});
if (channelLiveBanner) channelLiveBanner.addEventListener("click", () => {
  if (channelOpenPlayerBtn) channelOpenPlayerBtn.click();
});
if (channelTabHome) channelTabHome.addEventListener("click", () => switchChannelTab("home"));
if (channelTabVideos) channelTabVideos.addEventListener("click", () => switchChannelTab("videos"));
if (channelTabClips) channelTabClips.addEventListener("click", () => switchChannelTab("clips"));
const playerChannelMetaEl = document.querySelector(".player-channel-meta");
if (playerChannelMetaEl) playerChannelMetaEl.addEventListener("click", () => {
  if (currentChannel) openChannelPage(currentChannel, { displayName: playerChannelName?.textContent || currentChannel });
});


// ===== v9.7.0 追加DOM参照・VODリプレイ状態 =====
const followingAllWrap = document.getElementById("following-all-wrap");
const followingAllList = document.getElementById("following-all-list");
const vodChatPanel = document.getElementById("vod-chat-panel");
const vodChatStatus = document.getElementById("vod-chat-status");
const vodChatTimeToggle = document.getElementById("vod-chat-time-toggle");

const VOD_SHOW_TIME_STORAGE_KEY = "tcp_vod_show_time";
const TWITCH_DEFAULT_COLORS = [
  "#FF0000", "#0000FF", "#008000", "#B22222", "#FF7F50",
  "#9ACD32", "#FF4500", "#2E8B57", "#DAA520", "#D2691E",
  "#5F9EA0", "#1E90FF", "#FF69B4", "#8A2BE2", "#00FF7F"
];

function loadVodShowTime() {
  const saved = safeStorageGet(VOD_SHOW_TIME_STORAGE_KEY);
  if (saved === "0") return false;
  if (saved === "1") return true;
  return true;
}

function applyVodTimeVisibility(showTime) {
  const enabled = Boolean(showTime);
  if (vodChatPanel) vodChatPanel.classList.toggle("hide-time", !enabled);
  if (vodChatTimeToggle) vodChatTimeToggle.checked = enabled;
}

function parseColorToRgb(rawColor) {
  const s = String(rawColor || "").trim();
  if (!s) return null;

  const hexMatch = s.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex.split("").map((ch) => ch + ch).join("");
    }
    const num = Number.parseInt(hex, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  const rgbMatch = s.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*[,/]\s*[\d.]+)?\s*\)$/i);
  if (rgbMatch) {
    const r = Math.min(255, Number(rgbMatch[1]));
    const g = Math.min(255, Number(rgbMatch[2]));
    const b = Math.min(255, Number(rgbMatch[3]));
    if ([r, g, b].every(Number.isFinite)) return { r, g, b };
  }

  return null;
}

function rgbToHex(r, g, b) {
  const toHex = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function ensureReadableColor(hex) {
  const rgb = parseColorToRgb(hex);
  if (!rgb) return "#BF94FF";
  const lum = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  if (lum >= 0.35) return rgbToHex(rgb.r, rgb.g, rgb.b);
  const lift = (v) => Math.min(255, Math.round(v + (255 - v) * 0.45));
  return rgbToHex(lift(rgb.r), lift(rgb.g), lift(rgb.b));
}

function getTwitchUserColor(username, apiColor) {
  const parsedApi = parseColorToRgb(apiColor);
  if (parsedApi) {
    return ensureReadableColor(rgbToHex(parsedApi.r, parsedApi.g, parsedApi.b));
  }
  const name = String(username || "viewer").toLowerCase();
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0;
  }
  const fallbackHex = TWITCH_DEFAULT_COLORS[Math.abs(hash) % TWITCH_DEFAULT_COLORS.length];
  return ensureReadableColor(fallbackHex);
}

applyVodTimeVisibility(loadVodShowTime());
if (vodChatTimeToggle) {
  vodChatTimeToggle.addEventListener("change", () => {
    const showTime = Boolean(vodChatTimeToggle.checked);
    safeStorageSet(VOD_SHOW_TIME_STORAGE_KEY, showTime ? "1" : "0");
    applyVodTimeVisibility(showTime);
  });
}
const vodChatMessages = document.getElementById("vod-chat-messages");
const vodChatLatestBtn = document.getElementById("vod-chat-latest-btn");

let vodComments = [];
let vodCommentsReady = false;
let vodCommentIndex = 0;
let vodReplayTimerId = null;
let vodLastSeekSec = -1;
let vodLastClockSampleMs = 0;
// Twitch Player SDK の再生時刻が横画面移行後に固まる場合の補助時計。
let vodClockLastApiSec = -1;
let vodClockLastApiAt = 0;
// PLAY/PAUSEイベントを優先して、SDKのgetPaused()が不安定な場合も停止状態を保持する。
let vodPlaybackPaused = null;
let vodChatFollowLatest = true;
let vodChatScrollListenerAttached = false;
// シーク検知用にSDKから返る生の再生時刻も別途追跡する。
let vodLastRawApiSec = -1;
let vodLastRawApiAt = 0;
let vodChatUnavailableReason = "";
let vodRenderedCommentKeys = new Set();
let vodCommentKeySet = new Set();
let vodGlobalSeq = 0;
let vodLastRawSample = null;
let vodFetchGeneration = 0;
let vodFetchController = null;
let vodFetchInFlight = false;
let vodFetchDone = false;
let vodLoadedThroughSec = -1;
let vodFetchTask = null;
// Debug-only heartbeats for diagnosing VOD playback/fetch stalls.
let vodDebugReplayTickAt = 0;
let vodDebugFetchLoopAt = 0;
let vodDebugFetchCurrentSec = -1;
let vodDebugFetchWaitReason = "";
const VOD_PREFETCH_AHEAD_SEC = 120;
const VOD_PREFETCH_RESUME_GAP_SEC = 45;
const VOD_REPLAY_INTERVAL_MS = 120;

async function fetchAllFollowedChannels(userId) {
  const results = [];
  let cursor = "";
  for (let page = 0; page < 5; page++) {
    const q = `channels/followed?user_id=${encodeURIComponent(userId)}&first=100${cursor ? `&after=${encodeURIComponent(cursor)}` : ""}`;
    const res = await twitchApiFetch(q);
    const items = res?.data || [];
    results.push(...items);
    cursor = res?.pagination?.cursor || "";
    if (!cursor || items.length === 0) break;
  }
  if (results.length === 0) return [];

  const ids = Array.from(new Set(results.map((r) => r.broadcaster_id).filter(Boolean)));
  const avatarMap = new Map();
  for (let i = 0; i < ids.length; i += 100) {
    const chunk = ids.slice(i, i + 100);
    const uRes = await twitchApiFetch(`users?${chunk.map((id) => `id=${encodeURIComponent(id)}`).join("&")}`);
    (uRes?.data || []).forEach((u) => avatarMap.set(u.id, u.profile_image_url || ""));
  }

  return results.map((r) => ({
    id: r.broadcaster_id,
    login: normalizeChannel(r.broadcaster_login || r.broadcaster_name),
    displayName: r.broadcaster_name || r.broadcaster_login,
    avatar: avatarMap.get(r.broadcaster_id) || ""
  }));
}

function renderFollowingAllList(followedChannels, liveStreams) {
  if (!followingAllWrap || !followingAllList) return;
  followingAllList.innerHTML = "";

  const liveMap = new Map();
  (liveStreams || []).forEach((s) => {
    const login = normalizeChannel(s.user_login || s.user_name);
    if (login) liveMap.set(login, s);
  });

  const merged = new Map();
  (followedChannels || []).forEach((ch) => {
    if (!ch.login) return;
    const live = liveMap.get(ch.login);
    merged.set(ch.login, {
      login: ch.login,
      displayName: live?.user_name || ch.displayName || ch.login,
      avatar: live?.profile_image_url || ch.avatar || "",
      isLive: Boolean(live),
      stream: live || null
    });
  });

  if (merged.size === 0 && favoriteChannels.length > 0) {
    favoriteChannels.forEach((login) => {
      const ch = normalizeChannel(login);
      if (!ch) return;
      const live = liveMap.get(ch);
      merged.set(ch, {
        login: ch,
        displayName: live?.user_name || ch,
        avatar: live?.profile_image_url || "",
        isLive: Boolean(live),
        stream: live || null
      });
    });
  }

  const list = Array.from(merged.values()).sort((a, b) => Number(b.isLive) - Number(a.isLive));
  if (list.length === 0) {
    followingAllWrap.hidden = true;
    return;
  }

  list.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `following-avatar-item${item.isLive ? " is-live" : ""}`;

    const ring = document.createElement("div");
    ring.className = "following-avatar-ring";
    if (item.avatar) {
      const img = document.createElement("img");
      img.className = "following-avatar-img";
      img.src = item.avatar;
      img.alt = "";
      img.loading = "lazy";
      img.addEventListener("error", () => {
        const fb = document.createElement("div");
        fb.className = "following-avatar-fallback";
        fb.textContent = item.displayName.slice(0, 1).toUpperCase();
        img.replaceWith(fb);
      });
      ring.appendChild(img);
    } else {
      const fb = document.createElement("div");
      fb.className = "following-avatar-fallback";
      fb.textContent = item.displayName.slice(0, 1).toUpperCase();
      ring.appendChild(fb);
    }

    const nameEl = document.createElement("span");
    nameEl.className = "following-avatar-name";
    nameEl.textContent = item.displayName;

    const stateEl = document.createElement("span");
    stateEl.className = "following-avatar-state";
    stateEl.textContent = item.isLive ? "LIVE" : "オフライン";

    btn.appendChild(ring);
    btn.appendChild(nameEl);
    btn.appendChild(stateEl);

    btn.addEventListener("click", () => {
      openChannelPage(item.login, {
        displayName: item.displayName,
        thumbnail: item.avatar || ""
      });
    });

    followingAllList.appendChild(btn);
  });

  followingAllWrap.hidden = false;
}

function stopVodReplayLoop() {
  if (vodReplayTimerId) {
    clearInterval(vodReplayTimerId);
    vodReplayTimerId = null;
  }
  vodFetchGeneration += 1;
  if (vodFetchController) {
    try { vodFetchController.abort(); } catch {}
    vodFetchController = null;
  }
  vodFetchInFlight = false;
  vodFetchTask = null;
  vodFetchDone = false;
  vodLastSeekSec = -1;
  vodLastClockSampleMs = 0;
  vodClockLastApiSec = -1;
  vodClockLastApiAt = 0;
  vodLastRawApiSec = -1;
  vodLastRawApiAt = 0;
}

function appendVodChatMessage(comment) {
  if (!vodChatMessages) return;
  const distanceBeforeAppend = vodChatMessages.scrollHeight - vodChatMessages.clientHeight - vodChatMessages.scrollTop;
  const shouldFollowLatest = vodChatFollowLatest && distanceBeforeAppend <= 36;
  const row = document.createElement("div");
  row.className = "vod-chat-row";
  const sec = Math.max(0, Math.floor(Number(comment.offsetSec || 0)));
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");

  const t = document.createElement("span");
  t.className = "vod-chat-time";
  t.textContent = `${mm}:${ss}`;

  if (comment.isSystem) row.classList.add("is-system");
  const u = document.createElement("span");
  u.className = "vod-chat-user";
  u.textContent = comment.isSystem ? "通知" : (comment.username || "viewer");
  if (!comment.isSystem) u.style.color = getTwitchUserColor(comment.username, comment.color);

  const txt = document.createElement("span");
  txt.className = "vod-chat-text";
  const text = String(comment.text || "");
  const emotes = Array.isArray(comment.emotes)
    ? [...comment.emotes].sort((a, b) => a.start - b.start)
    : [];

  const appendTextWithThirdPartyEmotes = (segment) => {
    if (!segment) return;
    if (!settings.thirdPartyEmotes || !thirdPartyEmotes || !thirdPartyEmotes.size) {
      txt.appendChild(document.createTextNode(segment));
      return;
    }
    for (const part of segment.split(/(\s+)/)) {
      if (!part) continue;
      const thirdPartyUrl = thirdPartyEmotes.get(part);
      if (thirdPartyUrl) {
        const img = document.createElement("img");
        img.className = "vod-chat-emote";
        img.src = thirdPartyUrl;
        img.alt = part;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => img.replaceWith(document.createTextNode(part)), { once: true });
        txt.appendChild(img);
      } else {
        txt.appendChild(document.createTextNode(part));
      }
    }
  };

  let cursor = 0;
  for (const em of emotes) {
    if (!Number.isInteger(em.start) || !Number.isInteger(em.end) || em.start < cursor || em.end < em.start) continue;
    if (em.start > cursor) appendTextWithThirdPartyEmotes(text.slice(cursor, em.start));
    const img = document.createElement("img");
    img.className = "vod-chat-emote";
    img.src = em.url || `https://static-cdn.jtvnw.net/emoticons/v2/${encodeURIComponent(em.id)}/default/dark/2.0`;
    img.alt = em.name || "Twitch emote";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => img.replaceWith(document.createTextNode(em.name || "")), { once: true });
    txt.appendChild(img);
    cursor = em.end + 1;
  }
  if (cursor < text.length) appendTextWithThirdPartyEmotes(text.slice(cursor));
  if (!text && !emotes.length) txt.textContent = "";

  row.appendChild(t);
  row.appendChild(u);
  row.appendChild(txt);
  vodChatMessages.appendChild(row);
  while (vodChatMessages.children.length > 150) vodChatMessages.firstElementChild.remove();
  if (shouldFollowLatest) {
    vodChatMessages.scrollTop = vodChatMessages.scrollHeight;
    vodChatFollowLatest = true;
    if (vodChatLatestBtn) vodChatLatestBtn.hidden = true;
  } else if (vodChatLatestBtn) {
    vodChatLatestBtn.hidden = false;
  }
}

const VOD_CHAT_PROXY_URL = "https://twitch-vod-chat.cvb8rr696p.workers.dev";

function normalizeVodComment(node) {
  vodLastRawSample = node;
  const fragments = Array.isArray(node?.message?.fragments) ? node.message.fragments : [];
  let text = "";
  const emotes = [];
  for (const fragment of fragments) {
    const fragmentText = String(fragment?.text ?? "");
    const emoteData = fragment?.emote || fragment?.emoteData || null;
    const rawEmoteId = emoteData?.emoteID || emoteData?.emoteId || fragment?.emoteID || fragment?.emoteId || emoteData?.id || "";
    const emoteId = String(rawEmoteId).split(";")[0];
    const emoteName = emoteData?.name || emoteData?.token || fragmentText || "emote";
    const start = text.length;
    text += fragmentText;
    if (emoteId) {
      const customUrl = emoteData?.url || fragment?.url || "";
      emotes.push({
        id: String(emoteId),
        name: String(emoteName),
        start,
        end: Math.max(start, text.length - 1),
        url: customUrl || `https://static-cdn.jtvnw.net/emoticons/v2/${encodeURIComponent(String(emoteId))}/default/dark/2.0`
      });
    }
  }
  // fragmentsが空でも node.message.emotes 配列があるケースに対応
  if (!emotes.length && Array.isArray(node?.message?.emotes)) {
    const baseText = String(node?.message?.body || text || "");
    if (!text) text = baseText;
    for (const em of node.message.emotes) {
      const eid = em?.id || em?.emoteID || "";
      if (!eid) continue;
      const s = Number(em?.start ?? 0);
      const e = Number(em?.end ?? s);
      emotes.push({
        id: String(eid),
        name: String(em?.name || baseText.slice(s, e + 1) || "emote"),
        start: Number.isFinite(s) ? s : 0,
        end: Number.isFinite(e) ? e : 0,
        url: `https://static-cdn.jtvnw.net/emoticons/v2/${encodeURIComponent(String(eid))}/default/dark/2.0`
      });
    }
  }
  const rawText = text;
  const leadingTrim = (rawText.match(/^\s*/) || [""])[0].length;
  text = rawText.trim();
  const normalizedEmotes = emotes
    .map(e => ({
      ...e,
      start: Math.max(0, e.start - leadingTrim),
      end: Math.max(0, e.end - leadingTrim)
    }))
    .filter(e => e.id || e.url);
  const offsetSec = Number(node?.contentOffsetSeconds);
  const seq = ++vodGlobalSeq;
  const key = node?.id ? String(node.id) : `${offsetSec}|${node?.commenter?.login || node?.commenter?.displayName || ""}|${text}`;
  const isSystemNotice = isTwitchSystemNoticeNode(node, text) || /\b(?:raided with a party of|is now following|started a raid|is hosting)/i.test(text);
  return {
    key,
    seq,
    offsetSec: Number.isFinite(offsetSec) ? offsetSec : 0,
    username: node?.commenter?.displayName || node?.commenter?.login || "viewer",
    color: node?.message?.userColor || "",
    text,
    emotes: normalizedEmotes,
    isSystem: isSystemNotice
  };
}

function mergeVodCommentPage(page) {
  if (!page.length) return;
  const unique = [];
  for (const c of page) {
    if (vodCommentKeySet.has(c.key)) continue;
    vodCommentKeySet.add(c.key);
    unique.push(c);
  }
  if (!unique.length) return;
  unique.sort((a, b) => (a.offsetSec - b.offsetSec) || (a.seq - b.seq));
  const needsSort = vodComments.length > 0 && vodComments[vodComments.length - 1].offsetSec > unique[0].offsetSec;
  vodComments = vodComments.concat(unique);
  if (needsSort) {
    vodComments.sort((a, b) => (a.offsetSec - b.offsetSec) || (a.seq - b.seq));
  }
  vodLoadedThroughSec = Math.max(vodLoadedThroughSec, ...unique.map(c => c.offsetSec));
  if (vodLastSeekSec >= 0) vodCommentIndex = findVodCommentIndexAtOrAfter(vodLastSeekSec);
}

// 通信エラーと429/5xxは、1秒・2秒・4秒あけて再試行する。
async function fetchVodPage(url, signal) {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal, cache: "no-store" });
      if (attempt >= 3 || (res.status !== 429 && res.status < 500)) return res;
    } catch (error) {
      if (attempt >= 3 || signal.aborted) throw error;
    }
    await new Promise(resolve => setTimeout(resolve, 1000 * 2 ** attempt));
    if (signal.aborted) throw new DOMException("aborted", "AbortError");
  }
}

async function fetchVodCommentsBestEffort(videoId, startOffset = 0, generation = vodFetchGeneration) {
  vodFetchInFlight = true;
  const controller = new AbortController();
  vodFetchController = controller;
  // 1回の通信バーストを区切る上限。VOD全体の取得上限にはしない。
  const MAX_PAGES_PER_BATCH = 300;
  let offset = Math.max(0, Math.floor(Number(startOffset) || 0));
  let pageCount = 0;
  try {
    while (generation === vodFetchGeneration && !controller.signal.aborted) {
      vodDebugFetchLoopAt = Date.now();
      vodDebugFetchWaitReason = "";
      // 再生ループと同じ補助時計を使う。SDKのgetCurrentTime()が固まっても、
      // 実際の再生経過に合わせて先読み待機を解除できる。
      let currentSec = offset;
      try {
        const replayClockSec = getVodReplayClockSec(performance.now());
        if (Number.isFinite(replayClockSec) && replayClockSec >= 0) currentSec = replayClockSec;
        else {
          const apiSec = Number(twitchPlayer?.getCurrentTime?.());
          if (Number.isFinite(apiSec) && apiSec >= 0) currentSec = apiSec;
        }
      } catch {}
      vodDebugFetchCurrentSec = currentSec;
      // 現在位置から十分先まで読み込めたら待機し、再生に合わせて次ページを先読みする。
      if (vodLoadedThroughSec >= 0 && vodLoadedThroughSec > currentSec + VOD_PREFETCH_AHEAD_SEC) {
        vodDebugFetchWaitReason = "prefetch-wait";
        await new Promise(resolve => setTimeout(resolve, 650));
        if (generation !== vodFetchGeneration || controller.signal.aborted) break;
        try {
          const replayClockSec = getVodReplayClockSec(performance.now());
          if (Number.isFinite(replayClockSec) && replayClockSec >= 0) currentSec = replayClockSec;
          else {
            const apiSec = Number(twitchPlayer?.getCurrentTime?.());
            if (Number.isFinite(apiSec) && apiSec >= 0) currentSec = apiSec;
          }
        } catch {}
        if (currentSec > vodLoadedThroughSec - VOD_PREFETCH_RESUME_GAP_SEC) {
          offset = Math.max(offset, Math.floor(vodLoadedThroughSec));
        } else {
          continue;
        }
      }
      const params = new URLSearchParams({ videoId: String(videoId), offset: String(Math.floor(offset)) });
      const res = await fetchVodPage(`${VOD_CHAT_PROXY_URL}/?${params.toString()}`, controller.signal);
      if (!res.ok) {
        vodChatUnavailableReason = `プロキシ応答エラー (${res.status})`;
        break;
      }
      const json = await res.json();
      if (generation !== vodFetchGeneration) return;
      if (Array.isArray(json?.errors) && json.errors.length) {
        vodChatUnavailableReason = json.errors.map(e => e?.message).filter(Boolean).join(" / ") || "Twitchからチャットを取得できませんでした";
        break;
      }
      const comments = json?.data?.video?.comments;
      if (!comments) {
        vodChatUnavailableReason = "このアーカイブのチャットデータが見つかりませんでした";
        break;
      }
      const edges = Array.isArray(comments.edges) ? comments.edges : [];
      if (!edges.length) { vodFetchDone = true; break; }
      const page = [];
      let maxOffset = offset;
      for (const edge of edges) {
        const node = edge?.node;
        if (!node) continue;
        const normalized = normalizeVodComment(node);
        if (Number.isFinite(normalized.offsetSec)) maxOffset = Math.max(maxOffset, normalized.offsetSec);
        if (normalized.text || normalized.emotes.length) page.push(normalized);
      }
      const hasNew = page.some(c => !vodCommentKeySet.has(c.key));
      mergeVodCommentPage(page);
      // 表示可能な本文がないページでも、取得位置自体は進んでいる。
      // コメント件数だけを基準にすると、空ページ相当の区間で先読み位置が止まる。
      vodLoadedThroughSec = Math.max(vodLoadedThroughSec, maxOffset);
      pageCount += 1;
      // 同じ秒の取り残しを防ぐため、新しいコメントがある間は同じ秒から取り直す。
      offset = hasNew ? Math.max(offset, Math.floor(maxOffset)) : Math.max(offset, Math.floor(maxOffset)) + 1;
      // 1ページ目が届いた時点で同期を開始。以降はバックグラウンドで先読みする。
      vodCommentsReady = true;
      if (vodChatStatus) vodChatStatus.textContent = `アーカイブチャット先読み中…（${vodComments.length}件）`;
      if (comments.pageInfo?.hasNextPage === false) { vodFetchDone = true; break; }
      // 300ページごとに短く譲るが、VOD全体の取得は打ち切らない。
      // 長時間・高コメント数のアーカイブでも、数分後に永久停止しないようにする。
      if (pageCount >= MAX_PAGES_PER_BATCH) {
        pageCount = 0;
        vodDebugFetchWaitReason = "batch-yield";
        await new Promise(resolve => setTimeout(resolve, 650));
        if (generation !== vodFetchGeneration || controller.signal.aborted) break;
      }
    }
    if (generation !== vodFetchGeneration) return;
    if (!vodComments.length && !vodChatUnavailableReason) vodChatUnavailableReason = "このアーカイブの過去チャットは取得できませんでした。";
  } catch (error) {
    if (error?.name !== "AbortError" && generation === vodFetchGeneration) vodChatUnavailableReason = "プロキシ通信に失敗しました";
  } finally {
    if (generation === vodFetchGeneration) {
      vodCommentsReady = true;
      vodFetchInFlight = false;
      if (vodFetchController === controller) vodFetchController = null;
      if (vodChatStatus && vodChatUnavailableReason) vodChatStatus.textContent = `${vodChatUnavailableReason}（${vodComments.length}件取得済み）`;
    }
  }
}

function findVodCommentIndexAtOrAfter(seconds) {
  // offsetSec が昇順の vodComments から、指定時刻以上の最初の要素を探す。
  let low = 0;
  let high = vodComments.length;
  while (low < high) {
    const mid = (low + high) >>> 1;
    if (vodComments[mid].offsetSec < seconds) low = mid + 1;
    else high = mid;
  }
  return low;
}

// Twitch SDK の getCurrentTime() が停止しても、実際に再生中なら経過時間で補完する。
// 一時停止中は補完せず、SDK の時刻をそのまま使う。
function getVodReplayClockSec(now = performance.now()) {
  if (!twitchPlayer || !playerReady) return null;
  let apiSec;
  try { apiSec = Number(twitchPlayer.getCurrentTime?.()); } catch { return null; }
  if (!Number.isFinite(apiSec) || apiSec < 0) return null;

  let paused;
  if (typeof vodPlaybackPaused === "boolean") {
    paused = vodPlaybackPaused;
  } else {
    try { paused = !!twitchPlayer.isPaused?.(); } catch { return apiSec; }
  }
  let rate = 1;
  try {
    const value = Number(twitchPlayer.getPlaybackRate?.());
    if (Number.isFinite(value) && value > 0) rate = value;
  } catch {}

  // 初回・シーク・SDK 時刻の再開を新しい基準点として採用する。
  const apiMoved = vodClockLastApiSec < 0
    || Math.abs(apiSec - vodClockLastApiSec) > 0.15
    || apiSec < vodClockLastApiSec - 0.75;
  if (apiMoved || paused) {
    vodClockLastApiSec = apiSec;
    vodClockLastApiAt = now;
  }

  if (paused || !vodClockLastApiAt) return apiSec;

  const apiAgeMs = now - vodClockLastApiAt;
  // SDK 時刻が約1.2秒以上進まない場合だけ、再生中の経過時間で補完。
  if (apiAgeMs >= 1200) {
    const estimatedSec = vodClockLastApiSec + (apiAgeMs / 1000) * rate;
    return Math.max(apiSec, estimatedSec);
  }
  return apiSec;
}

// シークごとに、通信・取得済みデータ・再生カーソルをまとめて破棄する。
// generation が変わった後に返ってきた古い通信結果は fetch 側で採用されない。
function resetVodCommentSession(videoId, startSec, now, rawApiSec) {
  vodFetchGeneration += 1;
  const generation = vodFetchGeneration;

  if (vodFetchController) {
    try { vodFetchController.abort(); } catch {}
  }
  vodFetchController = null;
  vodFetchInFlight = false;
  vodFetchTask = null;

  vodComments = [];
  vodCommentIndex = 0;
  vodCommentKeySet = new Set();
  vodRenderedCommentKeys = new Set();
  vodCommentsReady = false;
  vodLoadedThroughSec = Math.max(-1, Math.floor(startSec) - 1);
  vodFetchDone = false;
  vodChatUnavailableReason = "";

  if (vodChatMessages) vodChatMessages.innerHTML = "";
  vodChatFollowLatest = true;
  if (vodChatLatestBtn) vodChatLatestBtn.hidden = true;
  clearAllDanmaku();
  if (vodChatStatus) vodChatStatus.textContent = `コメントを${Math.floor(startSec / 60)}分地点から再取得中…`;

  // シーク直後の時計値を新セッションの基準にする。
  vodLastSeekSec = startSec;
  vodLastClockSampleMs = now;
  if (Number.isFinite(rawApiSec)) {
    vodLastRawApiSec = rawApiSec;
    vodLastRawApiAt = now;
  } else {
    vodLastRawApiSec = -1;
    vodLastRawApiAt = 0;
  }

  vodFetchTask = fetchVodCommentsBestEffort(videoId, startSec, generation);
}

function bindVodChatFollowControls() {
  if (!vodChatMessages || vodChatScrollListenerAttached) return;
  vodChatScrollListenerAttached = true;
  vodChatMessages.addEventListener("scroll", () => {
    const distance = vodChatMessages.scrollHeight - vodChatMessages.clientHeight - vodChatMessages.scrollTop;
    vodChatFollowLatest = distance <= 36;
    if (vodChatLatestBtn) vodChatLatestBtn.hidden = vodChatFollowLatest;
  }, { passive: true });
  if (vodChatLatestBtn) {
    vodChatLatestBtn.addEventListener("click", () => {
      vodChatFollowLatest = true;
      vodChatMessages.scrollTop = vodChatMessages.scrollHeight;
      vodChatLatestBtn.hidden = true;
    });
  }
}

function startVodReplayLoop(videoId) {
  stopVodReplayLoop();
  vodComments = [];
  vodCommentsReady = false;
  vodFetchDone = false;
  vodLoadedThroughSec = -1;
  vodChatUnavailableReason = "";
  vodRenderedCommentKeys = new Set();
  vodCommentKeySet = new Set();
  vodCommentIndex = 0;
  vodLastRawApiSec = -1;
  vodLastRawApiAt = 0;
  if (vodChatPanel) { vodChatPanel.hidden = false; applyVodTimeVisibility(loadVodShowTime()); }
  if (vodChatMessages) vodChatMessages.innerHTML = "";
  vodChatFollowLatest = true;
  bindVodChatFollowControls();
  if (vodChatLatestBtn) vodChatLatestBtn.hidden = true;
  if (vodChatStatus) vodChatStatus.textContent = "アーカイブチャットを取得中…";

  vodReplayTimerId = setInterval(() => {
    vodDebugReplayTickAt = Date.now();
    // 取得完了待ちの間も時計監視を続ける。これにより取得中の連続シークも検知できる。
    if (playbackMode !== "vod" || !currentVideoId || currentVideoId !== videoId || !twitchPlayer || !playerReady) return;
    const now = performance.now();
    const clockSec = getVodReplayClockSec(now);
    if (clockSec === null || !Number.isFinite(clockSec) || clockSec < 0) return;
    const curSec = clockSec;

    const elapsed = vodLastClockSampleMs ? Math.max(0, (now - vodLastClockSampleMs) / 1000) : 0;
    let rate = 1;
    try { rate = Number(twitchPlayer.getPlaybackRate?.() || 1); } catch {}
    if (!Number.isFinite(rate) || rate <= 0) rate = 1;
    let isPaused = typeof vodPlaybackPaused === "boolean" ? vodPlaybackPaused : false;
    if (typeof vodPlaybackPaused !== "boolean") {
      try { isPaused = !!twitchPlayer.isPaused?.(); } catch {}
    }
    // 一時停止中は予測時刻も進めない。停止をシークと誤認してセッションを作り直すのも防ぐ。
    const expected = vodLastSeekSec < 0 ? curSec : vodLastSeekSec + (isPaused ? 0 : elapsed * rate);

    // 補助時計で補正した時刻だけでなく、SDKの生時刻も比較する。
    let rawApiSec = NaN;
    try { rawApiSec = Number(twitchPlayer.getCurrentTime?.()); } catch {}
    const rawElapsed = vodLastRawApiAt ? Math.max(0, (now - vodLastRawApiAt) / 1000) : 0;
    const rawExpected = vodLastRawApiSec < 0 ? rawApiSec : vodLastRawApiSec + (isPaused ? 0 : rawElapsed * rate);
    const rawMoved = Number.isFinite(rawApiSec) && vodLastRawApiSec >= 0 && Math.abs(rawApiSec - vodLastRawApiSec) > 0.35;
    const rawSeek = rawMoved && (rawApiSec < vodLastRawApiSec - 0.75 || Math.abs(rawApiSec - rawExpected) > 2.25);

    const wasSeek = vodLastSeekSec >= 0 && rawSeek;
    const isInitialSync = vodLastSeekSec < 0;
    if (Number.isFinite(rawApiSec)) {
      vodLastRawApiSec = rawApiSec;
      vodLastRawApiAt = now;
    }

    if (isInitialSync || wasSeek) {
      // 初回同期も現在位置から開始し、シーク時と同じ新規セッション方式に統一。
      resetVodCommentSession(videoId, Math.max(0, curSec + vodChatOffset()), now, rawApiSec);
      vodLastSeekSec = curSec;
    } else {
      vodLastSeekSec = curSec;
      vodLastClockSampleMs = now;
    }

    // 取得済みコメントだけを順次再生。取得中も上の時計・シーク監視は継続する。
    if (vodCommentsReady) {
      while (vodCommentIndex < vodComments.length) {
        const c = vodComments[vodCommentIndex];
        if (c.offsetSec > curSec + vodChatOffset()) break;
        vodCommentIndex += 1;
        if (vodRenderedCommentKeys.has(c.key)) continue;
        vodRenderedCommentKeys.add(c.key);
        if (isOverMaxChars(c.text) || isBlockedByNG(c.text)) continue;
        appendVodChatMessage(c);
        if (settings.enabled && !c.isSystem && !isTwitchMonetizationNotice(c.text)) spawnDanmaku(c.text, c.emotes || [], { username: c.username, color: c.color });
      }
    }

    // 取得が予期せず終了した場合のみ、現在位置の近くから再開する。
    if (vodCommentsReady && !vodFetchDone && !vodFetchController && !vodFetchInFlight && !vodChatUnavailableReason && curSec > vodLoadedThroughSec - VOD_PREFETCH_RESUME_GAP_SEC) {
      const retryStart = Math.max(Math.floor(curSec), Math.floor(vodLoadedThroughSec) + 1);
      vodFetchGeneration += 1;
      vodFetchTask = fetchVodCommentsBestEffort(videoId, retryStart, vodFetchGeneration);
    }
    if (vodChatStatus && !vodChatUnavailableReason) {
      vodChatStatus.textContent = `アーカイブチャット同期中（${vodComments.length}件取得済み${vodFetchDone ? "・取得完了" : "・先読み中"}）`;
    }
  }, VOD_REPLAY_INTERVAL_MS);
}


window.__TCP_DEBUG__ = {
  getVersion: () => APP_VERSION,
  getVodState: () => ({
    isLandscape,
    playerReady,
    playerCurrentSec: (() => { try { return Number(twitchPlayer?.getCurrentTime?.()); } catch { return null; } })(),
    replayTickAt: vodDebugReplayTickAt,
    replayTickAgeMs: vodDebugReplayTickAt ? Date.now() - vodDebugReplayTickAt : null,
    fetchLoopAt: vodDebugFetchLoopAt,
    fetchLoopAgeMs: vodDebugFetchLoopAt ? Date.now() - vodDebugFetchLoopAt : null,
    fetchCurrentSec: vodDebugFetchCurrentSec,
    fetchWaitReason: vodDebugFetchWaitReason,
    fetchInFlight: vodFetchInFlight,
    hasFetchController: Boolean(vodFetchController),
    fetchGeneration: vodFetchGeneration,
    unavailableReason: vodChatUnavailableReason,
    playbackMode,
    vodPlaybackPaused,
    currentVideoId,
    count: vodComments.length,
    index: vodCommentIndex,
    loadedThroughSec: vodLoadedThroughSec,
    fetchDone: vodFetchDone,
    lastSeekSec: vodLastSeekSec,
    sampleRaw: vodLastRawSample,
    sampleNormalized: vodComments.slice(-3)
  })
};


// ===== アーカイブ: 続きから再生 / スキップ / チャットのズレ調整 =====
const VOD_OPT_KEY = "tcp_vod_opts", VOD_POS_KEY = "tcp_vod_positions";
function readJson(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } }
function writeJson(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }
const vodOpts = Object.assign({ skipOn: true, skip: 10, offsetOn: false, offset: 0 }, readJson(VOD_OPT_KEY));
function vodChatOffset() { return vodOpts.offsetOn ? vodOpts.offset : 0; }
function vodResumeSec(id) { const p = readJson(VOD_POS_KEY)[id]; return p && p.t > 10 && !(p.d && p.t > p.d - 30) ? p.t : 0; }
function vodProgressLabel(id) { const p = readJson(VOD_POS_KEY)[id]; return p && p.d ? `・${Math.min(100, Math.round(p.t / p.d * 100))}%まで視聴` : ""; }
function saveVodPosition() {
  if (playbackMode !== "vod" || !playerReady || !twitchPlayer || !currentVideoId) return;
  let t = 0, d = 0; try { t = Number(twitchPlayer.getCurrentTime()) || 0; d = Number(twitchPlayer.getDuration?.()) || 0; } catch {}
  if (t <= 10) return;
  const all = readJson(VOD_POS_KEY);
  delete all[currentVideoId]; all[currentVideoId] = { t: Math.floor(t), d: Math.floor(d) };
  Object.keys(all).sort((a, b) => (all[a].at || 0) - (all[b].at || 0));
  all[currentVideoId].at = Date.now();
  Object.keys(all).sort((a, b) => (all[b].at || 0) - (all[a].at || 0)).slice(200).forEach(k => delete all[k]);
  writeJson(VOD_POS_KEY, all);
}
setInterval(saveVodPosition, 5000);
window.addEventListener("pagehide", saveVodPosition);
document.addEventListener("visibilitychange", saveVodPosition);

const skipBar = document.createElement("div");
skipBar.id = "vod-skip-bar"; skipBar.hidden = true;
skipBar.innerHTML = '<button type="button" data-dir="-1"></button><button type="button" data-dir="1"></button>';
let skipTarget = null, skipAt = 0;
skipBar.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn || playbackMode !== "vod" || !playerReady || !twitchPlayer) return;
  try {
    const now = Date.now();
    const base = skipTarget !== null && now - skipAt < 1000 ? skipTarget : Number(twitchPlayer.getCurrentTime()) || 0;
    skipTarget = Math.max(0, base + Number(btn.dataset.dir) * vodOpts.skip); skipAt = now;
    twitchPlayer.seek(skipTarget);
  } catch {}
});
function syncSkipBar() {
  const show = playbackMode === "vod" && vodOpts.skipOn && !viewPlayer.hidden;
  const chatWrap = document.querySelector("#view-player .chat-wrap");
  if (isLandscape) { if (skipBar.parentElement !== document.body) document.body.appendChild(skipBar); }
  else if (skipBar.nextElementSibling !== chatWrap) chatWrap.before(skipBar);
  skipBar.classList.toggle("is-fs", isLandscape);
  // 疑似横画面では黒縁側に配置。コントロールの表示状態はnativeAddonBarと同じクラスで同期。
  skipBar.classList.toggle("is-pseudo", isLandscape && !window.matchMedia("(orientation: landscape)").matches);
  skipBar.hidden = !show;
  skipBar.classList.toggle("is-controls-hidden", isLandscape && !controlsVisible);
  skipBar.children[0].textContent = `−${vodOpts.skip}秒`;
  skipBar.children[1].textContent = `+${vodOpts.skip}秒`;
}
setInterval(syncSkipBar, 300);

const vodSettings = document.getElementById("vod-settings");
function renderVodSettings() {
  vodSettings.hidden = playbackMode !== "vod";
  document.getElementById("vod-skip-on").checked = vodOpts.skipOn;
  document.getElementById("vod-offset-on").checked = vodOpts.offsetOn;
  document.getElementById("vod-skip-val").textContent = `${vodOpts.skip}秒`;
  document.getElementById("vod-offset-val").textContent = `${vodOpts.offset > 0 ? "+" : ""}${vodOpts.offset.toFixed(1)}秒`;
}
function updateVodOpts(patch) {
  const before = vodChatOffset();
  Object.assign(vodOpts, patch); writeJson(VOD_OPT_KEY, vodOpts);
  if (before !== vodChatOffset()) vodLastSeekSec = -1; // 次の同期でチャットを作り直す
  renderVodSettings(); syncSkipBar();
}
vodSettings.addEventListener("change", (e) => updateVodOpts({ [e.target.id === "vod-skip-on" ? "skipOn" : "offsetOn"]: e.target.checked }));
vodSettings.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-key]"); if (!b) return;
  const key = b.dataset.key, step = Number(b.dataset.step);
  const [min, max] = key === "skip" ? [5, 60] : [-30, 30];
  updateVodOpts({ [key]: Math.min(max, Math.max(min, vodOpts[key] + step)) });
});

// ホームの再読み込み: 連続操作防止のクールタイムは0.5秒
const homeReloadBtn = document.getElementById("home-reload-btn");
function holdReload(ms) { homeReloadBtn.disabled = true; setTimeout(() => { homeReloadBtn.disabled = false; }, ms); }
let lastReload = 0; try { lastReload = Number(sessionStorage.getItem("tcp_reload_at")) || 0; } catch {}
if (Date.now() - lastReload < 500) holdReload(500 - (Date.now() - lastReload));
homeReloadBtn.addEventListener("click", () => {
  holdReload(500); try { sessionStorage.setItem("tcp_reload_at", String(Date.now())); } catch {}
  window.location.reload();
});
