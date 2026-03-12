import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const iconFeaturesSections: GuideSection[] = [
    {
        id: 'shape-optimization',
        title: '13. How do I add and manage icons in diagrams?',
        description:
            'Add icons to nodes using icon mode in the chat (automatic) or the bottom draggable bar (Add icon, Select Icon popover). Browse by category, then change or remove icons from the bottom bar when a node with an icon is selected.',
        subsections: [
            {
                title: '13.1 How do I enable icon mode in the chat input?',
                description:
                    "Icon mode automatically suggests and adds an appropriate icon inside nodes based on the node label. To enable it, click the image icon in the chat input and enter a prompt. Example prompt you can use: \n\nA user's request hits a Google Cloud Load Balancer. Traffic is routed to a Google Compute Engine (GCE) VM instance inside a VPC network. The app connects to a Cloud SQL (PostgreSQL) database for storage and uses Google Cloud Storage for file uploads.\n\nWhen icon mode adds icons, the system may also update the node's appearance by changing some simple shapes to <strong>shape: image</strong> so the icon is displayed as the node image. Provide a generated diagram screenshot here after you run the prompt.",
                image: '/images/docs/docs13.1.png',
                alt: 'Enable icon mode and provide a prompt (screenshot placeholder)',
            },
            {
                title: '13.2 Automatic shape optimization (standalone & leaf nodes)',
                description:
                    'When an icon is added the system may automatically switch the node to <strong>shape: image</strong> for safe, generic shapes such as rectangle, square, oval, person, and for nodes with no explicit shape. The system intelligently decides which nodes can be safely updated to standalone icon mode. The goal is to make icons look cleaner when they do not need a container.',
                image: '/images/docs/docs13.2.png',
                alt: 'Generated diagram showing automatic icon optimization for standalone nodes',
            },
            {
                title: '13.3 How do I add an icon to a node that does not have one?',
                description:
                    'Select a node that does not have an icon. The bottom draggable bar displays an "Add icon" option. Click it to open the Select Icon popover, where you can search for an icon or pick one from the grid. Use "All Categories" to view and browse all available icon categories.',
                image: '/images/docs/docs13.3.png',
                alt: 'Add icon option in bottom bar and Select Icon popover for node without icon',
            },
            {
                title: '13.4 How do I browse icons by category?',
                description:
                    'In the Select Icon popover:\n\n• Click "All Categories" to see the full list (e.g. Essentials, AWS, Azure, GCP)\n• Click a category to browse its icons\n• Choose the icon you want for the selected node',
                image: '/images/docs/docs13.4.png',
                alt: 'Select Icon popover with All Categories and category list',
            },
            {
                title: '13.5 How do I update or remove an icon from a node?',
                description:
                    'Click a node that already has an icon. The bottom draggable bar shows:\n\n• <strong>Change icon:</strong> opens the Select Icon popover to pick a different icon\n• <strong>Remove icon:</strong> clears the icon from the node',
                image: '/images/docs/docs13.5.png',
                alt: 'Bottom bar with Change icon and Remove icon options for node with icon',
            },
        ],
    },
];
