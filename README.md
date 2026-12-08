# rhythmrunapp.com

Website for Rhythm Run: Clockwork City, served by GitHub Pages from the `main` branch.
The `CNAME` file points it at rhythmrunapp.com. Plain HTML and CSS, no build step.
Preview locally with `python3 -m http.server` and open http://localhost:8000.

## Where things are

- `index.html`: the whole page, in order: nav, hero, game intro, Learn, Teacher Studio, Q&A, Ready to Run, footer.
- `styles.css`: colours and sizes are variables at the top.
- `stars.js`: the app's breathing night sky (the canvas behind the hero).
- `images/worlds/<world>-800.jpg` / `-1600.jpg`: the world paintings the page uses (observatory, station), exported from
  `RhythmRun/Resources/Assets.xcassets/World*.imageset/*-iphone.png`. To re-export one:
  `sips -s format jpeg -s formatOptions 78 --resampleWidth 1600 <src.png> --out images/worlds/<world>-1600.jpg`
  (use 800 / quality 75 for the small one).
- `images/hero-runner.jpg`: the hero image, a 4:3 crop (1024×768, from 392px down) of the runner artwork from App Store panel 1.
- `images/learn-card.mp4` + `learn-card-poster.jpg`: the Learn section's loop, from a screen recording of level 1-1
  (Dec 8, 2026): seconds 0.45–8.70, cropped to the card (x 170–1850, y 290–1060 of the 2556×1180 frame), scaled to
  1120 wide, 30 fps, H.264, no audio. The poster is the learn side at 5.5 s. It plays only while on screen and never
  with reduced motion (small script at the end of `index.html`).
- `images/app-store-badge.svg`: Apple's official black "Download on the App Store" badge. Don't recolour or edit it.
- `fonts/RhythmRunDisplay-Regular.ttf`: the game's heading font, a modified Limelight (see `fonts/OFL-Limelight.txt`).

## Assets to add

The page uses world paintings where these screenshots will go. Search `index.html` for the comment above each slot.

1. **Hero gameplay** (comment `HERO IMAGE`): a landscape gameplay screenshot with the notation strip visible. Export
   800 and 1600 wide, keep the natural ratio, and update `width`/`height`. A short muted loop also works: the `<video>`
   markup is in the comment. If you use video, also add a static poster image. To respect reduced motion, either leave
   out `autoplay` and add `controls`, or use a few lines of JS to call `play()` only when
   `prefers-reduced-motion` is not set.
2. **Teacher Studio** (`IMAGE SLOT` under Teacher Studio): the Create Rhythms screen, the Players list, or Saved runs.

## Copy notes

- The Q&A names what each purchase includes but no prices; the App Store shows local prices.
- Teacher Studio: teachers *choose* rhythms and settings for a generated run. Don't call it composing.
- The App Store link appears twice (hero and Ready to Run); search for `id6798901426`.
