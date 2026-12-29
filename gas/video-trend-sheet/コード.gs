function searchVideoIds(keyword) {
  const since = new Date();
  since.setDate(since.getDate() - 7);

  const response = YouTube.Search.list("snippet", {
    q: keyword,
    type: "video",
    order: "viewCount",
    publishedAfter: since.toISOString(),
    regionCode: "JP",
    relevanceLanguage: "ja",
    maxResults: 50,
  });
  const items = response.items || [];
  return items.map((item) => item.id.videoId);
}

function fetchVideos(ids) {
  if (ids.length === 0) {
    return [];
  }
  const response = YouTube.Videos.list("snippet,statistics", {
    id: ids.join(","),
  });
  return response.items.map((item) => ({
    title: item.snippet.title,
    channel: item.snippet.channelTitle,
    publishedAt: new Date(item.snippet.publishedAt),
    views: Number(item.statistics.viewCount || 0),
    url: `https://www.youtube.com/watch?v=${item.id}`,
  }));
}

function toRow(keyword, video, now) {
  return [
    keyword, `'${video.title}`, `'${video.channel}`,
    video.publishedAt, video.views, video.url, now,
  ];
}

function writeResults(rows) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("結果");
  sheet.getRange("A2:G").clearContent();
  if (rows.length === 0) {
    return;
  }
  sheet.getRange(2, 1, rows.length, 7).setValues(rows);
  sheet.getRange("D2:D").setNumberFormat("yyyy/mm/dd");
  sheet.getRange("G2:G").setNumberFormat("yyyy/mm/dd hh:mm");
}

function updateResults() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("キーワード");
  const values = sheet.getDataRange().getValues();
  const keywords = values.slice(1)
    .map((row) => row[0])
    .filter((keyword) => keyword !== "");

  const now = new Date();
  const rows = [];
  for (const keyword of keywords) {
    const videos = fetchVideos(searchVideoIds(keyword));
    videos.sort((a, b) => b.views - a.views);
    for (const video of videos.slice(0, 10)) {
      rows.push(toRow(keyword, video, now));
    }
  }
  writeResults(rows);
}
