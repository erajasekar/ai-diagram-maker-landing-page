import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const advancedFeaturesSections: GuideSection[] = [
    {
        id: 'version-control',
        title: 'Version Control',
        subsections: [
            {
                title: '8.1 Version navigation controls for paid users',
                description:
                    'Use the version control buttons to navigate back and forth through previous versions of your diagram. This premium feature allows you to review the evolution of your work and understand how your diagram has changed over time. Perfect for tracking progress, reverting unwanted changes, or demonstrating iterative improvements.',
                image: '/images/docs/docs11.1.png',
                alt: 'Version navigation controls',
            },
            {
                title: '8.2 Revert option for paid users',
                description:
                    'Return to a previous version of your diagram with this powerful undo feature. This premium capability clears chat history and restores your diagram to an earlier state, giving you complete control over your work\'s evolution. Essential for correcting mistakes or exploring different design directions without losing progress.',
                image: '/images/docs/docs12.1.png',
                alt: 'Revert to older version option',
            },
        ],
    },
    {
        id: 'account-credits',
        title: 'Account',
        subsections: [
            {
                title: '9.1 Navigate to account section',
                description: 'Click your profile icon in the top navigation to access the account menu options. This dropdown provides quick access to account management, billing information, and user preferences. The profile icon serves as your gateway to all account-related features and settings.',
                image: '/images/docs/docs15.1.png',
                alt: 'Profile icon navigation',
            },
            {
                title: '9.2 View account details',
                description:
                    'Select "Account" from the menu to view your account details including email, current plan, available credits, account status, and last updated information. This comprehensive dashboard shows your usage statistics, billing history, and account health. Monitor your credits and plan details to ensure uninterrupted service.',
                image: '/images/docs/docs15.2.png',
                alt: 'Account details and credits view',
            },
        ],
    },
    {
        id: 'user-tips',
        title: 'User Tips',
        subsections: [
            {
                title: '10.1 Clear history option',
                description:
                    'Clear your chat history while preserving the diagram to reduce token usage and start fresh conversations. This optimization feature is available in code mode and helps manage AI context efficiently. Perfect for long sessions where you want to reset the conversation while keeping your diagram intact. The key benefit is significant cost savings by reducing token consumption in lengthy AI conversations.',
                image: '/images/docs/docs14.1.png',
                alt: 'Clear chat history option',
            },
        ],
    },
];