import { getPermalink, getBlogPermalink } from './utils/permalinks';
import { APP_LOGIN_URL } from './utils/product-status';

export const headerData = {
  links: [
    {
      text: 'Features',
      href: getPermalink('/#features'),
    },
    {
      text: 'Pricing',
      href: getPermalink('/pricing'),
    },
    {
      text: 'Product',
      links: [
        {
          text: 'User Guide',
          href: getPermalink('/user-guide'),
        },
        {
          text: 'MCP Server',
          href: getPermalink('/mcp'),
        },
        {
          text: 'Contact',
          href: getPermalink('/contact'),
        },
      ],
    },
    {
      text: 'Tools (archived)',
      links: [
        {
          text: 'AI Flowchart Generator',
          href: getPermalink('/ai-flowchart-generator'),
        },
        {
          text: 'AI Sequence Diagram Generator',
          href: getPermalink('/ai-sequence-diagram-generator'),
        },
        {
          text: 'AI ERD Diagram Generator',
          href: getPermalink('/ai-erd-diagram-generator'),
        },
        {
          text: 'AI UML Diagram Generator',
          href: getPermalink('/ai-uml-diagram-generator'),
        },
        {
          text: 'Mermaid to Diagram Generator',
          href: getPermalink('/ai-mermaid-to-diagram-generator'),
        },
        {
          text: 'ASCII to Diagram Converter',
          href: getPermalink('/ai-ascii-to-diagram-generator'),
        },
      ],
    },
  ],
  actions: [
    ...(APP_LOGIN_URL
      ? [
          {
            variant: 'tertiary' as const,
            text: 'Sign in',
            href: APP_LOGIN_URL,
            title: 'Existing accounts only: sign in to export your diagrams before Dec 31, 2026',
            'data-ph-label': 'header-sign-in-existing',
          },
        ]
      : []),
    {
      text: 'Project story',
      href: getPermalink('/about-this-project'),
      'data-ph-label': 'header-project-story',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Features', href: getPermalink('/#features') },
        { text: 'Pricing', href: getPermalink('/pricing') },
        { text: 'Project story', href: getPermalink('/about-this-project') },
      ],
    },
    {
      title: 'Support',
      links: [
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'MCP Server', href: getPermalink('/mcp') },
        { text: 'Discord Community', href: 'https://discord.gg/jadEKsDY' },
        { text: 'Docs', href: getPermalink('/user-guide') },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'Blog', href: getBlogPermalink() },
        { text: 'Glossary', href: getPermalink('/glossary') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
    { text: 'Blog', href: getBlogPermalink() },
    { text: 'Glossary', href: getPermalink('/glossary') },
    { text: 'Project story', href: getPermalink('/about-this-project') },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: 'https://x.com/@aidiagrammaker' },
    { ariaLabel: 'YouTube', icon: 'tabler:brand-youtube', href: 'https://www.youtube.com/@AIDiagramMaker' },
  ],
  footNote: `Built by Rajasekar Elango · Aug 2025 – Dec 2026`,
};
