# How it works photos

The photo in the frame beside the "How it works" steps. It changes
with the dial, rippling from one photo into the next.

Drop an image here named exactly as listed below (any of .jpg, .jpeg,
.png, .webp or .avif) and it replaces the current one on the next dev
reload or build. Delete the file to show a placeholder instead. Astro
resizes and compresses it, so a large original is fine.

| Step               | File                     |
| ------------------ | ------------------------ |
| Intro call         | `intro-call.jpg`         |
| Scope and quote    | `scope-and-quote.jpg`    |
| Design and build   | `design-and-build.jpg`   |
| Launch and support | `launch-and-support.jpg` |

The frame is landscape: 5:4 on desktop (wider on short screens) and wider still on phones, and each
photo is cropped from the centre to fill it, so keep the subject near the
middle. About 1600 px wide keeps it sharp on high-density screens; the
current photos are smaller placeholders.

The names come from the step titles in `howItWorks.steps` in
src/data/home.ts: lower case, with anything that isn't a letter or digit
turned into a single dash.
