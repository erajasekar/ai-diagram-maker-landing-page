import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const advancedFeaturesSections: GuideSection[] = [
    {
        id: 'version-navigation',
        title: '11. Navigating to previous version of diagram',
        subsections: [
            {
                title: '11.1 Version navigation controls for paid users',
                description:
                    'Use the version control buttons to navigate back and forth through previous versions of your diagram. This is a paid feature.',
                image: '/images/docs/docs11.1.png',
                alt: 'Version navigation controls',
            },
        ],
    },
    {
        id: 'revert-version',
        title: '12. Reverting to older version',
        subsections: [
            {
                title: '12.1 Revert option for paid users',
                description:
                    'Return to a previous version of your diagram. This feature clears chat history and is available for paid users only.',
                image: '/images/docs/docs12.1.png',
                alt: 'Revert to older version option',
            },
        ],
    },
    {
        id: 'upload-creation',
        title: '13. Creating diagram by uploading image or document',
        subsections: [
            {
                title: '13.1 Upload and generate',
                description: 'Upload an image or document, add a prompt, and generate a diagram based on the visual content.',
                image: '/images/docs/docs13.1.png',
                alt: 'Upload interface for diagram creation',
            },
        ],
    },
    {
        id: 'clear-chat-history',
        title: '14. Clear chat history',
        subsections: [
            {
                title: '14.1 Clear history option',
                description:
                    'Clear your chat history while preserving the diagram to reduce token usage. This option is available in code mode.',
                image: '/images/docs/docs14.1.png',
                alt: 'Clear chat history option',
            },
        ],
    },
    {
        id: 'account-credits',
        title: '15. Clicking at user profile account to see available credits',
        subsections: [
            {
                title: '15.1 Navigate to account section',
                description: 'Click your profile icon in the top navigation to access the account menu options.',
                image: '/images/docs/docs15.1.png',
                alt: 'Profile icon navigation',
            },
            {
                title: '15.2 View account details',
                description:
                    'Select "Account" from the menu to view your account details including email, current plan, available credits, account status, and last updated information.',
                image: '/images/docs/docs15.2.png',
                alt: 'Account details and credits view',
            },
        ],
    },
];