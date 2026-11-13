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

app.hooks.register('web-bookmark:registered', function (payload) {
  if (!payload.sourceUrl) return;
  var isNico = /nicovideo\.jp\/watch\/|nico\.ms\//.test(payload.sourceUrl);
  if (!isNico) return;
  app.metadata.set(payload.mediaId, '_web_content_type', 'video');
  // site: の絞り込みで引けるよう、バッジと同じ名前をキー site に書く（youtube.adapter と同じキー。T188）
  app.metadata.set(payload.mediaId, 'site', SITE_NAME);
  saveViewCount(payload.mediaId, payload.sourceUrl);
  console.log('[niconico.adapter] registered: ' + payload.mediaId);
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
