# アーキテクチャ

## 全体構成

```mermaid
flowchart LR
  Trigger[毎週月曜のトリガー] --> Script["updateResults()"]
  Keywords[キーワードシート] --> Script
  Script <-->|Search.list / Videos.list| YouTube[YouTube Data API]
  Script -->|書き直し| Results[結果シート]
```

## ファイル

| ファイル | 内容 |
|---|---|
| `コード.gs` | すべての処理 |
| `appsscript.json` | マニフェスト（タイムゾーン、ランタイム、YouTube の拡張サービス） |

## データモデル

どちらのシートも、1行目は見出し。

「キーワード」シート

| 列 | 見出し | 内容 |
|---|---|---|
| A | キーワード | 検索する言葉 |

「結果」シート（スクリプトが書き込む。A〜G 列の2行目以降を手で編集しても、次の更新で消える）

| 列 | 見出し | 型 |
|---|---|---|
| A | キーワード | 文字列 |
| B | 題名 | 文字列 |
| C | チャンネル | 文字列 |
| D | 投稿日 | 日時（`yyyy/mm/dd` で表示） |
| E | 再生数 | 数値 |
| F | URL | 文字列 |
| G | 取得日時 | 日時（`yyyy/mm/dd hh:mm` で表示） |

消去と書き込みの対象は A〜G 列の2行目以降。

## 処理の流れ

| 関数 | 役割 |
|---|---|
| `updateResults()` | 入口。キーワードを読み、1つずつ調べて、最後にまとめて書き込む |
| `searchVideoIds(keyword)` | `YouTube.Search.list` で検索し、動画 ID の配列を返す |
| `fetchVideos(ids)` | `YouTube.Videos.list` で、題名・再生数などを取得する |
| `toRow(keyword, video, now)` | 動画1本を、「結果」シートの1行にする |
| `writeResults(rows)` | 前の結果を消して書き込み、日付の表示形式を設定する |

## YouTube Data API

| メソッド | 用途 | 1日の上限 |
|---|---|---|
| `Search.list` | キーワード検索。再生数は含まれない | 100回 |
| `Videos.list` | 再生数を含む詳細。1回に50件まで | ほかのメソッドと合わせて10,000ユニット（1回1ユニット） |

1回の更新で、キーワード1つにつき `Search.list` を1回、動画が見つかれば `Videos.list` を1回呼ぶ。上限は [YouTube の公式資料](https://developers.google.com/youtube/v3/determine_quota_cost)による。

### YouTube の規約

[開発者向けポリシー](https://developers.google.com/youtube/terms/developer-policies)のうち、このツールに関わるもの。

- 取得した情報を、更新せずに30日より長く残さない。毎週の書き直しで守っているため、更新の失敗が続くときは、原因を直すか「結果」シートの中身を消す。
- 取得した情報から、新しい指標を作らない（例：再生数÷登録者数）。
- YouTube のページをスクレイピングしない。

## 設計判断

| 判断 | 理由 |
|---|---|
| API キーを使わず、拡張サービスで呼ぶ | 認証を Apps Script に任せられ、キーの管理が要らない |
| 検索結果を、書き込む前に再生数で並べ直す | 検索結果の順番と、`Videos.list` で得た再生数の順番が一致するとは限らない |
| 全キーワードを調べてから、シートを書き直す | 途中で失敗しても、前の結果が残る |
| 履歴を残さず、毎回書き直す | 30日を超えるデータが残らない |

## 制約

- 1つのキーワードで取得に失敗すると、全体が中断し、「結果」シートは更新されない。
- キーワードが1つも無い、または動画が1本も見つからないと、「結果」シートは見出しだけになる。
- シート名を変えると、シートを取得できずエラーになる。
- トリガーの実行に失敗すると、Google からトリガーの作成者にメールが届く。
- 個人の Google アカウントでは、1回の実行は6分まで（[割り当て](https://developers.google.com/apps-script/guides/services/quotas)）。
