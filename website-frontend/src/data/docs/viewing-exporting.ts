import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const viewingExportingSections: GuideSection[] = [
    {
        id: 'viewing-options',
        title: 'Viewing Options',
        description: 'Explore different ways to view and examine your diagrams. Learn about full-screen mode and other viewing features that enhance your diagram analysis experience.',
        subsections: [
            {
                title: '3.1 Navigate to full screen mode',
                description:
                    'Click the full screen button located in the top-right corner to expand your diagram for better visibility and detailed examination. This immersive view eliminates distractions and provides more space to analyze complex diagrams with enhanced clarity. Perfect for reviewing intricate workflows or presenting your work to others with maximum visual impact.',
                image: '/images/docs/docs3.1.png',
                alt: 'Full screen mode navigation',
            },
            {
                title: '3.2 View diagram in full screen',
                description: 'Enjoy your diagram in full screen mode for optimal viewing and detailed analysis of your work. This expanded view allows you to examine every detail, connection, and element with crystal-clear precision. Ideal for quality assurance, client presentations, or simply appreciating the full scope of your diagram creation.',
                image: '/images/docs/docs3.2.png',
                alt: 'Full screen diagram view',
            },
            {
                title: '3.3 Zoom controls in full screen mode',
                description:
                    'Use the zoom in and zoom out buttons in full screen mode to adjust the diagram size for optimal viewing and detailed examination. Fine-tune your perspective to focus on specific sections or get the complete overview. These controls provide smooth scaling that maintains diagram quality and readability at any zoom level.',
                image: '/images/docs/docs3.3.png',
                alt: 'Zoom in and out controls',
            },
        ],
    },
    {
        id: 'exporting',
        title: 'Exporting',
        description: 'Learn how to save and share your diagrams in various formats. Discover export options that allow you to integrate your creations into documents, presentations, and websites.',
        subsections: [
            {
                title: '4.1 Export options',
                description:
                    'Download your diagrams in SVG or PNG formats for use in documents, presentations, or web content. SVG format preserves scalability for high-quality printing, while PNG provides pixel-perfect images for digital use. Choose the format that best suits your specific presentation or publication needs.',
                image: '/images/docs/docs4.1.png',
                alt: 'Export menu with format options',
            },
            {
                title: '4.2 PNG aspect ratios',
                description:
                    'Choose from multiple aspect ratios for PNG exports: Original Size, 1:1 (Square), 4:3 (Standard), 16:9 (Widescreen), A4 Landscape, A4 Portrait. Each ratio optimizes your diagram for different use cases - from social media posts to professional presentations. Select the perfect dimensions to match your target platform or document format.',
                image: '/images/docs/docs4.2.png',
                alt: 'PNG export aspect ratio options',
            },
        ],
    },
];