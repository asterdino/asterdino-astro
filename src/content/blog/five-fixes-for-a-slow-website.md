---
title: 'Five fixes that make a slow website feel instant'
description: 'Speed is a feature your visitors notice before anything else. These five changes cover most of the slow sites we audit, and none of them needs a rebuild.'
category: development
tags: [page-speed, core-web-vitals, seo]
author: shahriar
date: 2026-11-27
views: 1920
art: bars
---

When a client tells us their site "feels slow", we usually find the same few causes. The good news: most of them can be fixed in days, not months, and every fix helps both visitors and search rankings.

## 1. Serve images at the size they are shown

A 4000-pixel photo squeezed into a 400-pixel card is the most common problem we see. Export images close to their display size, use modern formats like WebP or AVIF, and let the browser pick the right one:

```html
<img
  src="/images/team-800.webp"
  srcset="/images/team-400.webp 400w, /images/team-800.webp 800w"
  sizes="(max-width: 767px) 100vw, 400px"
  width="800"
  height="533"
  loading="lazy"
  alt="The team planning a launch"
/>
```

Setting `width` and `height` also stops the page jumping around as images load.

## 2. Load fewer fonts

Every font weight is another file to download. Most sites need two weights of one family, maybe three. Self-host them, preload the one used above the fold, and drop the rest.

## 3. Audit your third-party scripts

Chat widgets, heatmaps, old tracking pixels and social embeds add up quickly. List every script on the page and ask what it is for and who looks at its data. If nobody can answer, remove it.

## 4. Lazy-load what's below the fold

Videos, maps and image galleries further down the page don't need to load before the visitor can read the headline. Load them when they come into view.

## 5. Cache and compress

Make sure your host compresses text files and tells browsers to cache images, fonts and scripts. It's often a single setting, and it makes every return visit faster.

---

Run your homepage through a speed test before and after. In our experience these five changes alone move most sites from "sluggish" to "snappy", and visitors stay longer as a result.
