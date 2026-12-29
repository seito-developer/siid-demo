function checkSchedule() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10 * 1000)) {
    console.log("前の実行が続いているので、今回は何もしません");
    return;
  }
  try {
    postDueRows();
  } finally {
    SpreadsheetApp.flush();
    lock.releaseLock();
  }
}

function postDueRows() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("予約投稿");
  const values = sheet.getDataRange().getValues();
  const now = new Date();

  for (let i = 1; i < values.length; i++) {
    const [status, scheduledAt, text] = values[i];
    const isDue = scheduledAt instanceof Date && scheduledAt <= now;
    if (status === "" && isDue) {
      postRow(sheet, i + 1, text);
    }
  }
}

function postRow(sheet, row, text) {
  sheet.getRange(row, 1).setValue("投稿中");
  SpreadsheetApp.flush();
  try {
    const postId = postToThreads(text);
    sheet.getRange(row, 1).setValue("済");
    sheet.getRange(row, 4).setValue(`投稿ID：${postId}`);
  } catch (e) {
    sheet.getRange(row, 1).setValue("エラー");
    sheet.getRange(row, 4).setValue(e.message);
    MailApp.sendEmail(
      Session.getEffectiveUser().getEmail(),
      "予約投稿シート：投稿に失敗した行があります",
      `${row}行目：${e.message}`
    );
  }
}
