/**
 * Content for the /design-guide page.
 *
 * Lists token *names* only. Resolved values are read live from the
 * stylesheet in the browser (see src/scripts/design-guide.ts), so this page
 * can never drift from src/styles/tokens.css.
 */

import type { PhotoStripItem } from '../components/ui/PhotoStrip.astro';

export interface TokenGroup {
  title: string;
  note?: string;
  tokens: { name: string; label?: string }[];
  /** Transparent swatches are shown over a checkerboard of this tone. */
  backdrop?: 'light' | 'dark';
}

export const guideNav = [
  { id: 'brand', label: 'Brand' },
  { id: 'colour', label: 'Colour' },
  { id: 'gradients', label: 'Gradients' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'layout', label: 'Layout' },
  { id: 'sections', label: 'Sections' },
  { id: 'radii', label: 'Radii & borders' },
  { id: 'elevation', label: 'Shadows & glass' },
  { id: 'motion', label: 'Motion' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'tags', label: 'Tags' },
  { id: 'icons', label: 'Icons' },
  { id: 'notch', label: 'Notch shapes' },
  { id: 'components', label: 'Components' },
  { id: 'pages', label: 'Inner pages' },
  { id: 'art', label: 'Generated art' },
] as const;

const scale = (prefix: string, steps: (string | number)[]) =>
  steps.map((step) => ({ name: `${prefix}-${step}`, label: String(step) }));

export const paletteGroups: TokenGroup[] = [
  {
    title: 'Brand',
    note: 'Built around the accent colour #2F7EF7 (brand-500).',
    tokens: scale('--palette-brand', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]),
  },
  {
    title: 'Neutrals',
    tokens: [
      { name: '--palette-black', label: 'black' },
      { name: '--palette-ink-950', label: 'ink-950' },
      { name: '--palette-ink-900', label: 'ink-900' },
      { name: '--palette-ink-500', label: 'ink-500' },
      { name: '--palette-mist-200', label: 'mist-200' },
      { name: '--palette-mist-100', label: 'mist-100' },
      { name: '--palette-smoke-100', label: 'smoke-100' },
      { name: '--palette-paper-100', label: 'paper-100' },
      { name: '--palette-white', label: 'white' },
    ],
  },
  {
    title: 'Ocean, midnight & status',
    note: 'Deep blues for the hero gradient and AI glows; green and amber for status dots and rating stars only.',
    tokens: [
      { name: '--palette-ocean-950', label: 'ocean-950' },
      { name: '--palette-ocean-700', label: 'ocean-700' },
      { name: '--palette-ocean-500', label: 'ocean-500' },
      { name: '--palette-ocean-200', label: 'ocean-200' },
      { name: '--palette-midnight-950', label: 'midnight-950' },
      { name: '--palette-green-400', label: 'green-400' },
      { name: '--palette-amber-400', label: 'amber-400' },
    ],
  },
  {
    title: 'Black alpha',
    note: 'Borders, muted text and shadows on light surfaces. Shown on a checkerboard.',
    tokens: scale('--palette-black', ['a07', 'a10', 'a20', 'a45', 'a60']),
    backdrop: 'light',
  },
  {
    title: 'White alpha',
    note: 'Glass, borders and muted text on dark surfaces or imagery.',
    tokens: scale('--palette-white', ['a10', 'a20', 'a40', 'a60', 'a80']),
    backdrop: 'dark',
  },
];

export const semanticGroups: TokenGroup[] = [
  {
    title: 'Accent',
    tokens: [
      { name: '--color-accent' },
      { name: '--color-accent-hover' },
      { name: '--color-accent-soft' },
      { name: '--color-accent-muted' },
      { name: '--color-accent-subtle' },
      { name: '--color-accent-faint' },
      { name: '--color-on-accent' },
    ],
  },
  {
    title: 'Surfaces',
    tokens: [
      { name: '--color-bg' },
      { name: '--color-bg-subtle' },
      { name: '--color-bg-muted' },
      { name: '--color-bg-sunken' },
      { name: '--color-bg-soft' },
      { name: '--color-bg-inverse' },
      { name: '--color-surface' },
      { name: '--color-surface-glass' },
      { name: '--color-surface-glass-soft' },
      { name: '--color-surface-glass-strong' },
      { name: '--color-surface-ink-glass' },
      { name: '--color-scrim' },
      { name: '--color-surface-inverse-glass' },
      { name: '--color-surface-inverse-glass-hover' },
      { name: '--color-media-ground' },
    ],
  },
  {
    title: 'Hero',
    note: 'data-hero-tone="night" (inner pages) swaps the three flow colours for deep blue to accent, and --gradient-hero for a near-black ground.',
    tokens: [
      { name: '--color-hero-text' },
      { name: '--color-hero-flow-slow' },
      { name: '--color-hero-flow-mid' },
      { name: '--color-hero-flow-fast' },
    ],
  },
  {
    title: 'Text & lines',
    tokens: [
      { name: '--color-text' },
      { name: '--color-text-strong' },
      { name: '--color-text-muted' },
      { name: '--color-text-inverse' },
      { name: '--color-text-inverse-soft' },
      { name: '--color-text-inverse-muted' },
      { name: '--color-text-accent' },
      { name: '--color-text-placeholder' },
      { name: '--color-eyebrow' },
      { name: '--color-eyebrow-inverse' },
      { name: '--color-client-logo' },
      { name: '--color-border' },
      { name: '--color-border-strong' },
      { name: '--color-border-hover' },
      { name: '--color-border-inverse' },
      { name: '--color-border-glass' },
      { name: '--color-focus-ring' },
    ],
  },
  {
    title: 'Status',
    tokens: [{ name: '--color-status-online' }, { name: '--color-rating-star' }],
  },
  {
    title: 'Logo & footer mark',
    tokens: [
      { name: '--color-logo' },
      { name: '--color-logo-inverse' },
      { name: '--color-footer-mark' },
      { name: '--color-footer-mark-eye' },
    ],
  },
  {
    title: 'AI & solutions glows',
    tokens: [
      { name: '--color-ai-glow-strong' },
      { name: '--color-ai-glow-deep' },
      { name: '--color-ai-glow-soft' },
      { name: '--color-ai-glow-light' },
      { name: '--color-solutions-spark' },
    ],
  },
];

export const gradients = [
  {
    name: '--gradient-hero',
    use: 'Hero background (HeroBackdrop): blue on the homepage, near-black with a blue glow under data-hero-tone="night"',
  },
  { name: '--gradient-icon-tile', use: 'Service icon tiles' },
  {
    name: '--gradient-menu-aside',
    use: 'Care & Support in the Services menu (desktop card and phone list), under film grain',
  },
  { name: '--gradient-avatar', use: 'Testimonial initials' },
  { name: '--gradient-text-accent', use: 'Gradient headline text on dark' },
  { name: '--gradient-media-edge', use: 'Lifts the bottom edge of dark media cards on black' },
  { name: '--gradient-ink-glow', use: 'Soft accent glow behind dark cards and panels' },
  { name: '--gradient-photo-shade', use: 'Fades a dark card’s photo to black under its text' },
  { name: '--gradient-video-scrim', use: 'Darkens video cards gradually under their caption' },
  { name: '--texture-noise', use: 'Film grain, blended over colour (hero, service cards)' },
];

export const typeScale = [
  { name: '--font-size-display', range: '30 → 74px', sample: 'Websites that win attention' },
  { name: '--font-size-h1', range: '27 → 60px', sample: 'Built to turn visitors into clients' },
  {
    name: '--font-size-section-title',
    range: '27px mobile · 39 → 48px · weight 500 everywhere',
    sample: 'Websites built to grow your business',
  },
  { name: '--font-size-h2', range: '23 → 46px', sample: 'End-to-end web expertise' },
  { name: '--font-size-h3', range: '20 → 34px', sample: 'What clients say' },
  { name: '--font-size-h4', range: '18 → 24px', sample: 'Schedule a discovery call' },
  { name: '--font-size-h5', range: '17 → 20px', sample: 'Web Design & Development' },
  { name: '--font-size-h6', range: '16px', sample: 'Discovery & Strategy' },
  {
    name: '--font-size-lead',
    range: '19 → 24px',
    sample: 'Strategy, design and development for brands that want to grow.',
  },
  { name: '--font-size-body-lg', range: '17 → 18px', sample: 'They rethought how we tell our story.' },
  {
    name: '--font-size-body',
    range: '16px',
    sample: 'Clear milestones, constant communication and zero guesswork.',
  },
  { name: '--font-size-nav', range: '15px', sample: 'Services  Case Studies  About Us  Journal' },
  {
    name: '--font-size-small',
    range: '14px',
    sample: 'Conversion-focused interfaces crafted around your brand.',
  },
  { name: '--font-size-button', range: '15px', sample: 'Book a discovery call' },
  { name: '--font-size-button-sm', range: '14px', sample: 'Book a discovery call' },
  { name: '--font-size-eyebrow', range: '12px', sample: 'WHAT WE DO' },
];

export const typeDetails: TokenGroup[] = [
  {
    title: 'Weights',
    tokens: [
      { name: '--font-weight-light' },
      { name: '--font-weight-regular' },
      { name: '--font-weight-medium' },
      { name: '--font-weight-semibold' },
    ],
  },
  {
    title: 'Line heights',
    tokens: [
      { name: '--line-height-tight' },
      { name: '--line-height-heading' },
      { name: '--line-height-snug' },
      { name: '--line-height-body' },
      { name: '--line-height-relaxed' },
      { name: '--line-height-paragraph' },
    ],
  },
  {
    title: 'Section titles',
    tokens: [
      { name: '--font-size-section-title' },
      { name: '--font-weight-section-title' },
      { name: '--line-height-section-title' },
    ],
  },
  {
    title: 'Paragraph text (16 / 400 / 1.5 on mobile)',
    tokens: [
      { name: '--paragraph-size-sm' },
      { name: '--paragraph-size' },
      { name: '--paragraph-size-lg' },
      { name: '--paragraph-size-lead' },
      { name: '--paragraph-weight-lead' },
      { name: '--paragraph-line-height' },
      { name: '--paragraph-line-height-relaxed' },
    ],
  },
  {
    title: 'Letter spacing',
    tokens: [
      { name: '--letter-spacing-display' },
      { name: '--letter-spacing-h1' },
      { name: '--letter-spacing-heading' },
      { name: '--letter-spacing-normal' },
      { name: '--letter-spacing-eyebrow' },
    ],
  },
];

export const spacing = ['3xs', '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl'].map((step) => ({
  name: `--space-${step}`,
  label: step,
}));

export const rhythm = [
  { name: '--section-space', use: 'Vertical padding of a page section (60 → 120px)' },
  {
    name: '--section-notch-pad-top',
    use: 'Top padding of a top-notched section, notch included (184px; 132px on mobile)',
  },
  { name: '--section-notch-pad-bottom', use: 'Bottom padding of a bottom-notched section, notch included' },
  { name: '--section-heading-gap', use: 'Gap between a section header and its content (30 → 50px)' },
];

export const layoutTokens = [
  { name: '--container-max', use: 'General content width, 1280px without gutters' },
  { name: '--container-wide', use: 'Services, industries and reviews, 1600px without gutters' },
  { name: '--container-narrow', use: 'Long-form reading width' },
  { name: '--container-gutter', use: 'Side padding of every container (20 → 30px)' },
  {
    name: '--feature-width',
    use: 'Centred feature column (800px, narrower on smaller screens): the Solutions card; How it works starts its steps on its left edge',
  },
  { name: '--grid-gap', use: 'Gap between cards in grids and carousels' },
  { name: '--header-height', use: 'Header row' },
  { name: '--header-offset', use: 'Space reserved under the fixed header' },
  {
    name: '--hero-max-height',
    use: 'Cap on the hero height, notch included; the hero trims its own bottom gap from it',
  },
];

export const breakpoints = [
  { value: '≤ 1180px', use: 'Navigation collapses into the mobile menu' },
  { value: '≤ 1024px', use: 'Tablet: two-column grids, smaller notches, static footer' },
  { value: '≤ 767px', use: 'Mobile: single column, compact buttons and cards' },
];

export const radii = ['xs', 'sm', 'md', 'lg', 'xl', 'pill'].map((step) => ({
  name: `--radius-${step}`,
  label: step,
}));

export const borders = [
  { name: '--border-width', use: 'Every hairline: build borders as var(--border-width) solid <colour>' },
  { name: '--border-width-thick', use: 'Emphasised rules and active indicators' },
  { name: '--border-thin', use: 'Default divider and card edge on light surfaces' },
  { name: '--border-thin-inverse', use: 'The same on dark surfaces' },
  {
    name: '--rule-fade',
    use: 'Every horizontal line: border-image: var(--rule-fade) 1 on a border-top or border-bottom, or the background of a drawn line. Fades out toward both ends',
  },
  { name: '--rule-fade-inverse', use: 'The same on dark surfaces' },
  { name: '--border-dashed', use: 'Drop zones and placeholders' },
  { name: '--focus-ring', use: 'Keyboard focus outline' },
  { name: '--focus-ring-offset', use: 'Gap between an element and its focus ring' },
];

export const shadows = ['sm', 'md', 'lg', 'card', 'focus-halo'].map((step) => ({
  name: `--shadow-${step}`,
  label: step,
}));

export const easings = [
  { name: '--ease-standard', use: 'Colour and border changes' },
  { name: '--ease-out', use: 'Entrances, reveals and movement' },
  { name: '--ease-in-out', use: 'Looping float animations' },
  { name: '--ease-spring', use: 'Elastic settle: grabbed carousel cards springing back' },
];

export const durations = ['fast', 'base', 'slow', 'slower', 'ambient'].map((step) => ({
  name: `--duration-${step}`,
  label: step,
}));

export const zIndex = ['below', 'base', 'raised', 'sticky', 'header', 'overlay'].map((step) => ({
  name: `--z-${step}`,
  label: step,
}));

export const notchTokens = [
  { name: '--notch-depth', use: 'Vertical drop of the S-curve' },
  { name: '--notch-tab', use: 'Flat length of the tab before the curve' },
  { name: '--notch-run', use: 'Horizontal run of the S-curve' },
  { name: '--notch-radius-x', use: 'Outer corner radius, horizontal' },
  { name: '--notch-radius-y', use: 'Outer corner radius, vertical' },
  { name: '--notch-overlap', use: 'How far a top-notched section tucks under the one above' },
];

export const notchCardTokens = [
  { name: '--notch-sm-depth', use: 'Drop of the card corner step; add it to the card’s bottom padding' },
  { name: '--notch-sm-tab', use: 'Flat length before the step' },
  { name: '--notch-sm-run', use: 'Horizontal run of the step' },
  { name: '--notch-sm-radius', use: 'Corner radius of the card' },
];

/** Section surfaces, in the order they usually appear */
export const sectionTones = [
  {
    tone: 'light',
    token: '--color-bg',
    use: 'Default white sections (Services, Why us, How it works, FAQ, service grids)',
  },
  {
    tone: 'soft',
    token: '--color-bg-soft',
    use: 'A quiet off-white break (Video reviews, service outcomes, every second practice on the services page)',
  },
  {
    tone: 'subtle',
    token: '--color-bg-subtle',
    use: 'Cool blue-white bands: forms and utility areas (Contact), the services page’s Where to begin and Selected work',
  },
  { tone: 'muted', token: '--color-bg-muted', use: 'Cooler grey panels (Solutions)' },
  {
    tone: 'inverse',
    token: '--color-bg-inverse',
    use: 'Black sections with white text (Client results, Industries, service steps); the outline and contrast colour switch to the dark surface',
  },
];

export const buttonColourTokens = [
  { name: '--button-blue-bg', use: 'Blue fill (wears the white look on the brand surface)' },
  { name: '--button-blue-text', use: 'Blue label and arrow, at rest and on hover' },
  { name: '--button-blue-hover-from', use: 'Bottom of the blue hover: accent deepened with navy' },
  { name: '--button-blue-hover-to', use: 'Top of the blue hover: accent' },
  { name: '--button-blue-hover-edge', use: 'Hairline round the blue hover' },
  { name: '--button-white-bg', use: 'White fill, for dark grounds only' },
  { name: '--button-white-text', use: 'White label and arrow (no hover colour)' },
  { name: '--button-outline-wash', use: 'Outline hover wash: the contrast colour, faint' },
];

/* Swapped by data-surface: ink on light, paper on dark and brand */
export const contrastTokens = [
  {
    name: '--color-contrast',
    use: 'Strongest colour on the surface: outline buttons, carousel arrows, avatars',
  },
  { name: '--color-on-contrast', use: 'Text and icons on the contrast colour' },
];

export const componentTokens = [
  { name: '--button-height', use: 'Button height' },
  { name: '--button-sm-height', use: 'Small button height (header, tight spots)' },
  { name: '--icon-button-size', use: 'Round utility buttons (carousel arrows)' },
  { name: '--icon-tile-size', use: 'Square icon tiles (service index, contact form)' },
  { name: '--card-pad', use: 'Inner padding of cards' },
  { name: '--texture-noise-size', use: 'Tile size of the film-grain texture' },
];

/* The PhotoStrip demo: stand-in studio photos from src/assets/about */
export const photoStripDemo: PhotoStripItem[] = [
  { photo: 'gallery-04', caption: 'Kick-off call with a new client', shape: 'landscape', size: 'mid' },
  { photo: 'gallery-08', caption: 'Sketching the first screens', shape: 'portrait', size: 'long' },
  { photo: 'gallery-09', caption: 'Screens in progress', shape: 'landscape', size: 'short' },
  { photo: 'gallery-11', caption: 'A clinic dashboard', shape: 'portrait', size: 'long' },
  { photo: 'gallery-03', caption: 'A brand system, laid out', shape: 'square', size: 'mid' },
  { photo: 'gallery-15', caption: 'Product pages for a fashion store', shape: 'portrait', size: 'mid' },
  { photo: 'gallery-14', caption: 'Launch day', shape: 'landscape', size: 'long' },
  { photo: 'gallery-05', caption: 'An AI tool, mid-build', shape: 'square', size: 'short' },
  { photo: 'gallery-13', caption: 'Wallet app, numbers checked', shape: 'portrait', size: 'long' },
  { photo: 'gallery-16', caption: 'An automation dashboard', shape: 'landscape', size: 'mid' },
];
