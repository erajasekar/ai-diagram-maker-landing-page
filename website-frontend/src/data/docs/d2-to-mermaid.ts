import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const d2ToMermaidSections: GuideSection[] = [
    {
        id: 'convert-d2-to-mermaid',
        title: '15. How to convert D2 code to Mermaid?',
        description:
            'Convert your existing D2 diagram code into Mermaid syntax, then open it directly in Mermaid Live Editor or copy the Mermaid code for reuse.',
        subsections: [
            {
                title: '15.1 Use Convert to Mermaid from the left sidebar',
                description:
                    'Open a diagram that has D2 code, then click the <strong>Convert to Mermaid</strong> button in the left sidebar. This action converts your current D2 code into Mermaid syntax.',
                image: '/images/docs/docs15.1.png',
                alt: 'Convert to Mermaid button in left sidebar',
            },
            {
                title: '15.2 Open Mermaid Live Editor or copy Mermaid code',
                description:
                    'After conversion, review the generated Mermaid code. You can click <strong>Open in Mermaid Live</strong> to continue editing in Mermaid Live Editor, or use <strong>Copy</strong> to paste the code anywhere you need.',
                image: '/images/docs/docs15.2.png',
                alt: 'Converted Mermaid code with Open in Mermaid Live and Copy actions',
            },
            {
                title: '15.3 Mermaid diagram opened in Mermaid Live Editor',
                description:
                    'When you choose <strong>Open in Mermaid Live</strong>, your converted Mermaid code opens in Mermaid Live Editor, where you can visually inspect and further refine the diagram.',
                image: '/images/docs/docs15.3.png',
                alt: 'Converted Mermaid diagram opened in Mermaid Live Editor',
            },
        ],
    },
];
