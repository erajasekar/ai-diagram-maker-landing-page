import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const advancedFeaturesSections: GuideSection[] = [
    {
        id: 'version-control',
        title: 'Version Control',
        description: 'Track changes and maintain different versions of your diagrams. Learn premium features that allow you to navigate through your diagram\'s history and revert when needed.',
        subsections: [
            {
                title: '8.1 Version navigation controls',
                description:
                    'Use the version control buttons to navigate back and forth through previous versions of your diagram. This premium feature for paid users allows you to review the evolution of your work and understand how your diagram has changed over time. Perfect for tracking progress, reverting unwanted changes, or demonstrating iterative improvements.',
                image: '/images/docs/docs8.1.png',
                alt: 'Version navigation controls',
            },
            {
                title: '8.2 Revert option',
                description:
                    'Return to a previous version of your diagram with this powerful undo feature. This premium capability for paid users clears chat history and restores your diagram to an earlier state, giving you complete control over your work\'s evolution. Essential for correcting mistakes or exploring different design directions without losing progress.',
                image: '/images/docs/docs8.2.png',
                alt: 'Revert to older version option',
            },
        ],
    },
    {
        id: 'account-credits',
        title: 'Manage Account',
        description: 'Manage your account settings and track your usage. Learn about credits, billing, and account management features available to premium users.',
        subsections: [
            {
                title: '9.1 Navigate to account section',
                description: 'Click your profile icon in the top navigation to access the account menu options. This dropdown provides quick access to account management, billing information, and user preferences. The profile icon serves as your gateway to all account-related features and settings.',
                image: '/images/docs/docs9.1.png',
                alt: 'Profile icon navigation',
            },
            {
                title: '9.2 View account usage',
                description:
                    'Select "Account" from the menu to view your account details including email, current plan, available credits, account status, and last updated information. This comprehensive dashboard shows your usage statistics, billing history, and account health. Monitor your credits and plan details to ensure uninterrupted service.',
                image: '/images/docs/docs9.2.png',
                alt: 'Account details and credits view',
            },
        ],
    },
    {
        id: 'user-tips',
        title: 'Tips and Tricks',
        description: 'Discover helpful tips and best practices for getting the most out of our diagram creation tool. Learn shortcuts and techniques to enhance your productivity.',
        subsections: [
            {
                title: '10.1 Clear history option',
                description:
                    'Clear your chat history while preserving the diagram to reduce token usage and start fresh conversations. This optimization feature is available in code mode and helps manage AI context efficiently. Perfect for long sessions where you want to reset the conversation while keeping your diagram intact. The key benefit is significant cost savings by reducing token consumption in lengthy AI conversations.',
                image: '/images/docs/docs10.1.png',
                alt: 'Clear chat history option',
            },
        ],
    },
];