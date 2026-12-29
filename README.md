# Twitch Custom Player 1号

iPhone Safari向けの試作です。Twitch公式の埋め込みプレイヤーとチャットを表示し、独自ボタンでページをCSS回転させて「疑似横画面」にします。

## ファイル
- `index.html`：画面構成
- `style.css`：黒・紫のデザインと疑似横画面
- `app.js`：チャンネル読み込み、Twitch埋め込み、横画面切替

## GitHub Pagesへの公開
1. GitHubで `twitch-custom-player` リポジトリを開く
2. `Add file` → `Upload files` を選ぶ
3. このZIPを解凍し、中にある4ファイルをアップロードする（ZIPそのものではなく、解凍したファイル）
4. `Commit changes` を押す
5. リポジトリの `Settings` → `Pages`
6. `Build and deployment` の `Source` を `Deploy from a branch` にする
7. `Branch` を `main`、フォルダを `/(root)` にして `Save`
8. 数分後に表示される `https://あなたのGitHub名.github.io/twitch-custom-player/` をSafariで開く

## 使い方
1. チャンネル名（例：shroud）を入力して「再生」
2. 「横画面にする」を押すと疑似横画面になります
3. 「縦画面に戻る」で元に戻ります

## 大切な制限
- これはiOSの画面回転ロックを解除するものではありません。WebページをCSSで回転させる試作です。
- Twitch公式プレイヤーの表示条件・最小サイズ・iOS Safariの挙動により、iPhone上で表示が崩れたり再生できない場合があります。
- Twitchの埋め込みは、公開HTTPSドメイン上で開く必要があります。`parent` は開いているサイトのホスト名から自動設定します。
- PiPボタン、画質切替、弾幕表示、Twitch全体チャット取得はこの1号にはまだ含みません。
- Twitchの広告や公式プレイヤーUIを妨害・除去する機能はありません。
