/**
 * MCP setup page step content — used on /mcp/setup like user guide subsections.
 * Image paths use ~/assets/images for the Image component (findImage).
 */

export interface McpSetupStep {
  title: string;
  description: string;
  image: string;
  alt: string;
}

/** Cursor example setup steps (section 3). */
export const cursorExampleSteps: McpSetupStep[] = [
  {
    title: 'Step 1',
    description:
      'Go to Cursor settings, find <strong>Tools and MCP</strong> and click <strong>Add Custom MCP</strong>.',
    image: '~/assets/images/mcp-setup/cursor-setting.png',
    alt: 'Cursor Settings — Tools & MCP with Add Custom MCP button',
  },
  {
    title: 'Step 2',
    description:
      'Copy and paste the JSON above into <code>mcp.json</code> and replace <code>your_api_key_here</code> with your API key (created in our app). Then save the file.',
    image: '~/assets/images/mcp-setup/mcp-json.png',
    alt: 'mcp.json file with ai-diagram-maker config and ADM_API_KEY',
  },
  {
    title: 'Step 3',
    description:
      "After successful setup, you'll see the list of installed servers — the AI Diagram Maker MCP will appear there.",
    image: '~/assets/images/mcp-setup/installed-servers.png',
    alt: 'Installed MCP Servers list showing ai-diagram-maker with 5 tools enabled',
  },
];

/** Create diagram with prompt steps (section 4). */
export const createDiagramSteps: McpSetupStep[] = [
  {
    title: 'Step 1 — Enter your prompt',
    description:
      "Enter your prompt in the chat window of Cursor (or the AI you're using) and click <strong>Send</strong>.",
    image: '~/assets/images/mcp-setup/prompt-input.png',
    alt: 'Cursor chat with prompt and Send button',
  },
  {
    title: 'Step 2 — Diagram and link',
    description:
      'The diagram is created visually using the MCP and a link is generated that you can open for customization.',
    image: '~/assets/images/mcp-setup/prompt-output.png',
    alt: 'Generated diagram and link in Cursor chat',
  },
  {
    title: 'Step 3 — Open in browser',
    description: 'Click the link to open it in your browser and edit the diagram.',
    image: '~/assets/images/mcp-setup/generated-link.png',
    alt: 'Opening diagram link in browser',
  },
  {
    title: 'Step 4 — Edit the diagram',
    description:
      'You can now edit the diagram that was generated using the MCP tool (e.g. change labels, layout, or add nodes).',
    image: '~/assets/images/mcp-setup/diagram-edit.png',
    alt: 'Editing the generated diagram in AI Diagram Maker',
  },
];
