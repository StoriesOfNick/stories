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

## Publish to GitHub Pages
1. Create a **public** GitHub repository, for example `story-website`.
2. Upload **all files** from this folder to the **repository root** (not a nested folder).
3. Go to **Settings → Pages → Build and deployment**.
4. Select **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
5. Open `https://YOUR-USERNAME.github.io/story-website/` once deployment finishes.

## Customize stories
Edit `data.js` and add objects to the `STORIES` array. Each story has `id`, `title`, `genre`, `emoji`, `colors`, `description`, `author`, `minutes`, and `chapters`. Each chapter has a `title` and `text` array of paragraphs. The library, story details, and reader pages automatically update.

## Notes
- No build tools, backend, database, or API keys required.
- Dark mode and font-size preference use browser localStorage.
- Sample stories are original demo text. Replace before public launch if desired.
- Google Fonts is optional; the site has local font fallbacks.
- All links are relative, so the site works in a GitHub Pages project repository.
