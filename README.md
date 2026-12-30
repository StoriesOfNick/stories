# NickStories 📚

A polished, mobile-first static story reading website ready for **GitHub Pages**.

## Pages
- `index.html` — homepage with featured stories
- `library.html` — searchable, genre-filterable library
- `story.html?id=moonlit-library` — story overview and chapter list
- `read.html?id=moonlit-library&chapter=1` — chapter reader, dark mode, font size controls
- `about.html` — about page
- `404.html` — missing page fallback
- `anecdotes.html` — Anecdotes landing page linking to the Instagram highlight
- `anecdote-admin.html` — Login-gated editor for adding anecdotes

## Publish to GitHub Pages
1. Create a **public** GitHub repository, for example `story-website`.
2. Upload **all files** from this folder to the **repository root** (not a nested folder).
3. Go to **Settings → Pages → Build and deployment**.
4. Select **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
5. Open `https://YOUR-USERNAME.github.io/story-website/` once deployment finishes.

## Customize stories
Edit `data.js` and add objects to the `STORIES` array. Each story has `id`, `title`, `genre`, `emoji`, `colors`, `description`, `author`, `minutes`, and `chapters`. Each chapter has a `title` and `text` array of paragraphs. The library, story details, and reader pages automatically update.

## Notes
- No build tools or self-hosted backend are required. The shared view counter uses the hosted GoatCounter service and needs the one-time setup below.
- Dark mode and font-size preference use browser localStorage.
- The site-wide view counter uses GoatCounter so totals are shared between visitors and persist across devices. Create a free GoatCounter site, enable **Allow adding visitor counts on your website** in its settings, then set `GOATCOUNTER_ENDPOINT` near the top of `app.js` to your site's counting endpoint (for example, `https://your-code.goatcounter.com/count`). The counter is added to public page footers automatically. GoatCounter caches its public counter response for up to four hours, so displayed totals may take a little while to reflect new visits.
- Anecdotes added in the editor are saved in that browser's localStorage and appear on the Anecdotes page in that same browser. They are not automatically shared with other visitors or devices; a backend is required for site-wide publishing.
- Demo editor credentials: username `editor`, password `Story!2026`. They are Base64-obscured in `.private/admin-auth.js`, not encrypted. Because this is a static site, the login can be bypassed and the credentials can be recovered; do not use it to protect sensitive content. `.nojekyll` allows the hidden config file to be served on GitHub Pages.
- Sample stories are original demo text. Replace before public launch if desired.
- Google Fonts is optional; the site has local font fallbacks.
- All links are relative, so the site works in a GitHub Pages project repository.
