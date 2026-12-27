# もしもAIに生まれたら診断

もしもあなたがAIに生まれたら、何型?
力の使い道を決めて、いくつかの質問に答える、約3分のブラウザ診断です。

- スマートフォンとPCのブラウザで遊べます。インストールは不要です
- 音あり、音なしを選べます
- 回答や結果を、自動で送信したり保存したりしません(共有ボタンを押したときだけ、共有先を開きます)
- この診断は創作です。未来の予測や、性格の科学的な測定ではありません

## ファイル
- `index.html` 本体
- `1.mp3` `2.mp3` `3.mp3` 音楽(Sunoで制作)
- `ogp.png` SNSにリンクを貼ったときの画像
- `lang.js` 英語・中国語(簡体字、繁体字)・ベトナム語の文章。日本語は `index.html` の中
- `r/` 診断結果を共有したときのページと画像(言語ごとに8種類)。開くと診断へ移る
- `en/` `zh-hans/` `zh-hant/` `vi/` 言語ごとの入口。`index.html` から `tools/make_langs.pl` で作る(直接は直さない)
- `sitemap.xml` `google….html` Google検索への登録用。消さない
- `test.html` 動作確認用

## 公開(GitHub Pages)
Settings → Pages → Source を「Deploy from a branch」、Branch を `main` と `/(root)` にして保存します。
