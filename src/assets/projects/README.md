# Project images

One optional image per project, shown as a plain rounded picture in the
client results and on the case studies page (its cards, featured case study
and list preview). It is cropped to 3:2 from the top, so use a desktop
capture about 1600 × 1067 px (the top of the page shows if the image is
taller).

Drop an image here named exactly as listed below (any of .jpg, .jpeg,
.png, .webp or .avif) and it replaces the built-in artwork on the next dev
reload or build. Delete the file to bring the artwork back. Astro resizes and
compresses it, so a large original is fine.

The name comes from the item's title in src/data/home.ts (the first five) or
src/data/case-studies.ts (the rest, shown only on the case studies page):
lower case, with anything that isn't a letter or digit turned into a single
dash. If you rename an item there, rename its image too.

## File names

| Project                    | File                             |
| -------------------------- | -------------------------------- |
| Logistics Website Redesign | `logistics-website-redesign.jpg` |
| Skincare Storefront        | `skincare-storefront.jpg`        |
| SaaS Marketing Site        | `saas-marketing-site.jpg`        |
| Clinic Booking Platform    | `clinic-booking-platform.jpg`    |
| Online Learning Platform   | `online-learning-platform.jpg`   |
| Coffee Roaster Rebrand     | `coffee-roaster-rebrand.jpg`     |
| AI Inbox Assistant         | `ai-inbox-assistant.jpg`         |
| Website & CRM Rebuild      | `website-crm-rebuild.jpg`        |
| Property Search Platform   | `property-search-platform.jpg`   |
| Direct Booking Growth      | `direct-booking-growth.jpg`      |

The quote avatars in the client results reuse the testimonial photos in
src/assets/testimonials, matched by the person's name.
