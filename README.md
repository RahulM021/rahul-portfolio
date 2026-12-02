# rahul-portfolio

Personal portfolio of Rahul Maheshwad, Software Engineer at Zebra Technologies.

Skills are drawn as the layers of a full stack: filled where I use them daily at work, dashed where I am learning.

Built with Angular 22 (standalone components, signals, OnPush, new control flow) and SCSS.
No UI library; the grid is plain HTML tables.

## Run locally

```bash
npm install
npm start          # http://localhost:4200
npm test -- --watch=false
npm run build      # output in dist/rahul-portfolio/browser
```

## Edit content

All text lives in `src/app/data/profile.ts`.
To add a project, push an entry to `PROJECTS`; it appears as a new card.

## Deploy on Vercel

Framework preset: Angular. Build command `npm run build`,
output directory `dist/rahul-portfolio/browser` (also set in `vercel.json`).
