# 検証記録

2026-12-18、macOS環境。ベースコミット `f97ff13`。関連Issue：[#2](https://github.com/kmc2640-source/denryoku-jp/issues/2)。調査時、既存Issueなし、既存PRはマージ済みの #1 のみ。作業開始時のmainはクリーン。

## 結果

| 項目 | 結果 |
| --- | --- |
| 元の内容・順序・座標・色・画像参照 | 23ページの全既存ノードをベースコミットと比較し一致。追加ノードはunDraw 1点のみ |
| 純粋な状態管理 | 先頭・末尾境界、段階表示の逆順、入力ロック、遷移中ジャンプ、再表示、描画例外時のロック解放を通過 |
| Chromium / WebKit | 両エンジンで全23ページを61操作で順送り、61操作で逆送り。各段階でノード数・重複・表示状態を確認 |
| 6種類の遷移 | Down / Horizontal / Fade / Zoom / Up / Mask の実行中キーフレームと可視要素のアニメーションを確認 |
| 連打・逆入力・再表示 | 遷移中入力を無視、R相当のリセット、ボタン上のEnterが1操作になること、ハッシュジャンプ中断を確認 |
| モーション低減 | OS設定相当、`?still`、操作ボタン、遷移中の設定変更で最終形・情報を保持 |
| タッチ | pointerイベントによるスワイプで1段階進むことを確認（実機の手操作は未実施） |
| レスポンシブ | 1440×900、390×844。23ページの最終表示とモバイル操作部を画像で確認。16:9舞台を縮小し、操作部と分離 |
| アセット | HTTPエラー・JS例外なし。相対CSS/JS/フォント/画像をlocalhostで読込。GitHub Pagesのリポジトリ配下でもルート絶対パスに依存しない構成 |
| 画像・フォント読込失敗 | リクエストを遮断しても本文表示と次ページへの操作が可能 |
| JavaScript無効 | 全23ページの静的原稿が読めることを確認 |
| ビルド・差分 | build.py再生成、JS構文、git diff --checkを確認 |

ブラウザ自動検証はPlaywright 1.66.1が提供するChromiumおよびWebKitを使用。テストライブラリは実行環境だけに導入し、スライドの配布・実行依存には追加していません。WebKit検証中に履歴更新のレート制限を検出し、段階表示での不要なreplaceStateを除去したうえで再検証しました。

## 変更前後の画像

同じ1440×900で、変更前は旧版の全要素表示、変更後は全ステップ開示後です。見出しの書き換えや数値の修正は行っていません。

| ページ | 変更前 | 変更後 |
| --- | --- | --- |
| 11 事業内容と背景 | ![変更前11](screenshots/before-11.png) | ![変更後11](screenshots/chromium-after-11.png) |
| 15 現状・仲間集まる | ![変更前15](screenshots/before-15.png) | ![変更後15](screenshots/chromium-after-15.png) |

[全23ページの表示一覧](screenshots/all-slides.png) / [モバイル・WebKit](screenshots/webkit-mobile.png)

## 再現方法

```sh
python3 _src/build.py
node tests/content.test.cjs
node tests/state.test.cjs
python3 -m http.server 8766 --bind 127.0.0.1
```

別ターミナルで（ブラウザ自動検証のみ任意のテスト用Playwrightが必要）：

```sh
npm install --prefix /tmp/untap-qa playwright@1.66.1
/tmp/untap-qa/node_modules/.bin/playwright install chromium webkit
NODE_PATH=/tmp/untap-qa/node_modules node tests/browser.cjs
```

`BASE_URL` と `SCREENSHOT_DIR` で検証URL・画像出力先を変更できます。公開URLへアクセスするテストではありません。画像・フォント失敗とJavaScript無効の結果は追加検証で確認しています。

## 未解決・未確認

- Chrome・Safari・Edgeの製品版それぞれでの手動確認は未実施。ChromiumはChrome/Edgeの共通基盤、WebKitはSafariの基盤ですが、製品版の検証と同一とは扱いません。
- 実機タッチ、各製品の全画面表示、印刷レイアウトの手動確認は未実施。未対応ブラウザは全画面ボタンを隠し、API失敗時は状態を通知します。
- 指定X投稿の映像は取得できず、再現未確認。60fpsの実測・保証はしていません。
- GitHub Pagesへのデプロイは行っていません。mainへの直接変更・マージも行いません。

## 要件定義を優先した修正

[要件との対応表](DESIGN_COMPLIANCE.md)。写真の原データは保持するが画面はイニシャルに変更し、読込も停止。899px以下はPC縮小をやめ、原稿・図の専用レイアウトへ変更。両エンジンで写真imgが0、メンバー8件、44px操作領域、390pxで26px見出し・グラフ・横はみ出しなしを追加検証した。

![スマホ・事業内容](screenshots/webkit-mobile-business.png)

![スマホ・メンバー](screenshots/webkit-mobile-members.png)

## 最新の発表修正（21枚・Space操作）

以下が現行版の結果。上の23枚・ボタンUIの結果は旧版の履歴。

- Chromium / WebKitで21枚をSpace 56操作で順送り、Shift+Space 56操作で逆送り。
- 全ページの背景が#F7F5F2。nav・button・select・progress・下部ヘルプはDOMに存在しない。
- 統合した質問ページ、単独紹介なし、8人の実写真、黒い点なし、QRなし、「スラックで流します」を確認。8画像すべて`complete`かつ`naturalWidth > 0`。
- 最終演出は、全面オレンジ問題提起→文字なしの中央円→上部見出し→完成サイズの「世界を獲る」の4状態。4本の衝撃波と72個のパーティクルを確認し、1.3秒後に効果DOMが0件になることを確認。
- 「世界を獲る」の要素にはWAAPIアニメーションがなく、文字のスケール・Fadeを使用していない。戻る操作で最終文言、次に上部見出しが逆順に非表示になる。
- Missionの初期線が0、Space後150msではVision説明のopacityが0、線がVision位置に到着後に説明表示。Purposeも同じ順序。再表示で線0へ戻る。
- モーション低減時は衝撃効果を省略し、最終情報を保持。モバイルの原稿表示・横はみ出しなし。全21枚の最終状態を画像保存して確認。
- 公開HTMLを相対パスだけで生成。localhostに加えて`file://`でChromium / WebKitを再検証し、サーバーなしで全操作・写真・SVG・フォントが読み込めることを確認。
- 指定コミット`8db4a7f`の`slides-v3/logo-film.js`と取り込みファイルのSHA-256が一致。Chromium / WebKitでCanvasフレームが500ms後に変化し、Rで別フレームへ戻ることを確認。モーション低減時は5.3秒地点の完成ロゴを表示。

![Visionまでの表示](screenshots/webkit-mission-vision.png)

![Purposeまでの表示](screenshots/webkit-mission-purpose.png)

| 中央円 | 上部見出し | Impact Stamp | 最終静止画 |
| --- | --- | --- | --- |
| ![中央円](screenshots/webkit-impact-circle.png) | ![上部見出し](screenshots/webkit-impact-headline.png) | ![衝撃演出](screenshots/webkit-impact-burst.png) | ![最終静止画](screenshots/webkit-impact-final.png) |

![8人の実写真](screenshots/chromium-members-photos.png)

| ロゴ演出中 | モーション低減時の完成ロゴ |
| --- | --- |
| ![ロゴ演出中](screenshots/webkit-logo-film-motion.png) | ![完成ロゴ](screenshots/webkit-logo-film-final.png) |
