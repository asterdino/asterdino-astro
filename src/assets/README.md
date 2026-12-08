# Site images

Paste images into these folders to replace the built-in artwork. Every
folder's README lists the exact file names it looks for; a missing file just
keeps the artwork, so nothing breaks.

| Folder          | Replaces                                                       |
| --------------- | -------------------------------------------------------------- |
| `services/`     | The icon tile on each service card                             |
| `industries/`   | The abstract art on each industry card                         |
| `projects/`     | The illustrated wireframe inside each project's browser mockup |
| `testimonials/` | The initials tile next to each testimonial                     |
| `team/`         | The initials in the FAQ person card                            |
| `contact/`      | The ribbon art behind the contact section                      |
| `solutions/`    | The two hands in the AI services section                       |

How it works: src/lib/images.ts looks up `src/assets/<folder>/<name>.<ext>`,
where the name is the item's title from src/data/home.ts in lower case with
dashes (for example "Real Estate" → `real-estate.jpg`).
