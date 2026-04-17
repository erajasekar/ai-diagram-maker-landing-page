import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const diagramCreationSections: GuideSection[] = [
    {
        id: 'diagram-creation',
        title: 'How do I create diagrams?',
        description:
            'Create professional diagrams from text descriptions or images using AI. For large or complex diagrams, use Plan mode (subsections 1.3–1.5) to agree on structure before anything is drawn. For simple diagrams, use generate mode (subsection 1.6) to go straight from prompt to canvas. Image uploads and diagram type are covered below.',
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
                title: '1.3 When should I use Plan mode? (Complex Diagrams)',
                description:
                    'Use Plan mode when you are creating a <strong>big or complex</strong> diagram. Before the canvas is filled in, you want a clear structure: components, flows, and decisions spelled out so you can review them first. That way you plan, then refine or build from the plan instead of redoing a large diagram from scratch.\n\nTurn it on from the chat toolbar: click the <strong>lightbulb</strong> (Plan)—tooltip: <em>Plan — think before drawing</em>. The workspace shows <strong>Diagram Plan</strong> on the right; describe what you need in the chat and the structured plan appears there.\n\n<strong>Example prompt</strong> (copy and adapt—the guide screenshots use a request like this):\n\n<span class="block mt-3 whitespace-pre-wrap rounded-md border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 p-3 text-sm font-mono text-gray-800 dark:text-gray-200">Create a full-stack development plan for an E-commerce platform using MERN (MongoDB, Express, React, Node.js), JWT authentication, and AWS deployment.\n\nInclude:\n- Core features (auth, products, cart, orders, admin)\n- System architecture (frontend, backend, database, JWT flow)\n- Step-by-step phases (setup → development → testing → deployment)\n- AWS setup (S3, EC2, database, CI/CD)\n- Dependencies and tools\n- Risks and optimizations\n\nFinally, output a clear diagram structure using nodes and flows showing:\nUser → Frontend → Backend → Database + JWT authentication + AWS services</span>\n',
                image: '/images/docs/docs1.3.png',
                alt: 'Plan mode lightbulb control and empty Diagram Plan workspace',
            },
            {
                title: '1.4 Edit the plan or generate the diagram when it looks right',
                description:
                    'When the <strong>Draft</strong> plan matches what you want—diagram type, overview, and structure preview—choose your next step: click <strong>Edit</strong> to adjust the plan text, or click <strong>Generate Diagram</strong> if you are happy with the plan and want the visual drawn on the canvas immediately.',
                image: '/images/docs/docs1.4.png',
                alt: 'Diagram Plan draft with structure preview and Generate Diagram',
            },
            {
                title: '1.5 Diagram built from the plan',
                description:
                    'When you click <strong>Generate Diagram</strong>, the app creates the diagram on the canvas from your plan. You can keep iterating afterward with follow-up prompts, canvas tools, or code editing, the same as for any other diagram.',
                image: '/images/docs/docs1.5.png',
                alt: 'Generated system architecture diagram on canvas after Plan mode',
            },
            {
                title: '1.6 How do I use Generate mode? (Simple Diagrams)',
                description:
                    'If the diagram is <strong>simple</strong> or small enough that you do not need a separate planning step, use <strong>generate mode</strong>: leave Plan mode off (do not select the lightbulb), type what you want in the chat, and send. The AI generates the diagram directly on the canvas with auto-layout. You can still pick a diagram type from the selector and refine the result with more prompts or edits.',
                image: '/images/docs/docs1.6.png',
                alt: 'Prompt input interface with example',
            },
            {
                title: '1.7 How does the AI generate my diagram?',
                description:
                    'Your text description transforms into a professional diagram in seconds with proper spacing, connections, and styling. The result is ready for further refinement or direct use.',
                image: '/images/docs/docs1.7.png',
                alt: 'Generated diagram result',
            },
            {
                title: '1.8 How do I create a diagram from an image?',
                description: 'Upload an image and add a descriptive prompt. This feature digitizes hand-drawn sketches, imports from other tools, or recreates diagrams from photos and scanned documents.',
                image: '/images/docs/docs1.8.png',
                alt: 'Upload interface for diagram creation',
            },
            {
                title: '1.9 What happens after I upload an image?',
                description: 'The AI generates a professional diagram based on your uploaded image and prompt. The system transforms the visual content into an editable diagram with intelligent layout and styling.',
                image: '/images/docs/docs1.9.png',
                alt: 'Upload interface for diagram creation',
            },
            {
                title: '1.10 Can I choose the diagram type before creating a diagram?',
                description:
                    'Yes. Before you describe your diagram in the chat input, use the diagram-type icon (overlapping shapes) next to the input field to open the type selector. Choose Auto for AI to pick the best type, or pick a specific type such as Flowchart, System architecture, Sequence diagram, ERD, or UML class. Your selection is applied to the next diagram you generate from your prompt.',
                image: '/images/docs/docs1.10.png',
                alt: 'Diagram type selection popover with Auto, Flowchart, System architecture, Sequence diagram, ERD, UML class',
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
        id: 'customize-diagrams',
        title: 'How to customize diagrams?',
        description:
            'You can customize diagrams using the top toolbar and the bottom draggable bar.',
        subsections: [
            {
                title: '4.1 How do I change diagram colors and switch between light and dark theme?',
                description:
                    'Use the Color theme option in the top toolbar to change diagram colors and switch between light and dark theme. Choose from presets such as Pastel Layers, Tokyo Night, Monokai Pro, and more.',
                image: '/images/docs/docs4.1.png',
                alt: 'Top toolbar Color theme and Colors dropdown with light/dark switch and palette options',
            },
            {
                title: '4.2 Where do I set the layout direction (top-to-bottom, left-to-right, etc.)?',
                description:
                    'Use the Layout Direction option in the top toolbar to set the diagram flow:\n\n• Top → Bottom\n• Left → Right\n• Right → Left\n• Bottom → Top',
                image: '/images/docs/docs4.2.png',
                alt: 'Top toolbar Layout Direction dropdown with flow options',
            },
            {
                title: '4.3 What layout engine options are available (Adaptive vs Hierarchical)?',
                description:
                    'Use the Layout Engine option in the top toolbar:\n\n• <strong>Adaptive:</strong> handles complex, irregular diagrams with smarter edge placement\n• <strong>Hierarchical:</strong> strict top-down tree structure, best for simple directed graphs and flowcharts',
                image: '/images/docs/docs4.3.png',
                alt: 'Top toolbar Layout Engine dropdown with Adaptive and Hierarchical options',
            },
            {
                title: '4.4 Can I switch between Classic and Sketch look?',
                description:
                    'Use the Look option in the top toolbar:\n\n• <strong>Classic:</strong> standard crisp diagram rendering\n• <strong>Sketch:</strong> hand-drawn sketch style for a more casual look',
                image: '/images/docs/docs4.4.png',
                alt: 'Top toolbar Look dropdown with Classic and Sketch options',
            },
            {
                title: '4.5 Where do I change node and connection font size?',
                description:
                    'Use the font size (Aa) option in the top toolbar:\n\n• <strong>Node font size:</strong> S, M, L, XL presets or custom value\n• <strong>Connection font size:</strong> S, M, L, XL presets or custom value',
                image: '/images/docs/docs4.5.png',
                alt: 'Top toolbar font size popup with node and connection font size controls',
            },
            {
                title: '4.6 How do I edit a node label using the bottom draggable bar?',
                description:
                    'Click a node to select it; the bottom draggable bar appears with a label field and dedicated label editors:\n\n• <strong>Normal label:</strong> plain text\n• <strong>Markdown label:</strong> formatted content\n• <strong>Multi-line label:</strong> long scrollable text\n• <strong>Code content:</strong> dedicated editor for code snippets',
                image: '/images/docs/docs4.6.png',
                alt: 'Bottom draggable bar with label field and label editor options for selected node',
            },
            {
                title: '4.7 How do I change the shape of a node?',
                description:
                    'Select a node and use the shape picker in the bottom draggable bar to change its form. Choose from rectangles, ovals, diamonds, cylinders, hexagons, parallelograms, trapezoids, and other shapes. The palette opens above the bar so you can pick the shape that best fits your diagram.',
                image: '/images/docs/docs4.7.png',
                alt: 'Bottom draggable bar with shape palette for selected node',
            },
            {
                title: '4.8 How do I set fill color, stroke color, and stroke width for a node?',
                description:
                    'Select a node and use the fill and stroke controls in the bottom draggable bar:\n\n• <strong>Fill color:</strong> theme swatches, preset palettes (e.g. Soft Fills, Bold Fills, Neutrals), or custom hex value\n• <strong>Stroke color:</strong> same options as fill color\n• <strong>Stroke width:</strong> Thin, Normal, Medium, Thick, or Extra Thick, or custom value',
                image: '/images/docs/docs4.8.png',
                alt: 'Bottom draggable bar with fill color and stroke controls for selected node',
            },
            {
                title: '4.9 Can I apply a shadow to nodes?',
                description:
                    'Select a node and use the shadow option in the bottom draggable bar to add a shadow effect. Toggle "Shadow node shapes" to give the selected node a subtle drop shadow for a more polished look.',
                image: '/images/docs/docs4.9.png',
                alt: 'Bottom draggable bar with shadow option for selected node',
            },
            {
                title: '4.10 How do I move a node to a container, remove it from a container, or delete a container?',
                description:
                    'Select a node to use container options in the bottom draggable bar; select a container to delete it:\n\n• <strong>Move to Container:</strong> place the node inside an existing container or choose "Create new" to create one\n• <strong>Remove from Container:</strong> take the node out of its current container\n• <strong>Delete container:</strong> click the container to select it, then use the Delete container icon in the bottom bar',
                image: '/images/docs/docs4.10.png',
                alt: 'Bottom draggable bar with Move to Container, Remove from Container, and Delete container options',
            },
            {
                title: '4.11 How do I add a new node or connection, or delete a node?',
                description:
                    'Use the bottom draggable bar when a node or connection is selected:\n\n• <strong>Add new node:</strong> select a node to show the plus icon below it; click the plus to add a new node\n• <strong>Create connection:</strong> drag from the plus icon to another node to create a new connection\n• <strong>Delete node:</strong> select the node and use the delete (trash) icon in the bottom bar',
                image: '/images/docs/docs4.11.png',
                alt: 'Plus icon on selected node for adding node or connection, and delete icon in bottom draggable bar',
            },
            {
                title: '4.12 Can I add animation to a connection?',
                description:
                    'Select a connection to open the bottom draggable bar. Use the "Animate connections" option (waveform icon) to enable animation on that connection. Animated connections show a flowing effect along the line.',
                image: '/images/docs/docs4.12.png',
                alt: 'Bottom bar with Animate connections option for selected connection',
            },
            {
                title: '4.13 How do I edit connection properties (arrow type, line style, color, width)?',
                description:
                    'Click a connection to select it; the bottom draggable bar shows connection editing options:\n\n• <strong>Arrow type:</strong> Forward, Backward, Bidirectional, or Undirected\n• <strong>Line style:</strong> Solid, Dashed, or Long dash\n• <strong>Line color:</strong> theme swatches, preset palettes (e.g. Soft Fills, Bold Fills, Neutrals), or custom hex value\n• <strong>Width:</strong> Thin, Normal, Medium, Thick, or Extra Thick, or custom value\n• <strong>Delete Connection:</strong> use the trash icon to remove the connection',
                image: '/images/docs/docs4.13.png',
                alt: 'Bottom bar with connection properties: arrow type, line style, line color, width, and delete',
            },
            {
                title: '4.14 How do I edit markdown content and change its background and border color?',
                description:
                    'Click a markdown element (e.g. a title or markdown-labeled node) to select it. The bottom draggable bar shows:\n\n• <strong>Dedicated label editor:</strong> edit the markdown text\n• <strong>Background color:</strong> theme swatches and custom hex (same as fill color)\n• <strong>Border color:</strong> theme swatches and custom hex (same as stroke color)',
                image: '/images/docs/docs4.14.png',
                alt: 'Markdown content selected with label edit and color picker for background and border',
            },
        ],
    },
];