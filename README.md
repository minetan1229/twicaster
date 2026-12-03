# Twicaster - TwitCasting VOD/Live Downloader

TwitCastingのVOD（アーカイブ）およびライブ配信を、指定した時間範囲でMP4としてダウンロードするChrome拡張機能です。

## 機能

- **VODダウンロード**: 公開済みのアーカイブ動画を任意の時間範囲で切り出し
- **ライブ録画**: 配信中のライブをリアルタイムで録画（遡及録画・今から録画・全録画モード）
- **現在再生時間取付**: 動画プレイヤーの現在再生時間をワンクリックで開始/終了時刻に設定
- **時間プリセット**: ±5分、±30分、±1時間、最大（全長）などのプリセットボタン
- **並列ダウンロード**: 複数セグメントを同時取得で高速化
- **リトライ機能**: ネットワークエラー時に自動リトライ（指数バックオフ）
- **進捗表示**: セグメント単位でのダウンロード/処理進捗をリアルタイム表示
- **タブ切り替えUI**: VOD / LIVE / 録画中 / 履歴 の4タブでストリーム管理
- **削除機能**: 個別削除・全削除対応

## インストール

### Chrome Web Store（準備中）
近日公開予定です。

### 開発者モードで手動インストール
1. このリポジトリをクローンまたはダウンロード
2. `npm install` で依存関係をインストール
3. `npm run build` で `dist/` フォルダにビルド
4. Chromeで `chrome://extensions/` を開く
5. 右上の「デベロッパーモード」をON
6. 「パッケージ化されていない拡張機能を読み込む」で `dist/` フォルダを選択

## 使い方

### VODダウンロード
1. TwitCastingのVODページ（例: `https://twitcasting.tv/username/movie/123456`）を開く
2. 拡張機能のポップアップを開く → 「VOD」タブにストリームが表示される
3. ストリームをクリックして詳細画面へ
4. 開始時刻・終了時刻を設定（プリセットボタンまたは直接入力）
5. 「ダウンロード」ボタンをクリック

### ライブ録画
1. TwitCastingのライブ配信ページを開く
2. ポップアップの「LIVE」タブに配信が表示される
3. ストリームをクリックして詳細画面へ
4. 録画モードを選択:
   - **過去遡及**: 遡及限界〜指定時刻（現在時刻を超えない）
   - **今から録画**: 現在時刻〜手動停止
   - **全録画**: 配信開始〜手動停止
5. 「ダウンロード」で録画開始、「停止」で終了・保存

### 現在再生時間の取得
- VOD再生中に「現在」ボタンを押すと、その時刻が開始/終了に設定されます
- HLS.jsプレーヤーにも対応

## 開発

### 必要環境
- Node.js 18+
- npm

### セットアップ
```bash
npm install
```

### 開発ビルド（ウォッチモード）
```bash
npm run dev
```

### 本番ビルド
```bash
npm run build
```

### リンター/型チェック
```bash
npm run lint
npm run typecheck
```

### リリースパッケージ作成
```bash
node scripts/package.mjs
```
`twicaster-v{version}.zip` が作成されます。

## プロジェクト構成

```
twicaster-extension/
├── src/
│   ├── background/background.ts   # Service Worker (Debugger, ネットワーク監視)
│   ├── content/content.ts         # Content Script (currentTime 取得)
│   ├── offscreen/offscreen.ts     # Offscreen Document (FFmpeg.wasm 処理)
│   ├── popup/                     # Popup UI
│   │   ├── popup.html
│   │   ├── popup.ts
│   │   └── popup.css
│   └── shared/
│       ├── types.ts               # 型定義
│       ├── hls.ts                 # HLS プレイリスト解析
│       ├── time.ts                # 時間パース/フォーマット
│       └── headers.ts             # リクエストヘッダー生成
├── manifest.json                  # MV3 Manifest
├── package.json
├── build.mjs                      # esbuild ビルドスクリプト
└── scripts/package.mjs            # リリース用 ZIP 作成
```

## 技術スタック

- **Manifest V3** Chrome Extension
- **TypeScript** + **esbuild** でビルド
- **@ffmpeg/ffmpeg** (WebAssembly) でクライアントサイド動画結合
- **chrome.debugger** API でネットワークリクエスト取得（master.m3u8 検出）
- **Offscreen Document** でCORS回避・FFmpeg処理
- **IndexedDB** (chrome.storage) で状態永続化（予定）

## 免責事項 / Disclaimer

> **免責事項 / Disclaimer**
>
> 本拡張機能は個人の学習・研究目的で作成された非公式ツールです。
> TwitCasting の利用規約・著作権・関連法令を遵守し、私的利用の範囲内でご使用ください。
> ダウンロードした動画の再配布・商用利用・権利侵害は禁止します。
> 本ツールの使用により生じたいかなる損害・トラブルについて、作者は一切責任を負いません。
> 本拡張機能は予告なく動作しなくなる可能性があります。
>
> This is an unofficial tool for personal learning/research. Respect TwitCasting ToS, copyright, and applicable laws. No redistribution or commercial use. Author assumes no liability. Functionality may break without notice.

## ライセンス

MIT License - 詳細は [LICENSE](LICENSE) を参照してください。

## 著作者

minetan1229 - [GitHub](https://github.com/minetan1229)

## リポジトリ

https://github.com/minetan1229/twicaster