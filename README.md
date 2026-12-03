<div align="center">

# Twicaster

**TwitCasting VOD & Live Stream Downloader — Chrome Extension (Manifest V3)**

<p>
  <a href="https://github.com/minetan1229/twicaster/actions/workflows/build.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/minetan1229/twicaster/build.yml?style=flat-square&label=build&color=75C46B" alt="Build Status">
  </a>
  <a href="https://github.com/minetan1229/twicaster/blob/master/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square" alt="License">
  </a>
  <img src="https://img.shields.io/badge/Manifest-V3-4285F4?style=flat-square&logo=googlechrome&logoColor=white" alt="Manifest V3">
  <img src="https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/FFmpeg.wasm-0.12-007808?style=flat-square&logo=ffmpeg&logoColor=white" alt="FFmpeg.wasm">
</p>

TwitCastingのVOD（アーカイブ）およびライブ配信を、指定した時間範囲でMP4として高速にダウンロード・録画できるChrome拡張機能です。

</div>

---

## ⚡ 主な機能

- **🎬 VODダウンロード**: 公開済みのアーカイブ動画を任意の時間範囲（`HH:MM:SS` / `MM:SS` / 秒）で切り出してMP4保存
- **🔴 ライブ録画**: 配信中のライブをリアルタイムで録画（**過去遡及** / **今から録画** / **全録画** の3モード対応）
- **⏱️ 現在再生時間のワンクリック取得**: 動画プレイヤー（HLS.js対応）の現在再生時間を開始・終了時刻へ即座に反映
- **🎛️ 時間プリセット**: `±5分` / `±30分` / `±1時間` / `最大（全長）` などのプリセットボタンで素早く範囲指定
- **🚀 高速並列ダウンロード & 自動リトライ**: 複数セグメントの並列取得と指数バックオフによる自動リトライ
- **📊 リアルタイム進捗 & キャンセル**: セグメント単位の進捗表示およびダウンロード/録画の即時停止に対応
- **🗂️ 統合ストリーム管理**: `VOD` / `LIVE` / `録画中` / `履歴` の4タブでストリームを整理・個別/一括削除
- **🛠️ デバッグモード**: 通信ステータスやログの確認、ワンクリックコピー機能を搭載

---

## 📦 インストール

### 開発者モードで手動インストール

1. リポジトリをクローンまたはダウンロードします。
   ```bash
   git clone https://github.com/minetan1229/twicaster.git
   cd twicaster
   ```
2. 依存関係をインストールし、拡張機能をビルドします。
   ```bash
   npm install
   npm run build
   ```
3. Chrome で `chrome://extensions/` を開きます。
4. 右上の **「デベロッパーモード」** を ON にします。
5. **「パッケージ化されていない拡張機能を読み込む」** をクリックし、生成された `dist/` フォルダを選択します。

---

## 📖 使い方

### VODダウンロード
1. TwitCasting の VOD ページ（例: `https://twitcasting.tv/username/movie/123456`）を開きます。
2. 拡張機能のポップアップを開き、**VOD** タブに表示されたストリームを選択します。
3. 開始時刻・終了時刻を設定します（プリセットボタン、直接入力、または再生中の「現在」ボタン）。
4. **「ダウンロード」** をクリックすると、FFmpeg.wasm により MP4 へ結合・保存されます。

### ライブ録画
1. TwitCasting のライブ配信ページを開きます。
2. ポップアップの **LIVE** タブに表示された配信を選択します。
3. 録画モードを選択して **「ダウンロード」** で録画を開始し、**「停止」** で終了・保存します。
   - **過去遡及**: 遡及限界〜指定時刻（現在時刻を超えない範囲）
   - **今から録画**: 現在時刻〜手動停止
   - **全録画**: 配信開始〜手動停止

---

## 🛠️ 開発

### 必要環境
- **Node.js** 18+（CI環境: Node.js 20）
- **npm**

### コマンド一覧

```bash
# 依存関係のインストール
npm install

# 開発ビルド（ウォッチモード）
npm run dev

# 本番ビルド（dist/ へ出力）
npm run build

# リント・型チェック
npm run lint
npm run typecheck

# リリース用 ZIP パッケージ作成（twicaster-v{version}.zip）
node scripts/package.mjs
```

---

## 🏗️ プロジェクト構成

```text
twicaster/
├── src/
│   ├── background/background.ts   # Service Worker (chrome.debugger によるネットワーク監視)
│   ├── content/content.ts         # Content Script (動画プレイヤーの currentTime 取得)
│   ├── offscreen/offscreen.ts     # Offscreen Document (FFmpeg.wasm 結合処理・CORS回避)
│   ├── popup/                     # Popup UI (HTML / TypeScript / CSS)
│   └── shared/                    # 共通モジュール (型定義, HLS解析, 時間フォーマット, ヘッダー)
├── scripts/package.js             # リリース用 ZIP 作成スクリプト
├── build.mjs                      # esbuild ビルドスクリプト
├── manifest.json                  # Chrome Extension Manifest V3
└── eslint.config.mjs              # ESLint 設定
```

### 技術スタック
- **Chrome Extension Manifest V3**
- **TypeScript** + **esbuild**
- **@ffmpeg/ffmpeg** (WebAssembly によるクライアントサイド動画結合)
- **chrome.debugger** API (`master.m3u8` 検出)
- **Offscreen Document** (CORS 回避・FFmpeg 処理)

---

## 🤝 コントリビュート

バグ報告や機能提案は [Issues](https://github.com/minetan1229/twicaster/issues) からお気軽にお寄せください。  
プルリクエストの手順については [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。

---

## ⚠️ 免責事項 / Disclaimer

> 本拡張機能は個人の学習・研究目的で作成された非公式ツールです。  
> TwitCasting の利用規約・著作権・関連法令を遵守し、私的利用の範囲内でご使用ください。  
> ダウンロードした動画の再配布・商用利用・権利侵害は禁止します。  
> 本ツールの使用により生じたいかなる損害・トラブルについて、作者は一切責任を負いません。  
> 本拡張機能は予告なく動作しなくなる可能性があります。
>
> *This is an unofficial tool for personal learning/research. Respect TwitCasting ToS, copyright, and applicable laws. No redistribution or commercial use. Author assumes no liability. Functionality may break without notice.*

---

## 📄 ライセンス

[MIT License](LICENSE) © [minetan1229](https://github.com/minetan1229)