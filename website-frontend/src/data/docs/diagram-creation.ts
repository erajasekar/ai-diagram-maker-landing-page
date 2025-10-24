import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const diagramCreationSections: GuideSection[] = [
    {
        id: 'creating-diagram-prompt',
        title: '1. Creating diagram using prompt',
        subsections: [
            {
                title: '1.1 Empty interface without any prompt',
                description:
                    'Start with our clean, empty interface designed for creating diagrams. This is where you begin your diagram creation journey.',
                image: '/images/docs/docs1.1.png',
                alt: 'Empty diagram creation interface',
            },
            {
                title: '1.2 Creating diagram with prompt submission',
                description:
                    'Enter your diagram description in natural language and click submit to generate your diagram. Our AI understands plain English descriptions.',
                image: '/images/docs/docs1.2.png',
                alt: 'Prompt input interface with example',
            },
        ],
    },
    {
        id: 'editing-followup',
        title: '2. Editing it using follow up message',
        subsections: [
            {
                title: '2.1 Editing with follow-up messages',
                description:
                    'Continue the conversation with the AI by typing what changes you want to make to your diagram. Simply describe the modifications you need.',
                image: '/images/docs/docs2.1.png',
                alt: 'Follow-up message editing interface',
            },
        ],
    },
    {
        id: 'editing-code',
        title: '3. Quickly editing it by directly editing d2 code',
        subsections: [
            {
                title: '3.1 Navigate to code mode ',
                description: 'Switch to code view to directly edit the underlying D2 diagram code.',
                image: '/images/docs/docs3.1.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '3.2 Edit Using d2 code',
                description: 'By editing the D2 diagram code for precise modifications and advanced customization.',
                image: '/images/docs/docs3.2.png',
                alt: 'Code editing mode interface',
            },
        ],
    },
];