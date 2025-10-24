import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const viewingExportingSections: GuideSection[] = [
    {
        id: 'fullscreen-view',
        title: '4. Looking at diagram in full screen mode',
        subsections: [
            {
                title: '4.1 Navigate to full screen mode',
                description:
                    'Click the full screen button located in the top-right corner to expand your diagram for better visibility and detailed examination.',
                image: '/images/docs/docs4.1.png',
                alt: 'Full screen mode navigation',
            },
            {
                title: '4.2 View diagram in full screen',
                description: 'Enjoy your diagram in full screen mode for optimal viewing and detailed analysis of your work.',
                image: '/images/docs/docs4.2.png',
                alt: 'Full screen diagram view',
            },
        ],
    },
    {
        id: 'zoom-controls',
        title: '5. Zooming in and out',
        subsections: [
            {
                title: '5.1 Zoom controls in full screen mode',
                description:
                    'Use the zoom in and zoom out buttons in full screen mode to adjust the diagram size for optimal viewing and detailed examination.',
                image: '/images/docs/docs5.1.png',
                alt: 'Zoom in and out controls',
            },
        ],
    },
    {
        id: 'exporting',
        title: '6. Exporting to svg or png',
        subsections: [
            {
                title: '6.1 Export options',
                description:
                    'Download your diagrams in SVG or PNG formats for use in documents, presentations, or web content.',
                image: '/images/docs/docs6.1.png',
                alt: 'Export menu with format options',
            },
            {
                title: '6.2 PNG aspect ratios',
                description:
                    'Choose from multiple aspect ratios for PNG exports: Original Size, 1:1 (Square), 4:3 (Standard), 16:9 (Widescreen), A4 Landscape, A4 Portrait.',
                image: '/images/docs/docs6.2.png',
                alt: 'PNG export aspect ratio options',
            },
        ],
    },
];