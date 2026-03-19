/**
 * Shared constants and config for the MCP setup page (/mcp/setup).
 * Used by setup.astro and its section components.
 */

// Page layout
export const pageBg = 'min-h-screen bg-slate-100 dark:bg-slate-900';

// Section card (reused for each step/section)
export const sectionCard =
  'bg-slate-50 dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden';
export const sectionPadding = 'p-6 md:p-8';

// Step header (number badge + title)
export const stepBadge =
  'flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-navy-900 to-brand-600 text-white text-sm font-bold shadow-lg';
export const stepHeader = 'flex items-center gap-3 mb-4';
export const stepTitle = 'text-2xl font-bold text-gray-900 dark:text-white m-0';

// Typography
export const bodyText = 'text-gray-600 dark:text-slate-300';
export const bodyTextMuted = 'text-gray-500 dark:text-slate-400';
export const headingH3 = 'text-lg font-semibold text-gray-900 dark:text-white mb-2';
export const headingH4 = 'text-lg font-semibold text-gray-900 dark:text-white mb-3';

// Image
export const imageClass = 'w-full h-auto max-w-full block';

// Code blocks (light theme: soft gray bg; dark theme: dark gray)
export const preBlock =
  'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-4 rounded-lg overflow-x-auto text-sm border border-gray-300 dark:border-gray-700';
export const codeInline = 'bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-sm';

// Link
export const linkBrand = 'text-brand-600 dark:text-brand-400 hover:underline font-medium';

// MCP config snippets (for copy-paste in guide)
// Option A (recommended): remote server
export const cursorConfig = `{
  "mcpServers": {
    "ai-diagram-maker": {
      "url": "https://mcp.aidiagrammaker.com/mcp",
      "headers": {
        "X-ADM-API-Key": "<your api key>"
      }
    }
  }
}`;

// Option B: run locally with npx
export const cursorConfigNpx = `{
  "mcpServers": {
    "ai-diagram-maker": {
      "command": "npx",
      "args": ["-y", "ai-diagram-maker-mcp@latest"],
      "env": {
        "ADM_API_KEY": "your_api_key_here"
      }
    }
  }
}`;

export const claudeDesktopConfig = cursorConfig;
export const admDebugEnv = '"ADM_DEBUG": "1"';
