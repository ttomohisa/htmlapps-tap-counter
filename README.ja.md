# Tap Counter

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-tap-counter/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-tap-counter/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-tap-counter/)

[English README](README.md)

カードをタップして、人数や在庫、周回数を数えられます。最大12個のカウンターを並べて使えるほか、「集中」で1つだけ大きく表示できます。

## 🚀 デモ

### [GitHub PagesでTap Counterを開く](https://ttomohisa.github.io/htmlapps-tap-counter/)

インストールや登録は不要です。記録はブラウザー内に保存されます。

[![カウンター3つと合計を表示したPCの一覧画面](assets/screenshot.png)](https://ttomohisa.github.io/htmlapps-tap-counter/)

スマートフォンでは、カウンターの上に「追加」「元に戻す」「共有」が並びます。画面が狭いときは「元に戻す」が矢印だけの表示になります。

[![カウンター3つと追加ボタンを表示したスマートフォンの一覧画面](assets/screenshot-mobile.png)](https://ttomohisa.github.io/htmlapps-tap-counter/)

## 主な機能

- 1ずつ増減するほか、名前と現在値をまとめて編集したり、カードを並べ替えたりできます。
- 一覧の上部にカウンターの数と合計を表示します。
- リセットや削除を含め、全カウンターで直近40回の変更を取り消せます。
- 集中モードでは、誤操作を防ぐためにカウントをロックできます。
- 集計結果をテキストで共有できます。共有に対応していない場合はコピーを試みます。
- 対応端末では、カウント時の振動（初期設定はオフ）と集中モード中のスリープ防止を設定できます。
- 1つのHTMLで日本語と英語を切り替えられます。

## すぐに使う

### Webで使う

[デモ](https://ttomohisa.github.io/htmlapps-tap-counter/)を開き、「カウンター 1」をタップします。右上の「EN」「JA」で言語を切り替えられます。

右上の「？」から「使い方と注意事項」を開き、末尾の「アプリ情報」を押すと、バージョン、MITライセンス、生成日時（UTC）を確認できます。

### ダウンロードして使う

1. GitHubで [`dist/index.html`](dist/index.html) を開き、**Download raw file** を選びます。ブラウザーの「ページを保存」では、アプリではなくGitHubの画面が保存されます。
2. 保存したHTMLをブラウザーで開くと、オフラインでもカウントや集中モードを使えます。リポジトリ直下の [`tap-counter.html`](tap-counter.html) も同じ内容です。
3. 続きから使うには、同じブラウザーで同じファイルを開きます。ブラウザーによっては記録を保存できません。保存の警告が出たら、再読み込みや終了の前に数値を控えてください。

容量の小さい[自己展開版](dist/index.self-extract.html)は、開くとブラウザー内で通常版を展開します。`DecompressionStream` に対応していないブラウザーでは通常版の `index.html` を使ってください。[オフライン動作の確認手順（英語）](VERIFY_OFFLINE.md)

## 使い方

1. カードの数字をタップすると1増えます。「−1」で1減らせます。
2. 「追加」で名前と開始値（初期値は0）を入力し、「保存」を押します。
3. カードの「集中」を押すと、その項目だけを大きく表示します。左上の矢印で一覧に戻ります。
4. 「元に戻す」で直前の変更を取り消せます。履歴は全カウンター共通で、集中モードでも別のカウンターの操作が戻る場合があります。
5. 「共有」で、各項目の名前と数値、合計を共有できます。共有できない場合はクリップボードへのコピーを試みます。共有画面でキャンセルした場合はコピーしません。

### カウンターの管理

カード右上の「…」から「カウンターを編集」を選ぶと、名前と現在値を一緒に変更できます。現在値は -999999〜999999 の整数です。1回の「元に戻す」で名前と数値の両方が戻ります。キャンセルや変更なしの保存は履歴に残りません。

「上へ移動」「下へ移動」で、名前と数値を変えずに前後のカードと入れ替えます。並び順は集計にも反映されます。「元に戻す」で1つ前の並び順に戻せます。

同じメニューから「0に戻す」「削除」を選べます。すべての数値をリセットする場合は一覧の下の「すべて0に戻す」を使います。変更や削除の前に確認画面が開きます。すでに0のカウンターを0に戻しても履歴には残りません。

最後の1個を削除すると、数値が0のカウンターが1つ用意されます。

### 集中モード

集中モードでは、設定や他のカウンターが隠れ、画面の大部分をタップして数えられます。

- 画面中央をタップ: `+1`
- **−1**: 1減らす
- **元に戻す**: 直前操作を取り消す
- **ロック**: ロックを解除するか集中モードを終了するまで、カウントと「元に戻す」を無効化
- 左上の戻るボタン: 集中モードを終了

集中モードを終了すると、キーボードのフォーカスは元のカードの「集中」に戻ります。「元に戻す」でそのカードが消えた場合は「追加」に戻ります。

設定の「集中モードで画面を消さない」は初期設定でオンです。対応環境では、集中モード中のスリープを防ぎます。

### キーボード操作

集中モードでは次のキーボード操作も利用できます。

| キー | 操作 |
| --- | --- |
| `Space` / `Enter` | 中央のタップ領域にフォーカスがあるときは +1、それ以外のボタンではその操作を実行 |
| `-` | -1 |
| `U` | 元に戻す |
| `L` | ロック / ロック解除 |
| `Esc` | 集中モードを終了 |

## GitHub Pagesで公開する

このリポジトリには、単一HTMLをビルド・検証してGitHub Pagesへ自動公開するワークフローが含まれています。

1. リポジトリ名を `htmlapps-tap-counter` としてGitHubへプッシュします。
2. **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。
3. `main` ブランチへプッシュするか、Actions画面から **Deploy GitHub Pages** を手動実行します。
4. デプロイが完了したら、**Settings → Pages** で公開先のURLを確認します。

`main` へのプッシュ時には `scripts/check-repository.ps1` が実行され、`dist/index.html` と自己展開版を再生成してから公開します。

## マージ後のタグとGitHub Release

[Publish GitHub Release](.github/workflows/release.yml) が公開するのは `ttomohisa/htmlapps-tap-counter` の `main` だけです。PRのマージを含むプッシュで実行されます。`app.config.json` のバージョンに対応するReleaseがなければ、ビルドとテストの成功後にタグとReleaseを作成し、`index.html` と `index.self-extract.html` を添付します。タグだけがある場合は、同じコミットを指すときに限りReleaseを作成します。

再実行時もタグと公開状態、HTML 2件を確認します。下書きのまま、または添付ファイルが不足している場合はエラーになります。

同じバージョンのReleaseは上書きしないため、[最新のRelease](https://github.com/ttomohisa/htmlapps-tap-counter/releases/latest) とPagesの内容が異なる場合があります。リリースするPRではマージ前にバージョンを更新してください。

## 開発とビルド

```text
.
├─ src/index.template.html          # アプリ本体のテンプレート
├─ app.config.json                  # アプリ名・バージョン・ビルド設定
├─ dependencies.json                # 依存ライブラリ定義（現在は0件）
├─ build-standalone.bat             # Windows用ビルド入口
├─ build-standalone.ps1             # 単一HTML生成
├─ scripts/
│  ├─ check-repository.ps1          # リポジトリ全体の検証
│  ├─ verify-standalone.ps1         # 通常版の検証
│  └─ verify-self-extract.ps1       # 自己展開版の検証
├─ dist/
│  ├─ index.html                    # 通常の単一HTML
│  └─ index.self-extract.html       # 自己展開版
└─ .github/workflows/
   ├─ build-standalone.yml          # Push / Pull Request時のビルド検証
   ├─ deploy-pages.yml              # mainからPagesへ自動公開
   └─ release.yml                   # 新バージョンのHTML 2種類を公開
```

Windowsでは次を実行します。

```bat
build-standalone.bat
```

リポジトリ全体の検証は次のコマンドです。

```powershell
.\scripts\check-repository.ps1
```

リポジトリ全体の検証にはNode.js 24が必要です。生成した通常版HTMLに対して回帰テストを実行します。CSS契約・DOMアダプターのテストに加え、ダイアログのスクロールは実ブラウザー・端末でも確認してください。

ビルド処理は以下を自動で行います。

- `src/index.template.html` から `dist/index.html` を生成
- アプリ設定とビルドマニフェストをHTMLへ埋め込み
- 未置換プレースホルダーを検査
- 外部ランタイムリソース参照がないことを検査
- CSPに `connect-src 'none'` が含まれることを検査
- `dist/index.self-extract.html` を生成
- 自己展開後のHTMLが通常版と一致することを検証

ビルドとアプリの利用にPython、Node.js、npmパッケージは不要です。追加パッケージ不要の動作テストを実行する場合のみ、Node.js 24以降を使用します。

```sh
node --test tests/*.test.cjs
```

CIではビルドの前に動作テストを実行します。ビルダーは `dist/index.html` と同じ内容のルート配布用 `tap-counter.html` も更新します。生成されたHTMLは直接編集しないでください。

## プライバシーと通信防止

Tap Counterはカウント処理をブラウザー内だけで行います。

- 保存できる環境では、カウンター・設定・「元に戻す」の履歴を `localStorage` に保存
- アカウント登録なし
- 解析・広告SDK・テレメトリなし
- サーバー側へのカウンターデータ保存なし
- ランタイムの外部通信をCSP `connect-src 'none'` で禁止
- 共有・コピーはユーザーが明示的に操作した場合のみ実行

デモでは、最初にGitHub PagesからHTMLを読み込みます。PC版のフッターにあるGitHubリンクを押すと外部サイトが開きます。どちらもカウンターの内容は送信しません。

## 制限事項

- サイトデータを削除するとカウンターと履歴が消えます。Web版とローカルファイルの保存先は別です。
- プライベートブラウジングなどでは、保存内容が通常より早く削除される場合があります。
- 同じページやファイルは1つのタブで使ってください。別のタブでの変更を検出すると、上書きを防ぐために保存を停止します。未保存の数値を控えてから再読み込みしてください。
- 保存データを正しく読み込めなかった場合は、元の記録を上書きしません。そのまま数えられますが、変更は保存されません。
- 振動フィードバックはブラウザー・OS・端末によって利用できない場合があります。
- Screen Wake Lockは対応ブラウザーのみ利用でき、HTTPSが必要になる場合があります。
- Web Shareやクリップボードへのコピーはブラウザーの対応状況や権限制限の影響を受けます。
- カウンターは最大12個です。
- Tap Counterは記録値を端末間で同期しません。

## 使用ライブラリ

外部ライブラリは使用していません。HTML、CSS、JavaScriptとブラウザー標準APIだけで実装しています。

対応環境では `localStorage`、Web Share、Clipboard、Vibration、Screen Wake Lockを使います。

詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を確認してください。

## コントリビューション

バグ報告や機能提案はIssueからお願いします。開発への参加方法は [CONTRIBUTING.md](CONTRIBUTING.md) を確認してください。

## ライセンス

Copyright © 2026 ttomohisa

このプロジェクトは [MIT License](LICENSE) で公開されています。

## バージョンとライセンス

ヘルプの「アプリ情報」で、このファイルの版、生成日時（UTC）、本体のライセンス全文とソースコードの入手先を確認できます。画面幅が820px以下のときも同じ場所から開けます。「バージョン情報をコピー」に含まれるのは公開ビルド情報だけです。入力内容やファイル名は含みません。
