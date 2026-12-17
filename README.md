# BEYOND THE CODE.

占部駿祐のエンジニア向けポートフォリオサイトです。専門学校のUI設計課題として、開発作品と技術への関心を紹介します。

[公開サイトを開く](https://ui-assignment01.vercel.app/)

## デザインコンセプト

「コードを書く、その先へ。」をテーマに、ダークネイビーとブルーのHero、明るいAbout、明暗を切り替えた2つのProject、シンプルなContactで構成しています。添付デザインカンプの情報配置とコントラストをHTML・CSSで再現しています。

## 使用技術

- HTML5 / CSS3
- Vanilla JavaScript
- 静的配信（ビルド・npmパッケージ不要）
- Vercel

## ディレクトリ構成

```text
.
├── index.html
├── css/
│   ├── style.css
│   └── animations.css
├── js/
│   ├── main.js
│   └── opening.js
├── assets/
│   └── images/       # ロゴ・作品画像を配置
├── AGENTS.md
├── SPEC.md
├── TASKS.md
└── README.md
```

## ローカルでの起動

プロジェクトルートでPythonが利用できる場合:

```powershell
py -m http.server 8000
```

ブラウザで `http://localhost:8000` を開きます。PCでは `index.html` を直接開いても、添付ロゴとオープニングを含めて閲覧できます。作品画像の設定を反映するにはHTTPサーバーを使ってください。

## 画像の差し替え

添付されたSHUNロゴの元画像は `assets/images/shun-logo.png` に配置しています。ヘッダーとfaviconの参照先は `index.html` にあり、オープニングはヘッダーと同じ画像を使います。

作品のスクリーンショットが用意できたら、次のファイル名を目安に配置してください。

| ファイル名 | 用途 |
|---|---|
| `assets/images/intelliflow.webp` | IntelliFlowの画面 |
| `assets/images/kumotalk-mobile-01.webp` | くもとーくのチャット画面 |
| `assets/images/kumotalk-mobile-02.webp` | くもとーくの一覧画面 |

配置後、`assets/images/assets.json`の対応するキーにプロジェクトルートからの相対パスを設定すると、仮表示が作品画像に切り替わります。画像が未提供のキーは`null`のままで構いません。

## プロフィール・リンクの変更

- プロフィール文、Heroコピー、Copyright：`index.html`内の該当テキストを編集します。
- GitHub：Contactセクション内の`https://github.com/Shunnsuke-cloud`を更新します。
- Zenn・Email：アドレスが決まったら「未設定」の`span`を実リンクへ置き換えます。Emailは`mailto:アドレス`を指定します。
- IntelliFlowのデモURL：Project 01の`LIVE DEMO`リンクを更新します。
- IntelliFlowのGitHub：Project 01の`GITHUB`リンクを更新します。
- くもとーくのProject・GitHubリンク：URLが確定したときに`span`を`a`へ置き換えます。

未設定の連絡先・作品URLは誤遷移しないよう、現在リンクとして動作しません。

## プロジェクトの追加

`index.html`の`#projects`内にある`article.project`を複製し、タイトル、説明、リンク、画像、技術情報を更新します。画像を使わない場合はCSS製の仮表示を残すか、不要な画面要素を削除してください。受賞歴や機能など、確認できる情報だけを掲載してください。

## Openingとアニメーション

`opening.js`は動きの軽減設定が無効なときに、初回表示で約1.5秒のオープニングを再生します。同じタブでの再表示は`sessionStorage`で抑えます。画面のクリックやTab・Escapeキーで解除でき、画像の読み込みに失敗した場合もHeroに進みます。

Blue Slashは`css/animations.css`の`.slash-trail`、`.slash-glow`、`.slash-core`の3層です。角度は`rotate(-21deg)`、移動時間は`560ms`、開始遅延は`580ms`です。発光は各レイヤーのグラデーションとぼかしで調整できます。Heroへの切り替えとオープニングの終了は`js/opening.js`のタイマー、フェード時間は`.opening-overlay`の`transition`で設定します。

スクロール表示・Hero演出は`css/animations.css`、メニュー・スクロール進捗・セクション判定は`js/main.js`で管理します。全ての演出はOSの「視差効果を減らす」設定に対応します。演出を完全に無効にする場合は`index.html`から`animations.css`と`opening.js`の読み込みを外してください。

## レスポンシブ対応

CSS Grid、Flexbox、`clamp()`、`svh`、メディアクエリを使用します。PCでは作品の説明とプレビューを横に、スマートフォンでは縦に並べます。スマートフォンのナビゲーションは開閉式で、JavaScriptが無効な場合はリンクをヘッダーに表示します。

## GitHubへの登録

GitHub上で空のリポジトリを作成し、表示されたリポジトリURLを使ってプロジェクトルートから登録します。

```powershell
git init
git add .
git commit -m "Create portfolio site"
git branch -M main
git remote add origin <GitHubリポジトリURL>
git push -u origin main
```

## Vercelへのデプロイ

現在のサイトは、静的ファイルをVercelへ直接デプロイしています。GitHub連携で公開する場合は以下の設定を使います。

1. VercelでGitHubリポジトリをImportします。
2. Framework Presetは`Other`、Root Directoryはプロジェクトルートにします。
3. Build Commandは空欄、Output Directoryは`.`（プロジェクトルート）を指定します。
4. Deployを実行します。

このサイトは静的ファイルのみで動作し、環境変数・ビルド・バックエンドを必要としません。

## 未設定・要確認

- IntelliFlowとくもとーくの実際のアプリ画面
- Zenn、Email、くもとーくの公開リンク
- SNS共有用のOGP画像
