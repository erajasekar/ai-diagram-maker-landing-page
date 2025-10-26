import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const diagramCreationSections: GuideSection[] = [
    {
        id: 'diagram-creation',
        title: 'Diagram Creation',
        description: 'Master the art of creating stunning diagrams from simple text descriptions. Learn how to transform your ideas into professional visuals using our AI-powered platform.',
        subsections: [
            {
                title: '1.1 Home page access',
                description:
                    'Start your diagram creation journey from our home page. Click "Get Started" in the navigation bar or use the prominent "Start Diagramming" button to begin. The system will guide you through a secure login process to access all features and ensure your work is saved to your personal account.',
                image: '/images/docs/docs1.1.png',
                alt: 'Home page with Get Started options',
            },
            {
                title: '1.2 Empty canvas interface',
                description:
                    'After login, you\'re presented with a clean, empty canvas ready for your creative input. This distraction-free environment provides all the tools you need while maintaining focus on your diagram creation. The interface is designed to be intuitive, with clear prompts and helpful guidance for first-time users.',
                image: '/images/docs/docs1.2.png',
                alt: 'Empty canvas interface',
            },
            {
                title: '1.3 Creating diagram with prompt submission',
                description:
                    'Simply type your diagram requirements in natural language - describe the relationships, components, and layout you need. Our advanced AI interprets your description and generates professional diagrams instantly, supporting complex workflows, system architectures, and data flows with intelligent auto-layout. No technical expertise required - just describe what you want to visualize.',
                image: '/images/docs/docs1.3.png',
                alt: 'Prompt input interface with example',
            },
            {
                title: '1.4 Diagram generation result',
                description:
                    'Watch as your text description transforms into a professional diagram in seconds. The AI-powered system creates visually appealing layouts with proper spacing, connections, and styling. You can immediately see your conceptual ideas brought to life, ready for further refinement or direct use in your projects.',
                image: '/images/docs/docs1.4.png',
                alt: 'Generated diagram result',
            },
            {
                title: '1.5 Upload image and type prompt',
                description: 'Upload an image or document and add a descriptive prompt to initiate the diagram creation process. This feature allows you to digitize hand-drawn sketches, import from other tools, or recreate diagrams from photos and scanned documents by providing both visual input and textual guidance.',
                image: '/images/docs/docs1.5.png',
                alt: 'Upload interface for diagram creation',
            },
            {
                title: '1.6 Image generation based on request',
                description: 'Watch as the AI generates a professional diagram based on your uploaded image and prompt. The system transforms the visual content into an editable diagram with intelligent layout and styling, bringing your concepts to life instantly.',
                image: '/images/docs/docs1.6.png',
                alt: 'Upload interface for diagram creation',
            },
        ],
    },
    {
        id: 'editing-options',
        title: 'Editing Options',
        description: 'Discover powerful editing tools to refine and perfect your diagrams. Make precise adjustments, add details, and customize your creations with intuitive controls.',
        subsections: [
            {
                title: '2.1 Enter editing message',
                description: 'Enter your editing instructions by typing what changes you want to make to your diagram. Simply describe the modifications you need in plain English - whether it\'s adding new elements, changing connections, or adjusting the layout.',
                image: '/images/docs/docs2.1.png',
                alt: 'Follow-up message editing interface',
            },
            {
                title: '2.2 Diagram generation result',
                description: 'Watch as the AI processes your editing message and generates the updated diagram. The system remembers your diagram\'s context and applies intelligent refinements to help you achieve the perfect visualization.',
                image: '/images/docs/docs2.2.png',
                alt: 'Follow-up message editing interface',
            },
            {
                title: '2.3 Navigate to code mode',
                description: 'Switch to code view to directly edit the underlying D2 diagram code for maximum control and precision. This mode gives you access to the raw D2 syntax, allowing you to make fine-tuned adjustments that may not be possible through natural language prompts. Perfect for advanced users who want complete customization of their diagrams.',
                image: '/images/docs/docs2.3.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '2.4 Edit Using d2 code',
                description: 'Take full control by editing the D2 diagram code directly for precise modifications and advanced customization. Leverage the power of D2\'s syntax to create complex layouts, custom styling, and intricate relationships that go beyond what natural language can achieve. This approach is ideal for technical diagrams requiring exact specifications and professional presentation.',
                image: '/images/docs/docs2.4.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '2.5 Copy D2 code to external sites',
                description: 'You can copy the generated D2 code and paste it into external D2 visualization tools to view and share your diagrams. Popular options include:',
                image: '',
                alt: '',
                links: [
                    {
                        text: 'Official D2 Playground',
                        url: 'https://d2lang.com/tour/'
                    },
                    {
                        text: 'Interactive Editor',
                        url: 'https://play.d2lang.com/'
                    },
                    {
                        text: 'D2 GitHub Repository',
                        url: 'https://github.com/terrastruct/d2'
                    },
                    {
                        text: 'D2 Documentation',
                        url: 'https://d2lang.com/'
                    }
                ]
            },
        ],
    },
];