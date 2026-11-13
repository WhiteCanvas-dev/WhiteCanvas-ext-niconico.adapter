// ニコニコ Adapter — web-video にサイト情報を登録する

var NICO_ICON = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
  + '<rect width="24" height="24" rx="4" fill="#252525"/>'
  + '<text x="12" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">N</text>'
  + '</svg>';

var SITE_NAME = 'ニコニコ動画';

app.hooks.register('app-started', function () {
  app.webBookmark.registerSite({
    pattern: 'nicovideo.jp',
    name: SITE_NAME,
    svgIcon: NICO_ICON,
  });
  app.webBookmark.registerSite({
    pattern: 'nico.ms',
    name: SITE_NAME,
    svgIcon: NICO_ICON,
  });
});

function isNicoUrl(url) {
  return /nicovideo\.jp\/watch\/|nico\.ms\//.test(url || '');
}

// 動画の情報を書く。登録のとき・右クリックの「メタデータを再取得」・右パネルのボタンから同じ処理を呼ぶ（T191）
function fetchDetails(mediaId, url) {
  app.metadata.set(mediaId, '_web_content_type', 'video');
  // site: の絞り込みで引けるよう、バッジと同じ名前をキー site に書く（youtube.adapter と同じキー。T188）
  app.metadata.set(mediaId, 'site', SITE_NAME);
  saveViewCount(mediaId, url);
  app.metadata.set(mediaId, 'refresh', REFRESH_BUTTON, { isHtml: true });
}

// 右パネルの自分の欄に「情報を取り直す」のボタンを置く。保存する HTML なので文言は日英の両方を入れ、
// panel.css が表示言語（<html lang>）に合わせて片方を隠す。押すと preview-action が来る（T191）
var REFRESH_BUTTON = '<button type="button" class="nico-refresh" data-action="refresh">'
  + '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
  + '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>'
  + '<span class="nico-refresh__ja">情報を取り直す</span><span class="nico-refresh__en">Refresh info</span></button>';

app.hooks.register('web-bookmark:registered', function (payload) {
  if (!isNicoUrl(payload.sourceUrl)) return;
  fetchDetails(payload.mediaId, payload.sourceUrl);
});

// 右クリック「メタデータを再取得」（web-bookmark が Web ブックマークに出す）。タイトル・サムネイルは web-bookmark が
// 取り直すので、ここでは自分の情報だけ。Web ブックマークの media-indexed はこれでしか来ない（スキャンは対象にしない）
app.hooks.register('media-indexed', function (payload) {
  if (payload.mediaType !== 'web_bookmark') return;
  var item = app.media.get(payload.mediaId);
  if (!item || !isNicoUrl(item.source_url)) return;
  fetchDetails(payload.mediaId, item.source_url);
});

// 右パネルのボタン。右クリックと同じく、タイトル・サムネイルも取り直す
app.hooks.register('preview-action', function (payload) {
  if (payload.extensionId !== 'niconico.adapter' || payload.action !== 'refresh' || !payload.mediaId) return;
  var item = app.media.get(payload.mediaId);
  if (!item || !isNicoUrl(item.source_url)) return;
  fetchDetails(payload.mediaId, item.source_url);
  try {
    app.webBookmark.refetchMeta(payload.mediaId);
  } catch (e) {
    console.error('[niconico.adapter] refetchMeta error: ' + e);
  }
});


// 再生数をニコニコ動画の公開の API（getthumbinfo）から取り、数字のまま保存する。形（すべての桁 / 短く）は
// 右パネルが出すときに設定と表示言語で決める（manifest の metadataLabels の format。T190）
function saveViewCount(mediaId, url) {
  var m = /(?:nicovideo\.jp\/watch\/|nico\.ms\/)((?:sm|so|nm)\d+)/.exec(url);
  if (!m) return;
  try {
    var res = app.http.get('https://ext.nicovideo.jp/api/getthumbinfo/' + m[1]);
    if (!res.ok) return;
    var vc = /<view_counter>(\d+)<\/view_counter>/.exec(res.body);
    if (vc) app.metadata.set(mediaId, 'views', vc[1]);
  } catch (e) {
    console.error('[niconico.adapter] getthumbinfo error: ' + e);
  }
}
