# Contributing to Twicaster

ご興味をお持ちいただきありがとうございます！貢献を歓迎します。

## 開発環境のセットアップ

1. リポジトリをフォーク・クローン
2. 依存関係をインストール: `npm install`
3. 開発ビルド: `npm run dev` (ウォッチモード)
4. Chrome で `dist/` をパッケージ化されていない拡張機能として読み込み

## コード規約

- TypeScript strict mode 準拠
- ESLint + Prettier でフォーマット
- コミット前には `npm run lint` と `npm run typecheck` を通すこと

## ブランチ戦略

- `main` / `master`: 本番リリース用
- `fix/*`: バグ修正
- `feat/*`: 新機能
- `refactor/*`: リファクタリング
- `docs/*`: ドキュメント更新

## プルリクエストの流れ

1. Issue を作成（バグ報告・機能要望）
2. 対応ブランチを作成 (`fix/issue-123`, `feat/new-feature` 等)
3. 実装・テスト
4. PR 作成（ベースブランチは `main`）
5. CI が通過したらレビュー依頼
6. 承認後マージ（Squash and merge 推奨）

## コミットメッセージ規約

[Conventional Commits](https://www.conventionalcommits.org/) に準拠:

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: 新機能
- `fix`: バグ修正
- `refactor`: リファクタリング
- `docs`: ドキュメント
- `style`: フォーマットのみ
- `test`: テスト追加
- `chore`: ビルド・設定変更

Example:
```
feat(popup): add time preset buttons for live recording

Add ±5min, ±30min, ±1hour preset buttons to start/end time inputs.
Live mode includes "配信開始" and "遡及限界" presets.

Closes #42
```

## テスト

現状、自動テストは未整備です。手動テストで以下を確認してください:

- VODページで master.m3u8 検出→区間指定DL→MP4再生OK
- ライブページで media.m3u8 検出→LIVEタブ表示
- 進捗バーがセグメント単位で更新
- ネットワークエラー時にリトライ→成功または明確なエラー表示
- 現在再生時間が「現在」ボタンで取得できる
- タブ切替でフィルタ正常動作
- 削除ボタン・全削除正常動作

## 免責事項の遵守

このプロジェクトは個人の学習・研究目的です。TwitCasting の利用規約・著作権を尊重し、私的利用の範囲内で開発・テストを行ってください。

## ライセンス

MIT License。貢献されたコードも MIT License とみなされます。

## 質問・相談

Issue で気軽に質問してください。