# Museの部屋

[部屋を開く](index.html)　·　[立ち姿を見る](turntable.html)

WebGL 2 に対応したブラウザで `index.html` を開くと、Museの部屋が表示されます。Three.js、部屋の生成処理、照明データをこのファイルに含めているため、インターネット接続やローカルサーバーは不要です。

女の子はローテーブルの前で過ごします。左の行動ボタンで行き先を選ぶか、「ランダム」で時間帯に合わせた動きを再生できます。ドラッグで視点を変え、ホイールやピンチで拡大します。最初の視点に戻すには、画面をダブルクリックします。

画面上部の「自動」では、日本時間に合わせて光が移り変わります。「朝」「昼」「夜」を押すと、その時間帯の光で部屋を見られます。「ランダム」をオンにすると、朝は水やり、昼は仕事やお茶、夜は睡眠を中心に過ごします。

ベッドに座っているときに「お昼寝」や「就寝」を選ぶと、いったん立ち上がってベッドに向き直ります。手前の角を足元へ折り返し、腰掛けてから足を滑り込ませ、横になりながら布団を胸元まで引き寄せます。昼寝や夜の睡眠から起きると、ベッドの縁に腰掛け、立って布団を直してから次の行動へ向かいます。

立ち姿や顔まわりは [turntable.html](turntable.html) で回せます。操作の詳細は [使い方](docs/usage.md) にまとめています。

## 資料

- [時間帯と行動の選択、再生バー、キーボードとタッチ操作](docs/usage.md)

## Cloudflare への公開

[Cloudflare Workers の静的アセット](https://developers.cloudflare.com/workers/static-assets/)で `index.html`、`turntable.html`、ファビコンを配信し、カスタムドメイン `room.akutazero.com` に接続します。本番の `workers.dev` URLは使いません。プレビューURLはオンのままにします。公開前に `npm run prepare-site` がこれらのファイルを `site/` へ集めます。

初回のみ、リポジトリの一番上のフォルダで `npm install` を実行します。

- `npm run dev` … 手元で確認します。
- `npm run check` … 公開せずに設定を確認します。
- `npm run deploy` … 公開します。初回は `npx wrangler login` でログインしてください。

GitHub の `main` に変更が入ったときに自動で公開したい場合は、Cloudflare のダッシュボードで Worker `muse-room` をこのリポジトリに接続します（[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)）。Worker名は `wrangler.jsonc` の `name` と一致させてください。本番ブランチは `main`、ビルドコマンドは `npm run prepare-site`、デプロイコマンドは `npx wrangler deploy` にします。プレビュービルドはオンのままにし、プレビューコマンドは `npx wrangler preview` です。`wrangler.jsonc` の `previews` ブロックが必要で、`preview_urls` は `true` です。プレビューにも部屋のページとファビコンを含めます。このPRを `main` に取り込んだあとで接続してください。

