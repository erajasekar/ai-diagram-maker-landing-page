import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const planModeSections: GuideSection[] = [
    {
        id: 'plan-mode',
        title: '16. How do I plan a diagram before generating it?',
        description:
            'Use Plan mode when you want a structured blueprint first—diagram type, overview, and a node-and-flow style outline—before the canvas is drawn. Refine the draft, save edits, then generate the visual diagram. The example prompt below matches the screenshots in this section.',
        subsections: [
            {
                title: '16.1 Turn on Plan mode and describe what you need',
                description:
                    'In the chat input toolbar, click the <strong>lightbulb</strong> (Plan). The tooltip reads <em>Plan — think before drawing</em>. The main workspace switches to <strong>Diagram Plan</strong>: type your requirements in the chat; a structured plan appears on the right for review before you generate.\n\n<strong>Example prompt</strong> (copy and adapt—the guide screenshots use a request like this):\n\n<span class="block mt-3 whitespace-pre-wrap rounded-md border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 p-3 text-sm font-mono text-gray-800 dark:text-gray-200">Create a full-stack development plan for an E-commerce platform using MERN (MongoDB, Express, React, Node.js), JWT authentication, and AWS deployment.\n\nInclude:\n- Core features (auth, products, cart, orders, admin)\n- System architecture (frontend, backend, database, JWT flow)\n- Step-by-step phases (setup → development → testing → deployment)\n- AWS setup (S3, EC2, database, CI/CD)\n- Dependencies and tools\n- Risks and optimizations\n\nFinally, output a clear diagram structure using nodes and flows showing:\nUser → Frontend → Backend → Database + JWT authentication + AWS services</span>\n',
                image: '/images/docs/docs16.1.png',
                alt: 'Plan mode lightbulb control and empty Diagram Plan workspace',
            },
            {
                title: '16.2 Review the draft plan',
                description:
                    'After you send a prompt, the plan opens as a <strong>Draft</strong> with diagram type, overview text, and a <strong>structure preview</strong> (a compact outline of nodes and flows). Use <strong>Edit</strong> to change the plan in the editor, or <strong>Generate Diagram</strong> when you are satisfied to render the visual diagram on the canvas.',
                image: '/images/docs/docs16.2.png',
                alt: 'Diagram Plan draft with structure preview and Generate Diagram',
            },
            {
                title: '16.3 Edit and save the plan',
                description:
                    'Click <strong>Edit</strong> to open the plan as Markdown (for example <strong>Diagram Type</strong> and <strong>Content</strong> with overview and key flows). Adjust the text, then click <strong>Save</strong> to keep your changes or <strong>Cancel</strong> to discard them and return to the draft view.',
                image: '/images/docs/docs16.3.png',
                alt: 'Plan editor with Markdown content and Save or Cancel',
            },
            {
                title: '16.4 Generate the diagram',
                description:
                    'When the plan reflects what you want, use <strong>Generate Diagram</strong>. The app builds the diagram on the canvas from the saved plan so you can keep iterating with the usual canvas and chat tools.',
                image: '/images/docs/docs16.4.png',
                alt: 'Generated system architecture diagram on canvas after Plan mode',
            },
        ],
    },
];
