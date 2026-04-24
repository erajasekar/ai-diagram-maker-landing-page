import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const viewingExportingSections: GuideSection[] = [
    {
        id: 'viewing-options',
        title: 'How do I view my diagrams?',
        description: 'View diagrams in full-screen mode with zoom controls.',
        subsections: [
            {
                title: '5.1 How do I enter full-screen mode?',
                description:
                    'Click the full-screen button in the bottom left of diagram canvas to expand your diagram for better visibility.',
                image: '/images/docs/docs5.1.png',
                alt: 'Full screen mode navigation',
            },
            {
                title: '5.2 What can I do in full-screen mode?',
                description: 'In full-screen mode, you can examine every detail, connection, and element with enhanced clarity. The expanded view is ideal for presentations, detailed analysis, and reviewing complex diagrams.',
                image: '/images/docs/docs5.2.png',
                alt: 'Full screen diagram view',
            },
            {
                title: '5.3 How do I zoom in full-screen mode?',
                description:
                    'Use zoom buttons to adjust diagram size for optimal viewing. Focus on specific sections or view the complete overview. Controls maintain diagram quality at any zoom level.',
                image: '/images/docs/docs5.3.png',
                alt: 'Zoom in and out controls',
            },
        ],
    },
    {
        id: 'exporting',
        title: 'How do I export my diagrams?',
        description: 'Export diagrams as SVG or PNG in various formats.',
        subsections: [
            {
                title: '6.1 What export formats are available?',
                description:
                    'Download diagrams as SVG (scalable for printing) or PNG (pixel-perfect for digital use). Choose the format that suits your needs.',
                image: '/images/docs/docs6.1.png',
                alt: 'Export menu with format options',
            },
            {
                title: '6.2 What aspect ratios can I choose for PNG?',
                description:
                    'Choose from multiple aspect ratios: Original Size, 1:1 (Square), 4:3 (Standard), 16:9 (Widescreen), A4 Landscape, A4 Portrait. Each ratio optimizes your diagram for different use cases.',
                image: '/images/docs/docs6.2.png',
                alt: 'PNG export aspect ratio options',
            },
            {
                title: '6.3 How do I export as .drawio.xml?',
                description:
                    'Export your diagram as a .drawio.xml file (Draw.io format) to preserve editable diagram data and enable importing back into draw.io / diagrams.net for further editing.',
                image: '/images/docs/docs6.3.png',
                alt: 'Export as drawio format option',
            },
            {
                title: '6.4 How do I export as Mermaid?',
                description:
                    'Open the export menu and choose <strong>Export as Mermaid</strong> to download the diagram as Mermaid code. Use this format when you want to edit or share diagrams in Mermaid-compatible tools and workflows.',
                image: '/images/docs/docs6.4.png',
                alt: 'Export as Mermaid option in export menu',
            },
            {
                title: '6.5 How do I export as PDF?',
                description:
                    'Open the export menu and choose <strong>Export as PDF</strong> to save your diagram for printing or sharing. Select A4 Portrait for tall layouts or A4 Landscape for wide diagrams depending on how you want the page to render.',
                image: '/images/docs/docs6.5.png',
                alt: 'PDF export options for portrait and landscape',
            },
        ],
    },
];