/**
 * Legal pages. PLACEHOLDER COPY: replace with policies written for your
 * business and reviewed by a legal professional before launch.
 */

export interface LegalPage {
  slug: 'terms' | 'privacy' | 'cookies';
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}

const placeholderNotice =
  'This page is a placeholder. Replace it with your own policy, reviewed by a legal professional, before the site goes live.';

export const legalPages: LegalPage[] = [
  {
    slug: 'terms',
    title: 'Terms of service',
    description: 'The terms that apply when you use this website or work with Asterdino.',
    updated: '2026-12-07',
    sections: [
      { heading: 'About this page', body: [placeholderNotice] },
      {
        heading: 'Using this website',
        body: [
          'Describe how visitors may use the site, what content they may not copy, and any limits on liability for the information published here.',
        ],
      },
      {
        heading: 'Project work',
        body: [
          'Explain that client projects are governed by a separate proposal or agreement, and summarise how scope, payment and ownership are handled.',
        ],
      },
      {
        heading: 'Contact',
        body: ['Tell visitors how to reach you with questions about these terms.'],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    description: 'How Asterdino collects, uses and protects personal information.',
    updated: '2026-12-07',
    sections: [
      { heading: 'About this page', body: [placeholderNotice] },
      {
        heading: 'Information we collect',
        body: [
          'List the details collected through the contact form (name, email, phone, company, message) and any analytics data gathered automatically.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'Explain that enquiry details are used only to respond to the enquiry, and name any third-party services that process them (form handler, email, analytics).',
        ],
      },
      {
        heading: 'Your rights',
        body: ['Describe how people can request access to, correction of or deletion of their information.'],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie policy',
    description: 'Which cookies this website uses and how to control them.',
    updated: '2026-12-07',
    sections: [
      { heading: 'About this page', body: [placeholderNotice] },
      {
        heading: 'Cookies we use',
        body: [
          'The site itself sets no cookies. If you add analytics, chat or embedded media, list each cookie, its purpose and how long it lasts.',
        ],
      },
      {
        heading: 'Managing cookies',
        body: ['Explain how visitors can change their consent choices or block cookies in their browser.'],
      },
    ],
  },
];
