import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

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
        }
      ]
    },
    {
      text: 'Free Tools',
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
        }
      ]
    }
  ],
  actions: [{
    text: 'Get Started',
    href: `${import.meta.env.DIAGRAM_APP_BASE_URL}/diagram/new`,
    target: '_blank',
    'data-ph-label': 'header-get-started',
  }],
};

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Features', href: '#' },
        { text: 'Security', href: '#' },
        { text: 'Team', href: '#' },
        { text: 'Enterprise', href: '#' },
        { text: 'Customer stories', href: '#' },
        { text: 'Pricing', href: '#' },
        { text: 'Resources', href: '#' },
      ],
    },
    {
      title: 'Platform',
      links: [
        { text: 'Developer API', href: '#' },
        { text: 'Partners', href: '#' },
        { text: 'Atom', href: '#' },
        { text: 'Electron', href: '#' },
        { text: 'AstroWind Desktop', href: '#' },
      ],
    },
    {
      title: 'Support',
      links: [
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'MCP Server', href: getPermalink('/mcp') },
        { text: 'Discord Community', href: 'https://discord.gg/jadEKsDY' },
        { text: 'Docs', href: getPermalink('/user-guide') },
        { text: 'Community Forum', href: '#' },
        { text: 'Professional Services', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: '#' },
        { text: 'Blog', href: '#' },
        { text: 'Glossary', href: getPermalink('/glossary') },
        { text: 'Careers', href: '#' },
        { text: 'Press', href: '#' },
        { text: 'Inclusion', href: '#' },
        { text: 'Social Impact', href: '#' },
        { text: 'Shop', href: '#' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
    { text: 'Blog', href: getBlogPermalink() },
    { text: 'Glossary', href: getPermalink('/glossary') },
    { text: 'Affiliate - Earn 30%', href: 'https://aidiagrammaker.lemonsqueezy.com/affiliates', target: '_blank' },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: 'https://x.com/@aidiagrammaker' },
    { ariaLabel: 'YouTube', icon: 'tabler:brand-youtube', href: 'https://www.youtube.com/@AIDiagramMaker' },
    // { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    // { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
    // { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    // { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/arthelokyo/astrowind' },
  ],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/arthelokyo"> Arthelokyo</a> · All rights reserved.
  `,
};
