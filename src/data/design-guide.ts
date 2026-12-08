/**
 * Content for the /design-guide page.
 *
 * Lists token *names* only. Resolved values are read live from the
 * stylesheet in the browser (see src/scripts/design-guide.ts), so this page
 * can never drift from src/styles/tokens.css.
 */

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
  { id: 'radii', label: 'Radii' },
  { id: 'elevation', label: 'Shadows & glass' },
  { id: 'motion', label: 'Motion' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'tags', label: 'Tags' },
  { id: 'icons', label: 'Icons' },
  { id: 'notch', label: 'Notch shapes' },
  { id: 'components', label: 'Components' },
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
      { name: '--palette-ink-900', label: 'ink-900' },
      { name: '--palette-ink-700', label: 'ink-700' },
      { name: '--palette-ink-500', label: 'ink-500' },
      { name: '--palette-mist-200', label: 'mist-200' },
      { name: '--palette-mist-100', label: 'mist-100' },
      { name: '--palette-smoke-100', label: 'smoke-100' },
      { name: '--palette-paper-100', label: 'paper-100' },
      { name: '--palette-white', label: 'white' },
    ],
  },
  {
    title: 'Black alpha',
    note: 'Borders, muted text and shadows on light surfaces. Shown on a checkerboard.',
    tokens: scale('--palette-black', ['a03', 'a07', 'a10', 'a20', 'a60']),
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
      { name: '--color-surface-glass-strong' },
      { name: '--color-surface-ink-glass' },
    ],
  },
  {
    title: 'Hero signal flow',
    tokens: [{ name: '--color-hero-text' }, { name: '--color-hero-wire' }, { name: '--color-hero-signal' }],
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
      { name: '--color-eyebrow' },
      { name: '--color-eyebrow-inverse' },
      { name: '--color-client-logo' },
      { name: '--color-border' },
      { name: '--color-border-strong' },
      { name: '--color-border-inverse' },
      { name: '--color-focus-ring' },
    ],
  },
  {
    title: 'Status',
    tokens: [{ name: '--color-status-online' }, { name: '--color-rating-star' }],
  },
];

export const gradients = [
  { name: '--gradient-hero', use: 'Hero background, under the signal flow art' },
  { name: '--gradient-icon-tile', use: 'Service and menu icon tiles' },
  { name: '--gradient-menu-aside', use: 'Mega menu side panel' },
  { name: '--gradient-avatar', use: 'Testimonial initials' },
  { name: '--gradient-text-accent', use: 'Gradient headline text on dark' },
  { name: '--gradient-media-edge', use: 'Lifts the bottom edge of dark media cards on black' },
  { name: '--gradient-photo-shade', use: 'Fades a dark card’s photo to black under its copy' },
  { name: '--texture-noise', use: 'Film grain, blended over colour (hero, service cards)' },
];

export const typeScale = [
  { name: '--font-size-display', range: '30 → 74px', sample: 'Websites that win attention' },
  { name: '--font-size-h1', range: '27 → 60px', sample: 'Built to turn visitors into clients' },
  {
    name: '--font-size-section-title',
    range: '27px mobile · 39 → 48px',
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
  { name: '--font-size-nav', range: '15px', sample: 'Services  Work  Industries  About' },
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
      { name: '--line-height-copy' },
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
    title: 'Paragraph copy (16 / 400 / 1.5 on mobile)',
    tokens: [
      { name: '--copy-size-sm' },
      { name: '--copy-size' },
      { name: '--copy-size-lg' },
      { name: '--copy-size-lead' },
      { name: '--copy-weight-lead' },
      { name: '--copy-line-height' },
      { name: '--copy-line-height-relaxed' },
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

export const spacing = ['3xs', '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl', '4xl'].map((step) => ({
  name: `--space-${step}`,
  label: step,
}));

export const rhythm = [
  { name: '--section-space', use: 'Vertical padding of a page section (60 → 120px)' },
  { name: '--section-space-sm', use: 'Compact section padding (40 → 80px)' },
  { name: '--section-heading-gap', use: 'Gap between a section header and its content (30 → 50px)' },
];

export const layoutTokens = [
  { name: '--container-max', use: 'General content width, 1280px without gutters' },
  { name: '--container-wide', use: 'Services, industries and reviews, 1600px without gutters' },
  { name: '--container-narrow', use: 'Long-form reading width' },
  { name: '--container-gutter', use: 'Side padding of every container (20 → 30px)' },
  { name: '--grid-gap', use: 'Gap between cards in grids and carousels' },
  { name: '--header-height', use: 'Floating header pill' },
  { name: '--header-offset', use: 'Space reserved under the fixed header' },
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

export const shadows = ['xs', 'sm', 'md', 'lg', 'card', 'ledge'].map((step) => ({
  name: `--shadow-${step}`,
  label: step,
}));

export const easings = [
  { name: '--ease-standard', use: 'Colour and border changes' },
  { name: '--ease-out', use: 'Entrances, reveals and movement' },
  { name: '--ease-in-out', use: 'Looping float animations' },
];

export const durations = ['fast', 'base', 'slow', 'slower'].map((step) => ({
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

export const componentTokens = [
  { name: '--button-height', use: 'Button height' },
  { name: '--button-sm-height', use: 'Small button height (header, tight spots)' },
  { name: '--icon-button-size', use: 'Round utility buttons (carousel arrows)' },
  { name: '--icon-tile-size', use: 'Square icon tiles in menus' },
  { name: '--icon-feature-size', use: 'Large feature icons' },
  { name: '--input-height', use: 'Form fields' },
  { name: '--card-pad', use: 'Inner padding of cards' },
];
