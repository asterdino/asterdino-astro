// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://asterdino.com',
  // Scope component styles with a class so parent styles can target a child
  // component's root via the `class` prop.
  scopedStyleStrategy: 'class',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  markdown: {
    // Prism marks code with token classes and no colours of its own, so the
    // Journal's code blocks take theirs from ArticleBody's tokens
    syntaxHighlight: 'prism',
  },
});
