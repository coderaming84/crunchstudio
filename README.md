# Crunch Studio website

https://crunchstudio.customercareone.com, served by GitHub Pages from `main` (root).

- `index.html` the game's page, `privacy-policy.html` its privacy policy, `style.css` and `site.js` shared by both. Raise their `?v=` when they change.
- `img/` art exported from the game (`friends.webp`: 8 friends × normal, squished, cheeky; `world*`, `boss*`, `screen*`), `fonts/` Unbounded and Outfit (SIL Open Font License).
- When the game is public on Google Play, replace the two "Coming soon" buttons in `index.html` with the link in the comment beside them.
- `CNAME` holds the address. The DNS record is a CNAME from `crunchstudio` to `coderaming84.github.io`.
- `app-ads.txt` is the AdMob seller file. The main domain keeps its own copy.
- `perunna/` the owner's admin page. It holds no secret; it works with the owner's GitHub key, which `login.json` keeps encrypted once password login is on. How it works: `docs/ADMIN.md` in the app's repository. Raise `?v=` in its `index.html` when `admin.js` or `admin.css` changes.
