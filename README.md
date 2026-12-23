# Likith Gowda — Personal Portfolio Website (v2)

Editorial obsidian-and-champagne static personal website designed for zero-cost hosting on Cloudflare Pages with GitHub as the source of truth.

## Highlights

- **Zero External Dependencies:** Semantic HTML5, modular CSS, and minimal vanilla JavaScript (`< 3.5 KB`). No trackers, analytics, third-party fonts, or backend.
- **Pre-Optimized Portrait Included:** Responsive watermark-free `portrait-480.webp`, `portrait-800.webp`, and progressive `portrait.jpg` (all EXIF/GPS stripped).
- **UX & Accessibility:** Active section scroll-spy, subtle reading-progress hairline, mobile drawer with backdrop & Escape/scroll-lock support, keyboard focus rings, reduced-motion safety, and clean print layout.
- **Security Headers:** Strict CSP (`default-src 'none'`, zero `'unsafe-inline'`), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, and `Permissions-Policy` in `_headers`.

## Local Preview

```bash
python3 -m http.server 8080
```

## Deploy to GitHub + Cloudflare Pages (Free)

```bash
git init -b main
git add .
git commit -m "Initial commit: Likith Gowda personal portfolio v2"
gh repo create likith007/likith-gowda-portfolio --public --source=. --remote=origin --push
npx wrangler pages project create likithgowda --production-branch=main
npx wrangler pages deploy . --project-name=likithgowda
```

## Updating Later

- **Swap portrait photo:** `python3 scripts/prepare_photo.py /path/to/new-photo.jpg`, preview locally, commit, and push.
- **Edit copy/projects/socials:** Edit `index.html`, update `<lastmod>` in `sitemap.xml`, commit, and push.
- **Backup & Restore:** Export cleanly with `git archive --format=zip -o likith-gowda-portfolio-backup.zip HEAD` or roll back to any deployment in Cloudflare Pages with one click.

## Realistic Security Limitations

Static hosting removes server and database attack surfaces, but security still relies on protecting your GitHub and Cloudflare accounts with strong unique passwords and 2FA/passkeys. Anything published on a public site is visible to crawlers, so keep phone numbers, home addresses, and private details off the site.
