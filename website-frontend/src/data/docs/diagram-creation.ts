import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const diagramCreationSections: GuideSection[] = [
    {
        id: 'diagram-creation',
        title: 'How do I create diagrams?',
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
        title: 'How do I create diagrams from source code?',
        description: 'Follow the step-by-step guide below to create architecture diagrams and visualizations from your source code. You can either follow the steps for public repositories (sections 2.2.1-2.2.2) or the steps for private repositories (sections 2.3.1-2.3.4) based on your needs.',
        subsections: [
            {
                title: '2.1 Access the code analysis feature',
                description:
                    'Navigate to the code icon in the bottom left corner of the interface. This opens the repository connection wizard that allows you to analyze your codebase and generate architectural diagrams automatically.',
                image: '/images/docs/docs2.1.png',
                alt: 'Code analysis navigation button',
            },
            {
                title: '2.2.1 Select repository type - Public Repository',
                description:
                    'Choose "Public Repository" to access any public GitHub repository without authentication. This option allows you to analyze open-source codebases and generate diagrams instantly.',
                image: '/images/docs/docs2.2.1.png',
                alt: 'Public repository type selected',
            },
            {
                title: '2.2.2 Enter the repository URL (Public)',
                description:
                    'Enter your GitHub repository URL in the format: https://github.com/owner/repository (e.g., https://github.com/jonatandb/todo-app-react-typescript). The tool will validate the URL, connect to GitHub, and retrieve the repository structure for analysis.',
                image: '/images/docs/docs2.2.2.png',
                alt: 'Repository URL entered in input field',
            },
            {
                title: '2.3.1 Select repository type - Private Repository',
                description:
                    'Choose "Private Repository" to connect your GitHub account and access private repositories. This requires authentication and repository permissions.',
                image: '/images/docs/docs2.3.1.png',
                alt: 'Private repository type selected',
            },
            {
                title: '2.3.2 Connect GitHub Account (Private)',
                description:
                    'Click "Connect GitHub" to authorize AI Diagram Maker to access your private repositories. You\'ll be redirected to GitHub to grant the necessary permissions. Your tokens are never stored, and you control which repositories to grant access to.',
                image: '/images/docs/docs2.3.2.png',
                alt: 'GitHub account connection interface',
            },
            {
                title: '2.3.3 Select Repository Access (Private)',
                description:
                    'Choose whether to grant access to all repositories or only select specific repositories. Select "All repositories" for full access, or choose "Only select repositories" to limit access to specific repos. This is a one-time setup process.',
                image: '/images/docs/docs2.3.3.png',
                alt: 'Repository access selection interface',
            },
            {
                title: '2.3.4 Choose Project Repository (Private)',
                description:
                    'After clicking "Install", select which repository you want to generate a diagram from. You can browse through your connected repositories and choose the one you need. You can also connect another GitHub account if needed.',
                image: '/images/docs/docs2.3.4.png',
                alt: 'Project repository selection interface',
            },
            {
                title: '2.4 Select files for the diagram',
                description:
                    'After the repository files are listed, choose which files to include or exclude from the analysis. AI credit tokens are calculated based on token usage, which increases with the number and size of source code files selected. To reduce token consumption and costs, only include the minimum required files needed to create your diagram. Exclude unnecessary files such as images, configuration files, test code, build artifacts, and generated code that are not needed for diagram creation. Click on individual files or folders to toggle their selection, and expand directories to selectively include specific files. ',
                image: '/images/docs/docs2.4.png',
                alt: 'File inclusion/exclusion interface',
            },
            {
                title: '2.5 Choose diagram type',
                description:
                    'Choose from multiple diagram types to visualize your code: Flowchart (process flows and decision trees), Sequence Diagram (component interactions), ERD (database schema and relationships), UML Class Diagram (class structures and relationships), or System Architecture (high-level system components and interactions). Select the type that best represents your visualization needs.',
                image: '/images/docs/docs2.5.png',
                alt: 'Diagram type selection interface',
            },
            {
                title: '2.6 Select instruction template',
                description:
                    'Instruction templates provide predefined prompts optimized for different architectural views: Simple System Architecture (main components and interactions), Layered System Architecture (architectural layers and boundaries), Dependency Architecture (component dependencies), or File Directory Architecture (folder and file structure). These templates help the AI understand exactly what kind of diagram you want to generate.',
                image: '/images/docs/docs2.6.png',
                alt: 'Instruction template selection dropdown',
            },
            {
                title: '2.7 Write custom instructions (optional)',
                description:
                    'If the pre-built instruction templates don\'t fit your needs, select "Custom Instructions" to write your own specific requirements for diagram generation. Describe exactly what you want to visualize, which components to focus on, what relationships to highlight, or any specific architectural patterns to emphasize. This gives you complete flexibility in how your codebase is visualized.',
                image: '/images/docs/docs2.7.png',
                alt: 'Custom instruction text input field',
            },
            {
                title: '2.8 View the generated diagram',
                description:
                    'The AI generates a professional architecture diagram based on your repository analysis and instructions. The diagram visualizes your codebase structure with proper component hierarchy, clear relationships, and intelligent layout. You can further refine the diagram using prompts or code editing, just like any other diagram.',
                image: '/images/docs/docs2.8.png',
                alt: 'Generated repository architecture diagram',
            },
        ],
    },
    {
        id: 'edit-using-code',
        title: 'How do I edit diagrams using code?',
        description: 'Refine your diagrams using AI prompts, canvas interactions, or direct code editing.',
        subsections: [
            {
                title: '3.1 How do I edit using text prompts?',
                description: 'Type your editing instructions in plain English. Describe the changes you need—add elements, change connections, or adjust layout.',
                image: '/images/docs/docs3.1.png',
                alt: 'Follow-up message editing interface',
            },
            {
                title: '3.2 How do I switch to code editing?',
                description: 'Switch to code view to edit the D2 diagram code directly for maximum control and precision. This mode provides access to raw D2 syntax for fine-tuned adjustments.',
                image: '/images/docs/docs3.2.png',
                alt: 'Code editing mode interface',
            },
            {
                title: '3.3 How do I edit the D2 code?',
                description: 'Edit D2 code directly for precise modifications. Use D2 syntax to create complex layouts, custom styling, and intricate relationships. For example, if you want to change the label or style of a participant, place your cursor on the relevant code block (such as the "User" block in the example). The corresponding part of the diagram and code will be highlighted, making it easy to see and edit exactly what you want.',
                image: '/images/docs/docs3.3.png',
                alt: 'Code editing mode interface with highlighted code block',
            },
            {
                title: '3.4 How do I use Edit mode to modify elements on the Canvas?',
                description: 'Switch to Edit mode to select and modify diagram elements. Selecting a shape or text highlights the corresponding element for in-place edits. The canvas highlights the selected component so you can easily update labels, styles, or positions.',
                image: '/images/docs/docs3.4.png',
                alt: 'Canvas edit mode showing selection and highlights',
            },
            {
                title: '3.5 How do I use View mode to interact with the Canvas?',
                description: 'Switch to View mode on the canvas to interact with the rendered diagram. In View mode you can drag and reposition created diagrams and pan the canvas to inspect layout and spacing.',
                image: '/images/docs/docs3.5.png',
                alt: 'Canvas view mode where diagram can be dragged',
            },
            {
                title: '3.6 Where can I learn more about D2?',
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
    {
        id: 'widget-panel-editing',
        title: 'How do I edit diagrams using the edit widget?',
        description: 'Use the widget panel to visually edit nodes, connections, and markdown elements without writing code.',
        subsections: [
            {
                title: '4.1 How do I edit node label and shape?',
                description: 'Click any node element to select it. The widget panel displays controls to change the label text and shape type. This example uses a flowchart diagram to demonstrate changing node properties visually.',
                image: '/images/docs/docs4.1.png',
                alt: 'Widget panel showing label and shape editing controls for flowchart node',
            },
            {
                title: '4.2 How do I change node styles (fill color, stroke color, stroke width)?',
                description: 'Select a node element to access the style controls in the widget panel. You can change the fill color (background), stroke color (border), and stroke width. This example uses a sequence diagram to show how style changes affect the appearance.',
                image: '/images/docs/docs4.2.png',
                alt: 'Widget panel showing fill color, stroke color, and stroke width controls for sequence diagram node',
            },
            {
                title: '4.3 How do I change table node colors (heading and row)?',
                description: 'For table-style nodes in ER diagrams, select the node to access table-specific style controls. The widget panel lets you change the heading color and row color independently, allowing you to customize database entity appearance.',
                image: '/images/docs/docs4.3.png',
                alt: 'Widget panel showing heading color and row color controls for ER diagram table node',
            },
            {
                title: '4.4 How do I edit nested element properties?',
                description: 'For architecture diagrams with nested elements, click a parent container to reveal accordion controls in the widget panel. Expand the accordion to access nested children and modify their label, shape, fill color, stroke color, and stroke width individually.',
                image: '/images/docs/docs4.4.png',
                alt: 'Widget panel showing accordion with nested element properties for architecture diagram',
            },
            {
                title: '4.5 How do I change connection type and label?',
                description: 'Click any connection (edge) to select it. The widget panel displays controls to change the connection type: Forward (→), Backward (←), Bidirectional (↔), or Undirected (--). You can also edit the connection label directly. This example uses a UML diagram.',
                image: '/images/docs/docs4.5.png',
                alt: 'Widget panel showing connection type and label editing controls for UML diagram',
            },
            {
                title: '4.6 How do I change connection styles (line color, line style, stroke width)?',
                description: 'Select any connection to access style controls for lines. The widget panel allows you to change line color, line style (solid, dashed, dotted), and stroke width. This example uses an architecture diagram to demonstrate connection styling.',
                image: '/images/docs/docs4.6.png',
                alt: 'Widget panel showing line color, line style, and stroke width controls for architecture diagram connection',
            },
            {
                title: '4.7 How do I edit markdown content and styles?',
                description: 'Click a markdown element to select it. The widget panel provides a text editor for markdown content, plus style controls to change the background color and border color. This example uses an architecture diagram with embedded markdown annotations.',
                image: '/images/docs/docs4.7.png',
                alt: 'Widget panel showing markdown editor with background color and border color controls for architecture diagram',
            },
            {
                title: '4.8 How do I change font sizes?',
                description:
                    'Click the top font size icon on the canvas to open the Font Size Settings panel. Use the panel to adjust Shape Font Size and Connection Font Size (forward, backward, bidirectional and undirected) to improve readability and produce higher-quality exported images. Click "Save Changes" to apply the settings to the diagram.',
                image: '/images/docs/docs4.8.png',
                alt: 'Font Size Settings panel showing shape and connection font size controls',
            },
        ],
    },
];