# タスク

## 進行中

なし

## 未着手

なし

## 完了

| タスク | 主な実装 |
|---|---|
| 契約中のサブスクの読み取り | `getActiveSubscriptions` |
| 月ごとの支払日の計算（毎月払い・年払い・月末の調整） | `getPaymentDate`、`listPayments` |
| 今月の支払いと、更新が近い年払いのメール | `buildMail`、`toLines`、`sendMonthlyMail` |
| 毎月1日の自動送信 | 時間主導型トリガー（`README.md` の「トリガー」） |
