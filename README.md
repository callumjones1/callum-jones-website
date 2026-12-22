# callum-jones-website

Personal site for Callum D. Jones. Next.js static export, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

- Content: `data/*.json`
- Colours and type: tokens at the top of `app/globals.css`
- Menu: `lib/nav.js`
- Headshot: `public/images/headshot.jpg`
- CV: put a PDF in `public/` and set `"pdf": "/file.pdf"` in `data/resume.json`
- Custom domain: set it in the repo's Settings > Pages, then re-run the deploy workflow. The path prefix adjusts itself

```
npm install
npm run dev     # http://localhost:3000/
npm run build   # static output in out/
```
