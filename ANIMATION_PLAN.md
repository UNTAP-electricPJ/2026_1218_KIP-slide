# スライド別演出（最新版21枚）

ライト背景に統一。Spaceで次の意味単位、Shift+Spaceで戻る。操作UIは表示しない。旧2・3を統合し単独紹介を削除。

| # | 内容 | 遷移 | Spaceで表示する単位（内部key） |
| --- | --- | --- | --- |
| 1 | こんにちは | fade | half |
| 2 | 皆さん、プロジェクト何していますか？ | down | pj1 → pj2 |
| 3 | 皆さんのプロジェクト | horizontal | w0 + w1 + w2 + w3 + w4 → w5 + w6 + w7 + w8 → w9 + w10 + w11 + w12 |
| 4 | 一人ひとりの活動 | fade | 到着時に表示 |
| 5 | ソロプレナー多くないか？ | zoom | 全面オレンジで問題提起を保持 |
| 6 | 4期生内一番の団体で、世界を獲る | morph | オレンジ面→中央円（到着時）→ top → take + Impact Stamp |
| 7 | UNTAP | mask + Canvas film | commit 8db4a7f「一撃×衝撃波」を自動再生 → tag |
| 8 | 8人の仲間 | horizontal | ph-naka + name0 + role0 → ph-miya + name1 + role1 → ph-haka + name2 + role2 → ph-mura + name3 + role3 → ph-mizu + name4 + role4 → ph-saka + name5 + role5 → ph-hika + name6 + role6 → ph-hina + name7 + role7 |
| 9 | 事業内容と背景 | down | la + ta + factory → lb + tb + server-cluster → chart |
| 10 | Mission / Vision / Purpose | up | l1 + t1 + n1 → l2 + t2 + n2 |
| 11 | 私的目標 | zoom | saving-money → d1 + d0 + unit |
| 12 | web site | fade | slack |
| 13 | 現状：仲間集まる | down | s-a → office-collaboration |
| 14 | 何する | up | s-b |
| 15 | ヒアリング | mask | conversation |
| 16 | 何がしたい？ | zoom | want2 |
| 17 | アイデアを共に考える | horizontal | shared-goals → idea2 |
| 18 | 何が言いたい？ | down | say2 |
| 19 | これからも挑戦しようぜ | up | go2 |
| 20 | そして共に刺激しあおう | horizontal | to2 |
| 21 | 4期生を成長させよう | zoom | grow2 |

Missionは到着時、最初のSpaceで線が480msかけてVisionまで伸び、説明を240msで表示。次のSpaceでPurposeまで同様に伸びて説明。戻ると逆順に隠して線を戻す。モーション低減時は即時に確定。

最終メッセージは4状態。問題提起を保持し、Spaceで文言を250msで消してオレンジ面を850msで円へMorph。次のSpaceで上部見出しを500ms Fade。次のSpaceでは「世界を獲る」を拡大・縮小・Fadeなしの完成サイズで即時表示し、4本の衝撃波、72個の円・線・四角パーティクル、140ms・最大3pxの円振動を同期する。効果要素は1.3秒後に削除し、静止画を保持。戻る・再表示で状態を復元する。モーション低減時は効果を省略して文言を即時表示する。X投稿は未確認。

ロゴページは指定コミット`8db4a7f`のCanvas描画・固定シード粒子・回路から稲妻へ流れる電流・一撃・衝撃波・放電をそのまま利用し、テーマだけライトに固定する。Canvasはページ到着時に0秒から再生、離脱時に`requestAnimationFrame`と音源を停止、Rで再生成せず先頭から再生する。モーション低減時は5.3秒地点の完成形を描画する。
