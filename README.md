# Unlock Your Campus

An interactive Creative Thinking project about university lockers for Applied Arts students.
A static website: no build step, no account, no server code.

## Run it locally
Open `index.html` in Chrome. For the most accurate behavior (video, direct links), serve the folder instead:

    npx serve .          # or: python3 -m http.server 8080

## Deploy to a public URL (free, about 2 minutes)
**Vercel (drag and drop)**
1. Create a free account at vercel.com.
2. Install the CLI once: `npm i -g vercel`
3. In this folder run `vercel` (answer the prompts: no framework, output directory `.`), then `vercel --prod`.

**Vercel (from GitHub)**: push this folder to a GitHub repo, then "Add New Project" on vercel.com and import it. Framework preset: Other. No build command.

**Alternatives**: Netlify Drop (drag the folder onto app.netlify.com/drop), GitHub Pages, Cloudflare Pages. All work as-is over HTTPS.

Direct links work through the address hash, for example `https://your-site.vercel.app/#hats`, `#team`, `#photos`.
Chapter ids: intro, problem, photos, stats, problems, importance, design, hats, sketches, alternatives, scamper, transform, college, behind, team, end, msg, interview.

## Folder structure
    index.html          page shell (background layers, HUD, menu, lightbox)
    src/styles.css      all styling and animation
    src/data.js         EDIT HERE: stats, hats, SCAMPER, interview video, college locations, team, QR url
    src/assets.js       image/video paths and gallery captions
    src/chapters.js     one entry per chapter (html + behavior)
    src/main.js         navigation (swipe, wheel, keys), parallax, tilt, menu
    assets/img, assets/video   optimized media
    vercel.json         static hosting config

## Insert or replace the interview video
The interview is the last chapter and holds ONE full-screen video.
1. Put your file in `assets/video/` (mp4 recommended; webm, ogv and mov also work).
2. In `src/data.js` set `INTERVIEW={src:'assets/video/your-file.mp4',poster:''}` (poster is an optional image shown before play).
3. Leave `src:''` to show the marked placeholder instead.
Tip: keep it under about 15 MB or compress it, for example `ffmpeg -i in.mp4 -vf scale=1024:-2 -c:v libx264 -crf 30 -c:a aac -movflags +faststart out.mp4`.

## QR code (opening scene)
The QR code is generated in the browser from the real address of the page, so it is correct as soon as the site is deployed on https. Nothing needs generating by hand. On a local file or localhost it shows a marked placeholder instead. To force a specific address (for example a custom domain), set `SITE_URL` in `src/data.js`. Print or show the QR from the deployed site, then scan it with a phone to confirm.

## College scene
`LOCATIONS` in `src/data.js` holds the two panoramas, their names (currently placeholders) and the arrow that leads from location 1 to location 2. Add more locations by adding entries and arrows.

## Still needs your content
1. Names of the two college locations (`LOCATIONS[].name`).
2. SCAMPER ideas for Put to another use, Eliminate and Reverse (marked placeholders; you can also type into them on the page).
3. Captions marked `[Add caption]` (TEAM_ITEMS in src/assets.js) and the closing "Questions?" team names.
4. The deployed website address if you want to override automatic detection.

## Team data notes (src/data.js)
Each person appears once in the directory with all their roles combined. Merges used: exact same name only, plus `Soheir` = `Soheir Mohamed` (ALIAS). Kept separate because the data does not confirm they are the same: `Tasbeeh` and `Tasbeeh Ahmed`, `Shams Shawky` and `Sham Yasser`, `Yasmin` and every other Yasmin, `Toqa Mohamed` and `Toqa Mahmoud`. Edit `MEMBERS` and `ALIAS` if any should be merged.

## Controls
Swipe left/right, arrow keys, mouse wheel or trackpad move between chapters (inside a chapter, wheel scrolls first). Galleries use the same gestures for images. `M` opens the chapter menu, `F` toggles full screen, `Esc` closes overlays.
Motion respects the system "reduce motion" setting.
