# Services page: research notes and design decisions

Written 2026-12-11, before the /services/ redesign. These notes look at the
content each reference uses and the layout patterns the site already has. The
references are for content ideas only: no copy, imagery or layout was taken
from them.

## What the references put on a services page

**Musemind** (the main reference for the kind of content)

- A short hero (“Our services.”), one intro line, two buttons.
- Three pillars (Design, Development, AI). Each has a headline, a 30–70-word
  argument (“design isn’t decoration”, “AI should solve a real problem”), a
  list of service links and a “Start a project” button.
- “Start wherever you are”: four situations (an idea, a product, a growing
  business, a big change), each with one line.
- Process in six one-line steps, then “not another hand-off-heavy agency”
  (four reasons for one team).
- Testimonials, industries, contact, and an FAQ that answers objections:
  one service only? existing product? a dedicated team? AI in what we
  already use?
- No case studies on the page.

**DesignMe**

- A jump index with counts (“Design, 7 services”), then numbered groups
  (“01 · 7 services”).
- Each service is a fixed template: number, title, “What we deliver” with
  six short noun bullets, one verb-first link (“Start a brand sprint”) and
  an image. A few link to a case study.
- Testimonials with outcome numbers. A “Still choosing?” row of cross-links
  (pricing, platforms, industries).

**Markage360**

- Numbered pillar chips in the hero, then a trust strip, pillar link lists,
  and a three-step “delivery model”.
- Industries, each with its case-study cards.
- **Case-study gallery (the one in the screenshot):** a big sharp card in
  the centre, the cards beside it smaller, turned away and blurred. The
  client quote sits under the centre card, and dots with a filling bar, a
  pause button and arrows sit under that. Each card: image with an industry
  pill, client · project, a headline with a number, service tags, “Read case
  study”.
- FAQ, closing call to action.

**Wavespace**

- Category blocks with numbered sub-service lists, “who we design for”
  columns with tags, a stats row, heavy social proof, a long FAQ.

**What they share:** services grouped into a few practices, a short
argument for each practice, scan-friendly deliverables, proof close to the
services, a nudge for buyers who don’t know which service they need, and an
FAQ that answers objections.

## What our pages already use (so the services page doesn’t repeat it)

- **Homepage:** pill tabs over a service-card carousel (Services), black
  tabbed showcase with logos (Client results), with/without comparison
  (Why us), video reviews, problem chips that drive an answer card
  (Solutions), pinned dial (How it works), black image carousel
  (Industries), quote-card carousel (Testimonials), Contact, FAQ.
- **Case studies:** stats hero, before/after spotlight, filtered grid/list,
  two rows of gliding quotes.
- **Contact:** facts hero, booking calendar beside the form, the globe.
- **Journal:** light page, filter bar, featured card, three-up grid.
- **Old /services/:** hero link panel and one row per category (icon links),
  then Client results, How it works and the homepage FAQ, all three copied
  from the homepage.

## Decisions for the new /services/

1. **Hero** (PageHero, the inner-page rule): the five practices as a
   numbered jump index with their service counts in the hero’s own row
   (DesignMe and Markage both open this way). It replaces the glass link
   panel.
2. **Practices** (soft): five full-width cards that stack as the page
   scrolls, each with the hero’s bottom notch. The content keeps the
   standard container and the 4 : 8 split. Left, on black that runs to the
   screen’s edge: three looping pictures of the work, two over one
   (behaviour taken from the older site’s services bento, rebuilt in CSS on
   our tokens). Right, on white: the practice’s name, its argument and its
   services as a plain list of names. From desktop up the cards pin and
   each covered card tilts back, sinks and fades away. No numbers or marks.
   Revised 2026-12-11 at the owner’s request (first: graphics in, numbers
   out, vertical lists; then: full-width stacking cards, photo tile and
   service rows dropped).
3. **Start wherever you are** (black): five situations (starting from
   scratch, the site isn’t working, busywork, more leads, after launch).
   Each lists the services we’d start with as links, and a blue “Not sure?”
   tile books a call. Musemind’s entry points, plus DesignMe’s cross-links.
   It is a bento grid of dark cards, unlike the Solutions chips. The cards
   run in the wide container.
   3b. **Process** (light): how a project starts, as a four-step staircase
   rising to the right (the owner’s reference design), the line breaking
   each step between its title and its text, the heading and a
   “Book a free call” button in the free corner. Content in
   servicesHub.process.
4. **Work gallery** (soft): the case studies as a 3D cover-flow. The centre
   card is sharp. Its neighbours shrink, turn away and blur. The quote sits
   under it, and the controls sit under the quote: pause, dots that fill
   while autoplay runs, round arrows, swipe and keyboard. It ends with a
   link to every case study. This is the gallery from the screenshot, built
   on our cards and tokens.
5. **Contact**: the shared section, unchanged.
6. **FAQ**: questions for this page (one service only, an existing site,
   who does the work, AI in your current tools, pricing, how soon we can
   start), not the homepage set.

Left out on purpose: the copied Client results, How it works and homepage
FAQ; a stats strip (the case studies hero has one); industries (they have
their own page); and a separate testimonial block (the gallery carries the
quotes).

## Open points for the owner

- The process timings (Day 1, Week 1, Weeks 2–6, Launch) are drafts. The tiles’ figures (99, 1,284 tasks, 4.8%, 99.98% …) are
  illustrative.
- The situation copy, the FAQ answers and the case studies are drafts or
  placeholders, like the rest of the site’s copy. Confirm the promises in
  the FAQ (timelines, start dates, pricing approach).
- The gallery uses whichever project images exist in src/assets/projects,
  and generated art for the rest.
