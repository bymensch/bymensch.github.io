# bymensch.xyz

Website of **bymensch**, a product & innovation studio. Live at https://bymensch.xyz

Built with [Astro](https://astro.build), which turns the files in `src/` into plain, fast HTML pages. Every push to `main` builds the site and publishes it to GitHub Pages automatically (about 1–2 minutes). There are no paid services involved.

## Files

| Path | What it holds |
|---|---|
| `src/data/site.js` | **All content:** the five offers, recommendations and contact topics |
| `src/pages/` | One file per page. `index.astro` is the homepage, `[offer]/` builds one page per offer from the data. Old service addresses forward to the new pages (see `redirects` in `astro.config.mjs`) |
| `src/layouts/Base.astro` | Shared page frame: head and meta tags, header, footer, styles, scripts |
| `src/components/` | Reusable pieces: header, footer, "Let’s talk" band |
| `src/styles/style.css` | The one stylesheet. Design tokens (colours, fonts, radii, shadows, timings) are at the top in `:root` |
| `src/scripts/` | Browser behaviour only: menus (`nav.js`), homepage interactions (`home.js`), calculator (`calculator.js`, page hidden for now as `_ai-time-calculator.astro`) |
| `public/` | Files copied as they are: images, `CNAME` (custom domain), `robots.txt` |
| `.github/workflows/deploy.yml` | Builds and publishes the site on every push to `main` |

`sitemap.xml` and the 404 page are generated too.

## Common edits

- **An offer:** in `src/data/site.js`, find it in `O`. Fields: `n` name, `l` one-line promise, `d` description, `t` timing, `why`, `g` what you walk away with, `steps` how it runs, `fit` a good fit when, `f` its formats. Adding or removing an entry adds or removes its page, menu item, homepage row and contact topic.
- **A recommendation:** `recs` in `src/data/site.js`.
- **Homepage text:** `src/pages/index.astro`.
- **Colours, fonts, spacing:** the tokens at the top of `src/styles/style.css`.
- **Quick text fixes** can be made directly on github.com: edit the file and commit, and the site rebuilds itself.

## Work on it locally

Needs [Node.js](https://nodejs.org) 22.23 or newer.

```bash
npm install
```

```bash
npm run dev
```

Opens a live preview at http://localhost:4321 that refreshes as you edit. `npm run build` makes the production version in `dist/`, and `npm run preview` serves it.

## Styles

- **Tokens:** change a value in `:root` and it changes on every page.
- **Utilities** (`pt-0`, `mt-20`, `bt` and so on) are at the bottom of the stylesheet. Pages use no inline styles.

## Logging

The site’s own code doesn’t log anything to the browser console. Console lines from Amplitude come from the embedded ADPList reviews widget, which is ADPList’s code running in its own frame.

## Domain (GoDaddy DNS)

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | bymensch.github.io |

Then in GitHub: **Settings → Pages**, check the custom domain is `bymensch.xyz` and tick **Enforce HTTPS**.

GitHub **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.

## Adding a work case

1. Copy `src/content/work/_template.md` to a new file in the same folder, e.g. `etex-ai-hackathon.md` (no `_` at the start). The file name becomes the address: `/work/etex-ai-hackathon/`.
2. Fill in the facts at the top and write the story below them.
3. Set `draft: false` and push. The case appears on `/work/`, in the tabs menu and in the sitemap. A filter appears on the Work page once two or more kinds have cases.

## Private (locked) cases

The repository is public, so a locked case never has its text committed in plain form.

1. In `src/content/work/<slug>.md`, set `locked: true` and write only the front matter (title, howto, summary and so on). These stay public on the Work page.
2. Write the case text in `private/work/<slug>.md`. The `private/` folder is ignored by git.
3. Encrypt it: `BM_PASS='your password' npm run seal`. This writes the encrypted text into the `sealed:` line. Commit and push.
4. To edit later, get the text back with `BM_PASS='your password' npm run unseal`, edit it in `private/work/`, then seal again.

Visitors enter the password on the case page, and their browser decrypts the text. It is remembered on that device, so the other cases open too. To change the password, unseal with the old one and seal with the new one. Use the same password for all cases.
