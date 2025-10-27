import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const diagramCreationSections: GuideSection[] = [
    {
        id: 'diagram-creation',
        title: 'Diagram Creation',
        description: 'Create professional diagrams from text descriptions or images using AI.',
        subsections: [
            {
                title: '1.1 How do I access the AI Diagram Maker?',
                description:
                    'Click "Get Started" in the navigation bar or the "Start Diagramming" button. Log in to access all features and save your work to your account.',
                image: '/images/docs/docs1.1.png',
                alt: 'Home page with Get Started options',
            },
            {
                title: '1.2 What does the creation interface look like?',
                description:
                    'After login, you\'ll see a clean canvas ready for input. ',
                image: '/images/docs/docs1.2.png',
                alt: 'Empty canvas interface',
            },
            {
                title: '1.3 How do I create a diagram from text?',
                description:
                    'Type your diagram requirements in natural language or copy-paste content from existing documents. Describe relationships, components, and layout. The AI generates professional diagrams instantly with intelligent auto-layout. No technical expertise required.',
                image: '/images/docs/docs1.3.png',
                alt: 'Prompt input interface with example',
            },
            {
                title: '1.4 What happens after I submit my text prompt?',
                description:
                    'Your text description transforms into a professional diagram in seconds with proper spacing, connections, and styling. The result is ready for further refinement or direct use.',
                image: '/images/docs/docs1.4.png',
                alt: 'Generated diagram result',
            },
            {
                title: '1.5 How do I create a diagram from an image?',
                description: 'Upload an image and add a descriptive prompt. This feature digitizes hand-drawn sketches, imports from other tools, or recreates diagrams from photos and scanned documents.',
                image: '/images/docs/docs1.5.png',
                alt: 'Upload interface for diagram creation',
            },
            {
                title: '1.6 What happens after I upload an image?',
                description: 'The AI generates a professional diagram based on your uploaded image and prompt. The system transforms the visual content into an editable diagram with intelligent layout and styling.',
                image: '/images/docs/docs1.6.png',
                alt: 'Upload interface for diagram creation',
            },
        ],
    },
    {
        id: 'editing-options',
        title: 'How do I edit my diagrams?',
        description: 'Refine your diagrams using AI prompts or direct code editing.',
        subsections: [
            {
                title: '2.1 How do I edit using text prompts?',
                description: 'Type your editing instructions in plain English. Describe the changes you need—add elements, change connections, or adjust layout.',
                image: '/images/docs/docs2.1.png',
                alt: 'Follow-up message editing interface',
            },
            {
                title: '2.2 What happens after I submit editing instructions?',
                description: 'The AI processes your editing message and generates the updated diagram. The system remembers your diagram\'s context and applies intelligent refinements.',
                image: '/images/docs/docs2.2.png',
                alt: 'Follow-up message editing interface',
            },
            {
                title: '2.3 How do I switch to code editing?',
                description: 'Switch to code view to edit the D2 diagram code directly for maximum control and precision. This mode provides access to raw D2 syntax for fine-tuned adjustments.',
                image: '/images/docs/docs2.3.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '2.4 How do I edit the D2 code?',
                description: 'Edit D2 code directly for precise modifications. Use D2 syntax to create complex layouts, custom styling, and intricate relationships. Ideal for technical diagrams requiring exact specifications.',
                image: '/images/docs/docs2.4.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '2.5 Where can I learn more about D2?',
                description: 'Copy the generated D2 code and paste it into external D2 visualization tools. Popular resources include:',
                image: '',
                alt: '',
                links: [
                    {
                        text: 'D2 Language Reference',
                        url: 'https://d2lang.com/'
                    },
                    {
                        text: 'D2 plugins to embed D2 diagrams',
                        url: 'https://github.com/terrastruct/d2?tab=readme-ov-file#community-plugins'
                    }
                ]
            },
        ],
    },
];