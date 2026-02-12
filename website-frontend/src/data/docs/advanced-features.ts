import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const advancedFeaturesSections: GuideSection[] = [
    {
        id: 'version-control',
        title: 'How do I manage diagram versions? (Premium)',
        description: 'Track changes and revert to previous versions (premium feature).',
        subsections: [
            {
                title: '10.1 How do I view previous versions?',
                description:
                    'Use version control buttons to navigate through previous versions of your diagram. This premium feature allows you to review the evolution of your work (paid users only).',
                image: '/images/docs/docs10.1.png',
                alt: 'Version navigation controls',
            },
            {
                title: '10.2 How do I revert to an older version?',
                description:
                    'Click revert to restore a previous version. This clears chat history and restores your diagram to an earlier state (premium feature for paid users).',
                image: '/images/docs/docs10.2.png',
                alt: 'Revert to older version option',
            },
        ],
    },
    {
        id: 'account-credits',
        title: 'How do I manage my account?',
        description: 'View account details, credits, and billing information.',
        subsections: [
            {
                title: '11.1 Where are my account settings?',
                description: 'Click your profile icon in the top-right corner to access account settings, billing information, and preferences.',
                image: '/images/docs/docs11.1.png',
                alt: 'Profile icon navigation',
            },
            {
                title: '11.2 How do I check my credits and usage?',
                description:
                    'Select "Account" from the menu to view email, current plan, available credits, and billing history. Monitor your usage to ensure uninterrupted service.',
                image: '/images/docs/docs11.2.png',
                alt: 'Account details and credits view',
            },
        ],
    },
    {
        id: 'user-tips',
        title: 'How can I improve my workflow?',
        description: 'Discover helpful tips and best practices for enhancing productivity.',
        subsections: [
            {
                title: '12.1 How do I reduce token usage?',
                description:
                    'Minimize token consumption and costs with these strategies:\n\n• <a href="/user-guide#widget-panel-editing" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline">Use the Edit Panel</a> – Modify labels, shapes, colors, and connections visually without consuming tokens\n\n• <a href="/user-guide#edit-using-code" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline">Edit D2 Code Directly</a> – Make precise code changes for elements not available in the edit panel\n\n• Pre-process Documents – Extract key information using Claude or ChatGPT first, then use focused prompts instead of uploading large documents\n\n• Clear Chat History – Remove conversation history while preserving your diagram to reduce context size',
                image: '/images/docs/docs12.1.png',
                alt: 'Clear chat history option',
            },
        ],
    },
    // shape-optimization content moved to icon-features.ts
];