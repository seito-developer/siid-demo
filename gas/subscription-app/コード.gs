const SHEET_NAME = "サブスク一覧";

function getSheet() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
}

// 契約中の行だけを、オブジェクトの配列にする
function getActiveSubscriptions() {
  const values = getSheet().getDataRange().getValues();
  return values
    .slice(1)
    .filter((row) => row[5] === "契約中")
    .map((row) => ({
      id: row[0],
      name: row[1],
      price: row[2],
      cycle: row[3],
      paidOn: row[4],
    }));
}

// 指定した月の支払日を返す。その月に支払いが無ければ null を返す
function getPaymentDate(sub, year, month) {
  if (sub.cycle === "毎年" && sub.paidOn.getMonth() !== month) {
    return null;
  }
  const lastDay = new Date(year, month + 1, 0).getDate();
  return new Date(year, month, Math.min(sub.paidOn.getDate(), lastDay));
}

// 指定した月に支払うものを、支払日の順に並べる
function listPayments(subs, year, month) {
  return subs
    .map((sub) => ({ ...sub, date: getPaymentDate(sub, year, month) }))
    .filter((sub) => sub.date !== null)
    .sort((a, b) => a.date - b.date);
}

// 支払いの一覧を、メールに載せる文字にする
function toLines(payments) {
  if (payments.length === 0) return "ありません";
  return payments
    .map((p) => {
      const day = `${p.date.getMonth() + 1}/${p.date.getDate()}`;
      return `${day} ${p.name} ${p.price.toLocaleString()}円`;
    })
    .join("\n");
}

// メールの件名と本文を作る
function buildMail(subs, today) {
  const year = today.getFullYear();
  const month = today.getMonth();
  const next = new Date(year, month + 1, 1);

  const payments = listPayments(subs, year, month);
  const total = payments.reduce((sum, p) => sum + p.price, 0);

  const yearly = subs.filter((sub) => sub.cycle === "毎年");
  const renewals = [
    ...listPayments(yearly, year, month),
    ...listPayments(yearly, next.getFullYear(), next.getMonth()),
  ];

  return {
    subject: `${month + 1}月のサブスク：合計${total.toLocaleString()}円`,
    body: `■ 今月の支払い
${toLines(payments)}
合計 ${total.toLocaleString()}円

■ 今月と来月に更新される年払い
${toLines(renewals)}`,
  };
}

// 毎月1日のトリガーで動かす関数
function sendMonthlyMail() {
  const mail = buildMail(getActiveSubscriptions(), new Date());
  const to = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail(to, mail.subject, mail.body);
}
