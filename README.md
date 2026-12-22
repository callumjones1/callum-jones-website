# callum-jones-website

Personal site for Callum D. Jones. Next.js static export, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

- Content: `data/*.json`
- Colours and type: tokens at the top of `app/globals.css`
- Menu: `lib/nav.js`
- Headshot: `public/images/headshot.jpg`
- CV: put a PDF in `public/` and set `"pdf": "/file.pdf"` in `data/resume.json`
- Custom domain: set `BASE_PATH` to `''` in `lib/base-path.js` and add `public/CNAME`

```
npm install
npm run dev     # http://localhost:3000/callum-jones-website/
npm run build   # static output in out/
```
