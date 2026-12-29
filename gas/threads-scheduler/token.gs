function refreshThreadsToken() {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty("THREADS_TOKEN");
  const url = "https://graph.threads.com/refresh_access_token"
    + "?grant_type=th_refresh_token"
    + "&access_token=" + encodeURIComponent(token);

  const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const code = response.getResponseCode();
  const body = response.getContentText();
  if (code !== 200) {
    throw new Error(`トークンの延長に失敗しました（${code}）：${body}`);
  }
  const data = JSON.parse(body);
  props.setProperty("THREADS_TOKEN", data.access_token);
  const days = Math.floor(data.expires_in / 86400);
  console.log(`延長しました。あと${days}日有効です`);
}
