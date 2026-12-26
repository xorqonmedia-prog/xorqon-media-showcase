# XORQON MEDIA

A cinematic, mobile-first website for a growing video-editing studio. React, TypeScript, Vite and clean CSS. The Lovable preview uses TanStack Start; the separate GitHub Pages build is a **static React site** with no server, database, authentication, paid APIs, or runtime environment variables.

## Make it yours

Edit `src/config/site.ts` for the email, Instagram profile and logo URL. Current contacts are `xorqon.media@gmail.com` and `@xorqon.media`. The wordmark is temporary: add your real logo to `logoUrl`.

Portfolio items are clearly labeled thumbnail samples, not client work. Replace their image and `videoUrl` with your own thumbnail and MP4 links to enable video playback in the preview window. No client names or testimonials have been invented. The free sample is one Reel, subject to discussion and available footage.

The contact form prepares an email in the visitor's email app. The visitor must review and **press Send**. Nothing is stored or automatically sent; visitors without a configured email app can use the displayed email address directly.

## Preview locally

Install [Bun](https://bun.sh), open a terminal in this folder, and run:

```sh
bun install
bun run dev
```

## Free GitHub Pages deployment

1. Connect your project to GitHub, or upload the source to a repository. Include the `.github` folder. Keep the default branch named `main` (or change it in `.github/workflows/deploy-pages.yml`).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open **Actions → Deploy website to GitHub Pages → Run workflow**, or push a change to `main`.
5. Wait for both jobs to turn green. Open **Settings → Pages** to find your website link: `https://USERNAME.github.io/REPOSITORY/`.

The workflow automatically sets the base path for your repository. A repository called `USERNAME.github.io` uses `/`. A custom domain needs `/`: update the workflow's hosting-path step accordingly and configure the domain in GitHub Pages settings.

### Test the static production build

```sh
PAGES_BASE_PATH=/REPOSITORY/ bun run build:pages
```

For Windows PowerShell:

```powershell
$env:PAGES_BASE_PATH='/REPOSITORY/'
bun run build:pages
```

`dist-pages/` contains all files to host, including the bundled sample images. Build-time image downloads use this project's asset URLs and require internet access; the finished GitHub Pages site needs no Lovable runtime. If you later replace assets, update the pointers or the static asset bundling section of `vite.pages.config.ts` too. Never delete an asset while a pointer still references it.

Run `bun run test` for the contact and filtering rules. Run `bun run build` for the standard Lovable production build.

## Structure

- `src/components/studio-website.tsx`: reusable website sections and interactions
- `src/config/site.ts`: editable contacts and sample portfolio
- `src/styles.css`: shared dark design tokens and mobile layouts
- `src/routes/`: standard Lovable app
- `src/github-pages.tsx`, `pages.html`, `vite.pages.config.ts`: static export
- `.github/workflows/deploy-pages.yml`: automatic free GitHub deployment

No live deployment has been made until you enable Pages and run the workflow. Sample thumbnail previews do not claim to be finished videos.
