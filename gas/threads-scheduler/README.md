# SNS予約投稿

スプレッドシートに書いた本文を、予約時刻に Threads へ自動で投稿するツール。

- 実行環境：Google Apps Script（V8）。スプレッドシートに紐づくスクリプト
- データ：Google スプレッドシート
- 外部 API：Threads API（Meta）
- 失敗時の通知：`MailApp`

## セットアップ

### Threads API

1. [Meta for Developers](https://developers.facebook.com) で、ユースケース「Threads APIにアクセス」のアプリを作る。
2. 権限 `threads_basic` と `threads_content_publish` を付ける。
3. 投稿する Threads アカウントを「Threadsテスター」に追加し、[Threads の設定](https://www.threads.com/settings/website_permissions)で招待を承認する。
4. ユースケースの「設定」にあるユーザートークン生成ツールで、長期アクセストークンを発行する。アカウントは公開にしておく。

### スプレッドシートとスクリプト

1. スプレッドシートに「予約投稿」シートを作り、1行目に見出しを入れる（列は `docs/ARCHITECTURE.md` の「データモデル」）。
2. 「拡張機能」→「Apps Script」を開き、`コード.gs`・`threads.gs`・`token.gs` を作って、それぞれ貼り付けて保存する。
3. 「プロジェクトの設定」で、タイムゾーンを「日本標準時」にし、「スクリプトプロパティ」の節の値を追加する。スプレッドシートのタイムゾーン（「ファイル」→「設定」）も日本にそろえる。
4. 予約時刻が過ぎた未投稿の行が無いことを確かめてから、`checkSchedule` を手動で実行し、権限を承認する。
5. 「トリガー」の2つを登録する。

## スクリプトプロパティ

| プロパティ | 用途 | シークレット |
|---|---|---|
| `THREADS_TOKEN` | Threads の長期アクセストークン。`refreshThreadsToken` が自動で上書きする | ○ |

## トリガー

| 関数 | イベントのソース | 設定 |
|---|---|---|
| `checkSchedule` | 時間主導型 | 分ベースのタイマー、5分おき |
| `refreshThreadsToken` | 時間主導型 | 週ベースのタイマー、毎週月曜日、午前9時〜10時。トークンの発行から24時間以上たってから登録する |

トリガーはコードに含まれない。エディタの「トリガー」で登録・削除する。投稿を止めるときは、`checkSchedule` のトリガーを削除する。

## 環境

| 項目 | 値 |
|---|---|
| スプレッドシートの URL | 未記入 |
| スクリプト ID | 未記入（エディタの「プロジェクトの設定」に表示される） |
| トリガーの登録 | 未記入（エディタの「トリガー」で確認できる） |
| 投稿先の Threads アカウント | 未記入 |
| Meta for Developers のアプリ | 未記入 |

シークレットの値はここに書かない。

## 反映

動いているコードは Apps Script のプロジェクトにあり、このフォルダを変更しただけでは反映されない。次のどちらかで反映する。

- **エディタで貼り替える**：スプレッドシートの「拡張機能」→「Apps Script」を開き、変更したファイルの中身を全部入れ替えて保存する。ファイル名は、このフォルダとエディタで同じ（`コード.gs`・`threads.gs`・`token.gs`）。
- **[clasp](https://github.com/google/clasp) を使う**：[Apps Script API をオン](https://script.google.com/home/usersettings)にして `npx @google/clasp login` を実行し、このフォルダに次の `.clasp.json` を作る。`npx @google/clasp pull` で取得、`npx @google/clasp push` で反映する。`push` はエディタ側の全ファイルを置き換え、`pull` はこのフォルダのファイルを上書きする。

```json
{ "scriptId": "<スクリプト ID>", "rootDir": ".", "scriptExtensions": [".gs"] }
```

時間主導型のトリガーは、保存済みの最新のコードで動く（デプロイは不要）。`checkSchedule` のトリガーを登録していると、反映したコードが5分以内に本番の投稿で使われる。

## トークンが切れたとき

「Threads API」の手順4でトークンを発行し直し、スクリプトプロパティの `THREADS_TOKEN` を入れ替える。

## ドキュメント

- [仕様](docs/SPEC.md)
- [アーキテクチャ](docs/ARCHITECTURE.md)
- [タスク](docs/TASKS.md)
- [AI エージェント向けの指示](AGENTS.md)
