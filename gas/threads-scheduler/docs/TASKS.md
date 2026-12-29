# タスク

## 進行中

なし

## 未着手

なし

## 完了

| タスク | 主な実装 |
|---|---|
| Threads へのテキストの投稿 | `threads.gs` の `postToThreads`、`callThreads` |
| 予約時刻が来た行の投稿と、結果の記録 | `コード.gs` の `postDueRows`、`postRow` |
| 二重投稿の防止 | `コード.gs` の `checkSchedule`、`postRow` |
| 投稿の失敗のメール通知 | `コード.gs` の `postRow` |
| アクセストークンの自動延長 | `token.gs` の `refreshThreadsToken` |
| 5分おきの投稿と、毎週の延長の自動実行 | 時間主導型トリガー（`README.md` の「トリガー」） |
