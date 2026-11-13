**English** | [日本語](README.ja.md)

# ニコニコ Adapter

Recognizes Niconico Douga links you register as web bookmarks. It works with the core "Web ブックマーク登録" (Web bookmark) extension, which fetches the page title and thumbnail.

## What it does

- Shows the Niconico Douga icon on bookmarks from `nicovideo.jp` and `nico.ms`
- Marks `nicovideo.jp/watch/…` and `nico.ms/…` bookmarks as videos
- Records the site name, so `site:ニコニコ動画` finds these bookmarks. In the search suggestions, `site:` is under `ext:`
- Fetches the view count and shows it in the right panel
- Adds a "Refresh info" button to its section of the right panel. It fetches the details again (the view count), the title, and the thumbnail. "Refresh Metadata" in the right-click menu does the same

## How to use

Register a Niconico Douga URL with the Web bookmark button in the icon panel. Nothing else is needed.

## Settings

Change these under Settings → Extension → ニコニコ Adapter.

| Setting | What it controls | Default |
|---|---|---|
| View count | How the view count is shown: all digits (23,132,768 views) or short (23M views). It follows the display language, and switching it changes bookmarks you already registered | All digits |

## Good to know

- The view count is fetched when you register the bookmark. To update it, use "Refresh info" in the right panel or "Refresh Metadata" in the right-click menu. Bookmarks registered with 1.1.4 or earlier get it the same way.
- It does not fetch other details such as the uploader. The title and thumbnail come from the "Web ブックマーク登録" extension.
- Bookmarks registered with an older version that has no site name get it when you use "Refresh info" or "Refresh Metadata". Until then, `site:ニコニコ動画` does not find them.
- It needs the "Web ブックマーク登録" extension. In the Extension panel, it is listed under that extension.
- This extension is not bundled with WhiteCanvas. Install it from Browse in the Extension panel.

## Source

Start with `manifest.json` and `plugins/main.js`.
