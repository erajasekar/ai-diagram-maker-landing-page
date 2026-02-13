import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const iconFeaturesSections: GuideSection[] = [
    {
        id: 'shape-optimization',
        title: '13. How to add icons to diagram',
        description:
            'Explains how icon mode adds icons to nodes automatically and how to manually apply icon styling for container or nested nodes.',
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
                    'When an icon is added the system may automatically switch the node to <strong>shape: image</strong> for safe, generic shapes such as rectangle, square, oval, person, and for nodes with no explicit shape. This automatic change only applies to standalone or leaf nodes (nodes without children) and never to container or protected semantic shapes. The goal is to make icons look cleaner when they do not need a container.',
                image: '/images/docs/docs13.2.png',
                alt: 'Generated diagram showing automatic icon optimization for standalone nodes',
            },
            {
                title: '13.3 Container and parent nodes (manual only)',
                description:
                    'For container or parent nodes the system will add an icon inside the node but will not change the node shape automatically. To replace the node border with the icon, open the edit panel and click "Apply Now" — this will switch the node to <strong>shape: image</strong> immediately for preview. Alternatively, open the shape dropdown and select <strong>shape: image</strong> manually.',
                image: '/images/docs/docs13.3.png',
                alt: 'Icon added inside a container node (manual change suggested)',
            },
            {
                title: '13.4 Save edits and result',
                description:
                    'After clicking "Apply Now" in the edit panel (for containers) or after automatic optimization for standalone nodes, click "Save Changes" to persist the updated shape and styles. The final diagram will render icons either inside the node or as the node image if you switched the shape to <strong>shape: image</strong>.',
                image: '/images/docs/docs13.4.png',
                alt: 'Final diagram with icons applied (either inside nodes or as image shape)',
            },
        ],
    },
];
