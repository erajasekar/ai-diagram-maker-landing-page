import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const diagramCreationSections: GuideSection[] = [
    {
        id: 'diagram-creation',
        title: 'How to Create Diagrams ?',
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
                title: '1.4 How does the AI generate my diagram?',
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
        id: 'code-to-diagram',
        title: 'How do I create diagrams from repositories?',
        description: 'Generate architecture diagrams and visualizations directly from your GitHub repositories.',
        subsections: [
            {
                title: '2.1 How do I access the code analysis feature?',
                description:
                    'Navigate to the code icon in the bottom left corner of the interface. This opens the repository connection wizard that allows you to analyze your codebase and generate architectural diagrams automatically.',
                image: '/images/docs/docs11.1.png',
                alt: 'Code analysis navigation button',
            },
            {
                title: '2.2 How do I select repository type?',
                description:
                    'Choose between Public or Private repository access. Public repositories can be accessed without authentication, while Private repository support (coming soon) will allow you to connect your authenticated GitHub account for private codebase analysis.',
                image: '/images/docs/docs11.2.png',
                alt: 'Repository type selection interface',
            },
            {
                title: '2.3 Where do I enter the repository URL?',
                description:
                    'Enter your GitHub repository URL in the format: https://github.com/owner/repository. The system will validate the URL and prepare to fetch your repository structure for analysis.',
                image: '/images/docs/docs11.3.png',
                alt: 'Empty repository URL input field',
            },
            {
                title: '2.4 What happens after I enter the repository URL?',
                description:
                    'Once you provide a valid repository URL (e.g., https://github.com/jonatandb/todo-app-react-typescript), the system connects to GitHub and retrieves the repository structure, preparing it for file selection and analysis.',
                image: '/images/docs/docs11.4.png',
                alt: 'Repository URL entered in input field',
            },
            {
                title: '2.5 How do I select files for diagram generation?',
                description:
                    'The system displays all repository files and folders with their sizes. You can review which files are included or excluded by default. The interface shows a summary of included/excluded files and total count to help you understand what will be analyzed.',
                image: '/images/docs/docs11.5.png',
                alt: 'Repository file list with selection options',
            },
            {
                title: '2.6 Can I customize which files to include?',
                description:
                    'Yes! Click on individual files or folders to include or exclude them from analysis. You can expand directories to selectively include specific files. This gives you complete control over what code the AI analyzes, allowing you to focus on relevant components while excluding build files, dependencies, or other non-essential code.',
                image: '/images/docs/docs11.6.png',
                alt: 'File inclusion/exclusion interface',
            },
            {
                title: '2.7 What diagram types can I generate?',
                description:
                    'Choose from multiple diagram types to visualize your code: Flowchart (process flows and decision trees), Sequence Diagram (component interactions), ERD (database schema and relationships), UML Class Diagram (class structures and relationships), or System Architecture (high-level system components and interactions). Select the type that best represents your visualization needs.',
                image: '/images/docs/docs11.7.png',
                alt: 'Diagram type selection interface',
            },
            {
                title: '2.8 What are instruction templates?',
                description:
                    'Instruction templates provide predefined prompts optimized for different architectural views: Simple System Architecture (main components and interactions), Layered System Architecture (architectural layers and boundaries), Dependency Architecture (component dependencies), or File Directory Architecture (folder and file structure). These templates help the AI understand exactly what kind of diagram you want to generate.',
                image: '/images/docs/docs11.8.png',
                alt: 'Instruction template selection dropdown',
            },
            {
                title: '2.9 Can I write custom instructions?',
                description:
                    'Absolutely! Select "Custom Instructions" to write your own specific requirements for diagram generation. Describe exactly what you want to visualize, which components to focus on, what relationships to highlight, or any specific architectural patterns to emphasize. This gives you complete flexibility in how your codebase is visualized.',
                image: '/images/docs/docs11.9.png',
                alt: 'Custom instruction text input field',
            },
            {
                title: '2.10 How does the system analyze my code?',
                description:
                    'After configuration, the AI examines your repository structure, analyzes file relationships, understands code patterns, and processes your instructions. This intelligent analysis phase typically takes a few moments, depending on repository size and complexity.',
                image: '/images/docs/docs11.10.png',
                alt: 'Code analysis progress indicator',
            },
            {
                title: '2.11 What does the generated diagram look like?',
                description:
                    'The AI generates a professional architecture diagram based on your repository analysis and instructions. The diagram visualizes your codebase structure with proper component hierarchy, clear relationships, and intelligent layout. You can further refine the diagram using prompts or code editing, just like any other diagram in the platform.',
                image: '/images/docs/docs11.11.png',
                alt: 'Generated repository architecture diagram',
            },
        ],
    },
    {
        id: 'editing-options',
        title: 'How do I edit my diagrams?',
        description: 'Refine your diagrams using AI prompts or direct code editing.',
        subsections: [
            {
                title: '3.1 How do I edit using text prompts?',
                description: 'Type your editing instructions in plain English. Describe the changes you need—add elements, change connections, or adjust layout.',
                image: '/images/docs/docs2.1.png',
                alt: 'Follow-up message editing interface',
            },
            {
                title: '3.2 How does the AI apply my edits?',
                description: 'The AI processes your editing message and generates the updated diagram. The system remembers your diagram\'s context and applies intelligent refinements.',
                image: '/images/docs/docs2.2.png',
                alt: 'Follow-up message editing interface',
            },
            {
                title: '3.3 How do I switch to code editing?',
                description: 'Switch to code view to edit the D2 diagram code directly for maximum control and precision. This mode provides access to raw D2 syntax for fine-tuned adjustments.',
                image: '/images/docs/docs2.3.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '3.4 How do I edit the D2 code?',
                description: 'Edit D2 code directly for precise modifications. Use D2 syntax to create complex layouts, custom styling, and intricate relationships. Ideal for technical diagrams requiring exact specifications.',
                image: '/images/docs/docs2.4.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '3.5 Where can I learn more about D2?',
                description: 'You can enhance your diagrams by learning D2 syntax or embed them directly in your documentation:',
                image: '',
                alt: '',
                links: [
                    {
                        text: 'D2 Language Reference',
                        url: 'https://d2lang.com/'
                    },
                    {
                        text: 'D2 Plugins - Embed D2 diagrams',
                        url: 'https://github.com/terrastruct/d2?tab=readme-ov-file#community-plugins'
                    }
                ]
            },
        ],
    },
];