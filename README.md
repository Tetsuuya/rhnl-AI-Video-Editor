# Rhenel's AI Video Editor Portfolio

Next.js + Tailwind CSS. Warm light theme, video cards with hover previews, a viewer with Part 1 / Part 2 tabs, and a
shareable page per video at `/work/<slug>`.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # static export -> out/
npm run preview    # serve out/ like Firebase does (needs the Firebase CLI)
npm run deploy     # build + firebase deploy --only hosting
```

## Deploying to Firebase Hosting

The site is a static export (`output: "export"`), so it runs on the free Hosting plan.

1. Install the CLI once: `npm install -g firebase-tools`, then `firebase login`.
2. Create a project at https://console.firebase.google.com (Analytics not needed).
3. Put its project ID in `.firebaserc` (replace `your-firebase-project-id`).
4. `npm run deploy`. The site goes live at `https://<project-id>.web.app`.

Link previews use `https://<project-id>.web.app` automatically. For a custom domain, set `NEXT_PUBLIC_SITE_URL`
before building.

## Editing content

- **Your info, socials, tools, "how I work" steps, hero numbers:** `src/data/site.ts`
- **Videos (titles, write-ups, specs, parts):** `src/data/work.ts`

## Videos

Web copies live in `public/videos/` (`<slug>.mp4` at 720p, `<slug>.jpg` poster, `showreel.mp4` for the hero).
They are made from the finished renders in `Video-Maker/projects/*/out` without touching the originals:

```
python scripts/make_media.py           # makes anything missing
python scripts/make_media.py --force   # redo everything
```

To add a video: add it to `VIDEOS` in `scripts/make_media.py` (source file + poster time), run the script, then add an
entry to `work` in `src/data/work.ts`.

To stream a video from YouTube instead of hosting the file, set `youtube: "VIDEO_ID"` on its part in `work.ts`.
