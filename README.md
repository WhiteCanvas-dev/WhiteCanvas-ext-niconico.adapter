**English** | [日本語](README.ja.md)

# ニコニコ Adapter

Recognizes Niconico Douga links you register as web bookmarks. It works with the core "Web ブックマーク登録" (Web bookmark) extension, which fetches the page title and thumbnail.

## What it does

- Shows the Niconico Douga icon on bookmarks from `nicovideo.jp` and `nico.ms`
- Marks `nicovideo.jp/watch/…` and `nico.ms/…` bookmarks as videos
- Records the site name, so `site:ニコニコ動画` finds these bookmarks. In the search suggestions, `site:` is under `ext:`

## How to use

Register a Niconico Douga URL with the Web bookmark button in the icon panel. Nothing else is needed.

## Good to know

- It does not fetch extra details such as the uploader or view count. The title and thumbnail come from the "Web ブックマーク登録" extension.
- The site name is recorded only for bookmarks registered after you install this version. Bookmarks registered earlier are not found with `site:ニコニコ動画`.
- It needs the "Web ブックマーク登録" extension. In the Extension panel, it is listed under that extension.
- This extension is not bundled with WhiteCanvas. Install it from Browse in the Extension panel.

## Source

Start with `manifest.json` and `plugins/main.js`.
