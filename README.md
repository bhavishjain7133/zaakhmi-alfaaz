# ज़ख़्मी अल्फ़ाज़ · Zaakhmi Alfaaz

Bhavish Jain's poems, laid out like an anthology's contents page.

Live at **https://bhavishjain7133.github.io/zaakhmi-alfaaz/**

## Adding or changing a poem (no code)

**Option A — the editor page**

1. Open https://bhavishjain7133.github.io/zaakhmi-alfaaz/admin/
2. Choose **Sign In Using Access Token** and paste a GitHub personal access token
   (GitHub → Settings → Developer settings → Fine-grained tokens → access to the
   `zaakhmi-alfaaz` repo with *Contents: Read and write*). You only do this once per browser.
3. **Poems → New**: title, genre, paste the poem, **Save**.
   Line breaks and blank lines between stanzas are kept exactly.

**Option B — straight on GitHub**

1. Open the repo → `src/content/poems` → **Add file → Create new file**.
2. Name it like `meri-nayi-nazm.md` and paste:

```
---
title: "मेरी नई नज़्म"
genre: "मोहब्बत"
date: "December 2026"
---

पहली लाइन,
दूसरी लाइन...
```

3. **Commit changes**. To edit a poem, open its file and click the pencil.

Either way, the site rebuilds itself and the change is live in about a minute
(watch the **Actions** tab).

## Genres, name and subtitle

In the editor: **Site settings**. Or edit `src/data/settings.json` on GitHub.
Genre names in a poem must match a genre name in settings (a new one gets its own column anyway).

## Where things live

- `src/content/poems/` — one `.md` file per poem
- `src/data/settings.json` — site name, subtitle and genre list
- `public/admin/config.yml` — settings for the editor page
- `transcriptions-from-screenshots.txt` — the original read-through of the Instagram screenshots

## Running it on your own computer (optional)

```
npm install
npm run dev
```
