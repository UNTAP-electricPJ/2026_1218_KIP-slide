# 追加アセット

| パス | 元作品・作者 | 公式取得元 | 変更 | 使用箇所 |
| --- | --- | --- | --- | --- |
| `_src/assets/office-collaboration.svg` | Office Collaboration / Katerina Limpitsouni（unDraw） | https://cdn.undraw.co/illustration/office-collaboration_l43i.svg | `#6c63ff` を既存アクセント `#FF5F00` に変更 | 15「現状：仲間集まる」の2つ目の表示ステップ |

取得日：2026-12-18。作品は [unDraw公式一覧](https://undraw.co/illustrations) の Office Collaboration で確認しました。[公式ライセンス](https://undraw.co/license) に基づく、プレゼンテーション内の説明用イラストです。素材集・類似配布サービスとしての利用ではありません。

既存のquestions / factory / server-cluster / saving-money / conversation / shared-goals、人物写真8点、QR、フォント3点は変更していません。人物写真8点はメンバー紹介で、同寸の円形・`object-fit: cover` により表示します。QRファイルは履歴として残りますが、スライドからは参照しません。新たな外部通信先・CDN依存は追加していません。

`_src/logo-film.js`は、リポジトリ内のコミット[`8db4a7f`](https://github.com/kmc2640-source/denryoku-jp/commit/8db4a7f)にある`slides-v3/logo-film.js`をそのまま取り込んだローカル実行資産です。元演出は`logo-animation/strike-wave.html`。Canvas描画とWeb Audio合成だけで動き、外部素材への実行時依存はありません。

- 「詳しく」ページのアイコン: [Lucide](https://lucide.dev/)（ISC License、ライセンス本文は `_src/assets/LUCIDE-LICENSE.txt`）
