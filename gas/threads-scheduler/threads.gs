const THREADS_API = "https://graph.threads.com/v1.0";

function postToThreads(text) {
  const me = callThreads("get", "/me", { fields: "id" });

  // 1. 投稿のコンテナを作る
  const container = callThreads("post", `/${me.id}/threads`, {
    media_type: "TEXT",
    text: text,
  });

  // 2. 処理の時間を取ってから、コンテナを公開する
  Utilities.sleep(30 * 1000);
  const post = callThreads("post", `/${me.id}/threads_publish`, {
    creation_id: container.id,
  });
  return post.id;
}

function callThreads(method, path, params) {
  const props = PropertiesService.getScriptProperties();
  params.access_token = props.getProperty("THREADS_TOKEN");
  let url = THREADS_API + path;
  const options = { method: method, muteHttpExceptions: true };
  if (method === "get") {
    const query = Object.keys(params)
      .map((k) => `${k}=${encodeURIComponent(params[k])}`)
      .join("&");
    url += "?" + query;
  } else {
    options.payload = params;
  }
  const response = UrlFetchApp.fetch(url, options);
  const code = response.getResponseCode();
  const body = response.getContentText();
  if (code !== 200) {
    throw new Error(`Threads ${path} ${code}: ${body}`);
  }
  return JSON.parse(body);
}

function testPost() {
  const postId = postToThreads("GASからのテスト投稿です。");
  console.log(postId);
}
