/**
 * Shared constants for the MCP overview page (/mcp).
 * Used by mcp.astro and section components (McpHero, McpWhatIs, McpHowItWorks, McpWhyUse).
 */

export const metadata = {
  title: 'AI Diagram Maker MCP Server | Generate Diagrams from AI Copilots',
  description:
    'Generate software engineering diagrams from Cursor, Claude Desktop, or any MCP-compatible AI. Use natural language, JSON, ASCII diagram, images, or Mermaid—get editable diagrams in seconds.',
  keywords:
    'MCP server, Model Context Protocol, AI diagram maker, Cursor diagrams, Claude diagrams, diagram from AI, D2 diagrams, flowchart from chat',
};

export const NPM_PACKAGE_URL = 'https://www.npmjs.com/package/ai-diagram-maker-mcp';

// Section layout
export const sectionBase = 'relative py-8 md:py-12';
export const sectionNarrow = 'max-w-4xl mx-auto px-4 sm:px-6';
export const sectionWide = 'max-w-6xl mx-auto px-4 md:px-6';

// Typography
export const headingH2 = 'text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6';
export const headingH3 = 'text-xl font-semibold text-gray-900 dark:text-white mb-4';
export const bodyParagraph = 'text-gray-600 dark:text-slate-300 leading-relaxed mb-4';
export const bodyParagraphLast = 'text-gray-600 dark:text-slate-300 leading-relaxed mb-8';
export const strongText = 'text-gray-900 dark:text-white';

// Bullet list (What is MCP benefits)
export const listBullet = 'space-y-3 text-gray-600 dark:text-slate-300 mb-10';
export const listBulletItem = 'flex items-start gap-3';
export const bulletDot = 'text-brand-500 dark:text-brand-400 mt-1';

// Headline component classes (How it works, Why use)
export const headlineClasses = {
  container: 'text-center mb-12 md:mb-16',
  containerTighter: 'text-center mb-10 md:mb-12',
  title: 'text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white',
  subtitle: 'max-w-2xl mx-auto text-lg text-muted dark:text-slate-400',
  subtitleNarrow: 'max-w-xl mx-auto text-muted dark:text-slate-400',
};

// Value cards (How it works)
export const valueCard = {
  wrapper: 'group relative',
  blur:
    'absolute -inset-0.5 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300',
  inner:
    'relative h-full bg-white dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-shadow duration-200',
  iconBox:
    'w-12 h-12 rounded-xl flex items-center justify-center shadow-md text-white mb-4',
  title: 'text-lg font-semibold text-gray-900 dark:text-white mb-2',
  body: 'text-sm text-muted dark:text-slate-400 leading-relaxed',
};
export const valueCardGradients = {
  brand: {
    blur: 'bg-gradient-to-r from-brand-500 to-brand-600',
    icon: 'bg-gradient-to-br from-brand-500 to-brand-600',
  },
  navy: {
    blur: 'bg-gradient-to-r from-navy-600 to-navy-700',
    icon: 'bg-gradient-to-br from-navy-600 to-navy-700',
  },
  brandNavy: {
    blur: 'bg-gradient-to-r from-brand-500 to-navy-600',
    icon: 'bg-gradient-to-br from-brand-500 to-navy-600',
  },
  emerald: {
    blur: 'bg-gradient-to-r from-emerald-500 to-emerald-600',
    icon: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
  },
} as const;

// Feature card (Why use) – outer glow + inner card
export const featureCard = {
  wrapper: 'relative group max-w-2xl mx-auto',
  blur:
    'absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-navy-600 rounded-2xl blur opacity-15 group-hover:opacity-25 transition duration-300',
  inner:
    'relative bg-white dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 md:p-10 shadow-sm',
  list: 'space-y-4',
  item: 'flex items-start gap-4',
  checkIconBox:
    'flex-shrink-0 w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center',
  checkIcon: 'w-4 h-4 text-brand-600 dark:text-brand-400',
  featureText: 'text-gray-700 dark:text-slate-300',
  ctaWrap: 'mt-8 flex justify-center',
};
export const linkBrand = 'text-brand-600 dark:text-brand-400 hover:underline font-medium';

// SVG path for checkmark (feature list)
export const CHECK_ICON_PATH = 'M5 13l4 4L19 7';

// Data: How it works cards (icon = Heroicon path; gradient = key of valueCardGradients)
export interface HowItWorksCard {
  title: string;
  description: string;
  /** Optional link shown after description, e.g. "in Settings" */
  link?: { href: string; label: string };
  iconPath: string;
  gradient: keyof typeof valueCardGradients;
}
export const howItWorksCards: HowItWorksCard[] = [
  {
    title: 'Set up in minutes',
    description:
      'Install the package, add your API key, and start the server. Point your AI tool at the endpoint.',
    iconPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    gradient: 'brand',
  },
  {
    title: 'Generate from code',
    description:
      'Send natural language, code, JSON, YAML, ASCII diagram, images, or Mermaid to the MCP tool and get back an interactive diagram ready to open, share, or export.',
    iconPath:
      'M10 3h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1V4a1 1 0 011-1zM4 14h5a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3a1 1 0 011-1zM15 14h5a1 1 0 011 1v3a1 1 0 01-1 1h-5a1 1 0 01-1-1v-3a1 1 0 011-1zM12 7v3m0 0H7m5 0h5m-10 0v3m10-3v3',
    gradient: 'navy',
  },
  {
    title: 'Plug into copilots',
    description:
      'Wire MCP into Cursor, Claude Desktop, Claude Code, or CI so prompts, configs, and diffs turn into diagrams on demand.',
    iconPath: 'M13 10V3L4 14h7v7l9-11h-7z',
    gradient: 'brandNavy',
  },
  {
    title: 'Secure by design',
    description: 'Authenticate with API keys from your AI Diagram Maker account. Rotate or revoke keys anytime in',
    link: { href: '', label: 'Settings' },
    iconPath: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    gradient: 'emerald',
  },
];

// Data: Why use feature list items (bold title + description)
export const whyUseFeatures: { bold: string; text: string }[] = [
  { bold: 'Multiple input options', text: ' : natural language, code, JSON, YAML, ASCII diagram, images, and Mermaid' },
  { bold: 'Inline rendering using MCP Apps UI', text: ' : diagrams appear directly in the chat with zoom controls' },
  { bold: '5 diagram types', text: ' : flowchart, sequence, ERD, system architecture, UML' },
  { bold: 'Diagram URL in responses', text: ' : open in browser to view and edit' },
];
