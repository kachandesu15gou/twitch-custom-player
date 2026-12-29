(() => {
  "use strict";

  const player = document.getElementById("twitch-player");
  const chat = document.getElementById("twitch-chat");
  const input = document.getElementById("channel-input");
  const status = document.getElementById("status");
  const placeholder = document.getElementById("placeholder");
  const chatPlaceholder = document.getElementById("chat-placeholder");
  const rotateButton = document.getElementById("rotate-button");
  const exitButton = document.getElementById("exit-landscape");
  const loadButton = document.getElementById("load-button");

  function currentHost() {
    // GitHub Pagesなど、実際に開いているサイトのホスト名をTwitchへ渡します。
    return window.location.hostname;
  }

  function loadChannel() {
    const channel = input.value.trim().toLowerCase();
    if (!/^[a-z0-9_]{1,25}$/.test(channel)) {
      status.textContent = "チャンネル名を確認してください（英数字と _ のみ、1〜25文字）。";
      return;
    }
    const host = currentHost();
    if (!host || host === "localhost") {
      status.textContent = "HTTPSで公開したページから開いてください。";
      return;
    }

    const parent = encodeURIComponent(host);
    player.src = `https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=${parent}&muted=false`;
    player.hidden = false;
    placeholder.hidden = true;

    chat.src = `https://www.twitch.tv/embed/${encodeURIComponent(channel)}/chat?parent=${parent}&darkpopout`;
    chat.hidden = false;
    chatPlaceholder.hidden = true;

    status.textContent = `「${channel}」を読み込みました。映像が出るまで少し待ってください。`;
  }

  function enterLandscape() {
    document.body.classList.add("landscape-mode");
    rotateButton.innerHTML = "⤢ 縦画面に戻る";
    rotateButton.setAttribute("aria-label", "縦画面に戻る");
    // iOSの回転ロックを解除する機能ではなく、ページ表示をCSSで回転します。
  }

  function exitLandscape() {
    document.body.classList.remove("landscape-mode");
    rotateButton.innerHTML = "⛶ 横画面にする";
    rotateButton.setAttribute("aria-label", "横画面にする");
  }

  loadButton.addEventListener("click", loadChannel);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") loadChannel();
  });
  rotateButton.addEventListener("click", () => {
    if (document.body.classList.contains("landscape-mode")) exitLandscape();
    else enterLandscape();
  });
  exitButton.addEventListener("click", exitLandscape);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") exitLandscape();
  });
})();
