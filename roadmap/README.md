# B.Tech SE Roadmap

A React + TypeScript single-page roadmap app, built with Vite and styled with Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

This project is configured for GitHub Pages in two ways:

1. Manual deploy command (publishes dist to gh-pages branch):

```bash
npm run deploy
```

2. Automatic deploy via GitHub Actions on push to main using [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

### Required GitHub setting

In your repository settings:

1. Go to Settings > Pages.
2. Set Source to GitHub Actions.

After that, every push to main will build and deploy automatically.
