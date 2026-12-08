# Project images

One optional image per project, shown as a plain rounded picture in the
client results. It is cropped to 3:2 from the top, so use a desktop capture
about 1600 × 1067 px (the top of the page shows if the image is taller).

Drop an image here named exactly as listed below (any of .jpg, .jpeg,
.png, .webp or .avif) and it replaces the built-in artwork on the next dev
reload or build. Delete the file to bring the artwork back. Astro resizes and
compresses it, so a large original is fine.

The name comes from the item's title in src/data/home.ts: lower case, with
anything that isn't a letter or digit turned into a single dash. If you rename
an item there, rename its image too.

## File names

| Project                    | File                             |
| -------------------------- | -------------------------------- |
| Logistics Website Redesign | `logistics-website-redesign.jpg` |
| Skincare Storefront        | `skincare-storefront.jpg`        |
| SaaS Marketing Site        | `saas-marketing-site.jpg`        |
| Clinic Booking Platform    | `clinic-booking-platform.jpg`    |
| Online Learning Platform   | `online-learning-platform.jpg`   |

The quote avatars in the client results reuse the testimonial photos in
src/assets/testimonials, matched by the person's name.
