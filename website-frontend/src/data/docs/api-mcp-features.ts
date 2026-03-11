import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const apiMcpFeaturesSections: GuideSection[] = [
    {
        id: 'manage-api-mcp-server',
        title: '14. How to manage API Key',
        description:
            'Create and manage API keys for use with the MCP server or CLI. You can create keys, copy them once after creation, and activate, deactivate, or delete them from Settings.',
        subsections: [
            {
                title: '14.1 Open Settings',
                description:
                    'Click the settings (gear) icon on the left navbar, or open the user profile dropdown in the top right and select <strong>Settings</strong>.',
                image: '/images/docs/docs14.1.png',
                alt: 'Settings icon on left navbar and Settings option in user dropdown menu',
            },
            {
                title: '14.2 Create API key',
                description:
                    'On the Settings page, go and find <strong>API Keys</strong>. Click the <strong>Create API key</strong> button (green button with a plus icon) to start creating a new API key.',
                image: '/images/docs/docs14.2.png',
                alt: 'Integrations page with API Keys section and Create API key button',
            },
            {
                title: '14.3 Name your key and create',
                description:
                    'In the <strong>Create API key</strong> modal, give your key a name so you can recognize it later (e.g. "MCP Server", "CLI"). Enter the name in the <strong>Name</strong> field and click the <strong>Create</strong> button.',
                image: '/images/docs/docs14.3.png',
                alt: 'Create API key modal with name field and Create button',
            },
            {
                title: '14.4 Copy your key immediately',
                description:
                    'After creation, the new API key is shown in a modal. <strong>Copy your key now</strong> — it will not be shown again. Store the key securely; anyone with this key can access your account. Do not share it or commit it to version control. Click <strong>Done</strong> when finished.',
                image: '/images/docs/docs14.4.png',
                alt: 'API key created modal with key to copy and security warning',
            },
            {
                title: '14.5 Manage API keys',
                description:
                    'The API Keys list shows all keys you have created. Each key displays its name, creation date, and is in <strong>Active</strong> state by default. You can <strong>Deactivate</strong> a key using the Deactivate API key icon, and <strong>Activate</strong> it again with the Activate API key icon. To remove a key you no longer need, click the delete (trash) icon. For deactivate, activate, and delete actions, a confirmation dialog will appear.',
                image: '/images/docs/docs14.5.png',
                alt: 'API Keys list with Active status, Deactivate, and Delete options',
            },
        ],
    },
];
