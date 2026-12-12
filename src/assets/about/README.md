# About page photos

Read by `src/components/about` through `findImage('about', name)`, so any
format Astro can process works (`.jpg`, `.png`, `.webp`, `.avif`). Keep the
file names; swap the files.

## Founder

- `founder.<ext>`: the tall photo card in AboutFounder. A portrait (about
  3:4 or taller), at least 1200px wide, the face in the upper third. Until
  it is added, the card uses the FAQ card's photo from `src/assets/team`.

## Behind the scenes

- `gallery-01` … `gallery-17`: the five columns in AboutGallery, in the
  order and with the captions listed in `src/data/about.ts`
  (`aboutContent.gallery.columns`). Each photo is cropped to the shape
  given there (portrait 3:4, landscape 4:3 or square), so subjects should
  sit near the middle. At least 1600px on the long side: the lightbox
  shows them large.

The gallery photos here now are stand-ins taken from the site's other
images. Replace them with the studio's own photos (the team, the desk,
calls, sketches, launches) before launch, and update the captions to
match.
