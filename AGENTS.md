## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Design system (required for every page and component)

The design guide at `/design-guide` (`src/pages/design-guide.astro`, data in `src/data/design-guide.ts`) is the source of truth for how the site looks. Every new page, section and component must follow it. Open it, and read `src/styles/tokens.css`, before designing anything.

- **Build pages from the existing pieces.** Wrap each block in `<Section>` with a `tone` from the guide. Open with `<SectionHeader>` (homepage style: `display wide`, no action button). Put content in a `.container`. Reuse `Button`, `Tag`, `Icon`, `Carousel`, `CarouselControls`, `StretchArrow`, `VerifiedBadge`, `ToggleMark` and `ClientMark` before writing anything new.
- **Notches and spacing.** The hero uses `notch="bottom"`. Every section after it uses `notch="both"`, so the space above each heading matches down the page. Don't add plain or bottom-only sections between notched ones. Don't hand-tune section padding on a notched edge.
- **Tokens only.** No raw colours, font sizes, weights, spacing, radii, shadows, durations or z-indexes in components. Use semantic tokens (`--color-*`, `--space-*`, `--font-size-*` …); use palette tokens (`--palette-*`) only inside `tokens.css` or generated art. A dimension that only one component needs becomes a custom property at the top of that component's style block. Variants and breakpoints swap custom properties instead of re-declaring properties.
- **Borders.** Use `var(--border-thin)`, `var(--border-thin-inverse)`, or `var(--border-width) solid <colour token>`, never `1px solid`.
- **Tabs on phones.** Tabs that would run off a phone screen become an accordion there (`data-tabs-accordion`; see the guide). Opening a title never closes another.
- **Breakpoints.** Use only `max-width: 1180px` (navigation), `1024px` (tablet) and `767px` (mobile).
- **Icons.** Use `<Icon name>` from the `src/lib/icons.ts` registry. Use the blue `check` for positive points.
- **Keep the guide in sync.** When you add a token, a section tone, a component or a variant, add it to the design guide in the same change. Anything not in the guide is not part of the design system.
- **Point to the CSS you changed.** In your reply, link every rule you added or changed as `[path:line](path:line)` (e.g. `[Hero.astro:349](src/components/sections/Hero.astro:349)`), so the user can open it and make small tweaks themselves. Name the property and custom property involved.
- **Before calling work done:** run `npm run build` (astro check plus build, 0 errors/warnings) and `npx prettier --check .`, then compare the page with `/design-guide` in the browser at 1440px, 1024px and 375px wide.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
