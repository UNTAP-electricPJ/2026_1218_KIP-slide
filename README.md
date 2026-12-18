# 2026-12-18 KIP Slide

UNTAPのHTMLプレゼンテーションです。全21枚、ライト配色、Space中心の段階表示、最新のUNTAPロゴCanvas演出を収録しています。

## 開き方

1. リポジトリのZIPをダウンロードして解凍
2. ルートの `index.html` をGoogle Chromeで開く
3. Spaceで進む、Shift+Spaceまたは左矢印で戻る

ローカルサーバーやインターネット接続は不要です。画面上の操作ボタンは表示しません。

## 操作

- Space / → / ↓ / PageDown / Enter：次の説明またはスライド
- Shift+Space / ← / ↑ / PageUp / Backspace：戻る
- R：現在の演出を最初から再実行
- Home / End：先頭 / 最後
- F：全画面

## 内容

- 全面オレンジから中央円へ変形する4段階の「世界を獲る」演出
- メンバー8人の実写真
- Mission → Vision → Purposeの順次表示
- コミット`8db4a7f`の最新UNTAPロゴ「一撃×衝撃波」
- unDraw SVG、ローカルフォント、写真を含む完全オフライン構成
- モーション低減、画面サイズに合わせた表示、キーボード操作対応

## 編集と検証

```sh
python3 _src/build.py
node tests/content.test.cjs
node tests/state.test.cjs
python3 -m http.server 8766 --bind 127.0.0.1
```

編集元は `_src/`、生成物はルートの `index.html` です。

[演出割り当て](ANIMATION_PLAN.md) · [素材一覧](ASSETS.md) · [要件対応](DESIGN_COMPLIANCE.md) · [検証記録](TESTING.md)
