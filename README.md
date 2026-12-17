# BEYOND THE CODE.

占部駿祐のエンジニア向けポートフォリオサイトです。専門学校のUI設計課題として、開発作品と技術への関心を紹介します。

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

ブラウザで `http://localhost:8000` を開きます。HTMLを直接開く方法でも閲覧できますが、画像の自動検出とOpeningの確認にはローカルHTTPサーバーを使ってください。

## 画像の差し替え

実際の添付画像ファイルは現在のワークスペース内では確認できていません。ロゴを再生成せず、元画像を次の場所へ配置してください。

| ファイル名 | 用途 |
|---|---|
| `assets/images/logo.webp` | ヘッダー、Opening、faviconに利用 |
| `assets/images/intelliflow.webp` | IntelliFlowの画面 |
| `assets/images/kumotalk-mobile-01.webp` | くもとーくのチャット画面 |
| `assets/images/kumotalk-mobile-02.webp` | くもとーくの一覧画面 |

配置後、`assets/images/assets.json`の各キーへ相対パスを設定すると、作品画像は仮表示と置き換わり、ロゴはヘッダー・Opening・faviconに使われます。未設定キーは`null`のままで構いません。ロゴが未設定の間、ヘッダーはテキストのフォールバックを表示し、Openingはスキップします。カンプ画像そのものをページ背景として使わず、レイアウトはHTML・CSSで構成しています。

## プロフィール・リンクの変更

- プロフィール文、Heroコピー、Copyright：`index.html`内の該当テキストを編集します。
- GitHub：Contactセクション内の`https://github.com/Shunnsuke-cloud`を更新します。
- Zenn・Email：アドレスが決まったら「未設定」の`span`を実リンクへ置き換えます。Emailは`mailto:アドレス`を指定します。
- IntelliFlowのデモURL：Project 01の`LIVE DEMO`リンクを更新します。
- GitHub未設定の作品リンク、くもとーくのProjectリンク：URLが確定したときに`span`を`a`へ置き換えます。

未設定の連絡先・作品URLは誤遷移しないよう、現在リンクとして動作しません。

## プロジェクトの追加

`index.html`の`#projects`内にある`article.project`を複製し、タイトル、説明、リンク、画像、技術情報を更新します。画像を使わない場合はCSS製の仮表示を残すか、不要な画面要素を削除してください。受賞歴や機能など、確認できる情報だけを掲載してください。

## Openingとアニメーション

`opening.js`は`assets/images/logo.webp`の存在を確認し、初回かつ動きの軽減設定が無効なときだけOpeningを表示します。同一タブでは`sessionStorage`で再表示を抑えます。画像がない、ストレージが使えない、画像の読込に失敗した場合も本文の閲覧を妨げません。

Blue Slashは`css/animations.css`の`.slash-trail`、`.slash-glow`、`.slash-core`の3層です。角度は`rotate(-21deg)`、移動時間は`560ms`、開始遅延は`650ms`で調整できます。ロゴの表示時間とスプラッシュ解除時間は`js/opening.js`の`splashDuration`、フェード時間は`.opening-overlay`の`transition`で調整します。

スクロール表示・Hero演出は`css/animations.css`、メニュー・スクロール進捗・セクション判定は`js/main.js`で管理します。全ての演出はOSの「視差効果を減らす」設定に対応します。演出を完全に無効にする場合は`index.html`から`animations.css`と`opening.js`の読み込みを外してください。

## レスポンシブ対応

CSS Grid、Flexbox、`clamp()`、`svh`、メディアクエリを使用します。Projectはスマートフォンで文章と画面を縦に並べ、ナビゲーションは開閉式メニューになります。画像配置後は実素材で各画面幅を再確認してください。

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

1. VercelでGitHubリポジトリをImportします。
2. Framework Presetは`Other`、Root Directoryはプロジェクトルートにします。
3. Build Commandは空欄、Output Directoryは`.`（プロジェクトルート）を指定します。
4. Deployを実行します。

このサイトは静的ファイルのみで動作し、環境変数・ビルド・バックエンドを必要としません。本リポジトリからの本番デプロイは実行していません。

## 未設定・要確認

- 添付されたSHUNロゴとアプリ画面画像のワークスペースへの配置
- Zenn、Email、IntelliFlow GitHub、くもとーくの公開リンク
- 公開後のURL、OGP画像
- 実素材を配置した状態での最終表示確認
