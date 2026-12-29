const PARENT_DOMAIN = window.location.hostname || "kachandesu15gou.github.io";

const form = document.getElementById("channel-form");
const input = document.getElementById("channel-input");
const statusMsg = document.getElementById("status-msg");

const playerWrap = document.getElementById("player-wrap") || document.querySelector(".player-wrap");
const playerBox = document.getElementById("twitch-player");
const playerPlaceholder = document.getElementById("player-placeholder");

const chatFrame = document.getElementById("twitch-chat");
const chatPlaceholder = document.getElementById("chat-placeholder");

const enterLandscapeBtn = document.getElementById("enter-landscape-btn");
const exitLandscapeBtn = document.getElementById("exit-landscape-btn");
const landscapeOverlay = document.getElementById("landscape-overlay");
const landscapeSlot = document.getElementById("landscape-player-slot");

let twitchPlayer = null;
let currentChannel = "";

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

  // 案内文を確実に非表示にする
  playerPlaceholder.classList.add("is-hidden");
  chatPlaceholder.classList.add("is-hidden");

  // チャット更新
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
    return;
  }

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

function enterLandscape() {
  if (!currentChannel) return;
  landscapeSlot.appendChild(playerBox);
  landscapeOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function exitLandscape() {
  playerWrap.appendChild(playerBox);
  landscapeOverlay.hidden = true;
  document.body.style.overflow = "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  loadChannel(input.value);
});

enterLandscapeBtn.addEventListener("click", enterLandscape);
exitLandscapeBtn.addEventListener("click", exitLandscape);

// 初回自動読み込み
loadChannel(input.value);
