import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const iconFeaturesSections: GuideSection[] = [
    {
        id: 'shape-optimization',
        title: '13. How to optimize shapes for icons (automatic and manual)?',
        description:
            'Explains when the system automatically converts nodes to `shape: image` after icons are enabled, and how to manually apply optimization for container or nested nodes.',
        subsections: [
            {
                title: '13.1 How do I enable icon mode in the chat input?',
                description:
                    'To enable icon mode for your diagram, click the image icon in the chat input field and enter a prompt to generate icons.When icon mode is enabled the system may automatically optimize eligible nodes by switching them to `shape: image`.',
                image: '/images/docs/docs13.1.png',
                alt: 'Click the image icon in the chat input to enable icon mode',
            },
            {
                title: '13.2 Automatic shape optimization (standalone & leaf nodes)',
                description:
                    'When an icon is added the system will automatically change the node to `shape: image` for safe, generic shapes: `rectangle`, `square`, `oval`, `person`, and nodes with no explicit shape. This applies only when the node is a standalone node or a leaf node (no children), and only if it is not a container or a protected semantic shape. The goal is to make icons look cleaner without containers.',
                image: '/images/docs/docs13.2.png',
                alt: 'Generated diagram showing automatic icon shape optimization',
            },
            {
                title: '13.3 Container and parent nodes (manual only)',
                description:
                    'Automatic optimization is NOT applied to container/parent nodes (nodes that contain children, nested containers, grouped elements, or architecture boundary nodes). For these, the shape remains unchanged and the edit panel shows an "Apply Now" option so you can manually switch to `shape: image` if you want a cleaner icon appearance.',
                image: '/images/docs/docs13.3.png',
                alt: 'Manual Apply Now option for nested/container nodes',
            },
            {
                title: '13.4 Save your edits',
                description: 'After applying manual shape changes in the edit panel click "Save Changes" to persist the updated shape and styles to the diagram source.',
                image: '/images/docs/docs13.4.png',
                alt: 'Click Save Changes to apply node edits',
            },
            {
                title: '13.5 Result: Optimized diagram',
                description: 'When optimization is applied (automatic for eligible nodes or manual for containers) the diagram will render icons without the original border, providing a cleaner, icon-first appearance.',
                image: '/images/docs/docs13.5.png',
                alt: 'Final diagram with optimized shapes for icons',
            },
        ],
    },
];
