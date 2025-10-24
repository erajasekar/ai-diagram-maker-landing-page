import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const managingDiagramsSections: GuideSection[] = [
    {
        id: 'opening-diagrams',
        title: '7. Opening existing diagrams',
        subsections: [
            {
                title: '7.1 Navigate to open diagram option',
                description: 'Click the "Open Diagram" option in the top-left menu to browse and access your saved diagrams.',
                image: '/images/docs/docs7.1.png',
                alt: 'Open diagram menu option',
            },
            {
                title: '7.2 Diagram library with search',
                description:
                    'Browse your diagram collection with a search bar to quickly find and open previously created diagrams.',
                image: '/images/docs/docs7.2.png',
                alt: 'Diagram library with search',
            },
        ],
    },
    {
        id: 'dashboard-view',
        title: '8. Going to dashboard to see all diagrams',
        subsections: [
            {
                title: '8.1 Navigate to dashboard',
                description:
                    'Access the dashboard from the top navigation to view all your created diagrams and manage your workspace.',
                image: '/images/docs/docs8.1.png',
                alt: 'Dashboard navigation option',
            },
            {
                title: '8.2 View recent diagrams',
                description: 'View your recently created diagrams in the dashboard for quick access and continued editing.',
                image: '/images/docs/docs8.2.png',
                alt: 'Recent diagrams in dashboard',
            },
        ],
    },
    {
        id: 'creating-workspace',
        title: '9. Creating new workspace',
        subsections: [
            {
                title: '9.1 Navigate to dashboard section',
                description: 'Go to the dashboard section to access workspace management features.',
                image: '/images/docs/docs9.1.png',
                alt: 'Dashboard section navigation',
            },
            {
                title: '9.2 Create workspace option',
                description:
                    'Find and click the option to create a new workspace for organizing your diagrams by project or category.',
                image: '/images/docs/docs9.2.png',
                alt: 'Create new workspace option',
            },
            {
                title: '9.3 Switch between workspaces',
                description: 'Easily switch between different workspaces to manage multiple diagram collections separately.',
                image: '/images/docs/docs9.3.png',
                alt: 'Workspace switching interface',
            },
        ],
    },
    {
        id: 'selecting-workspace',
        title: '10. Selecting workspace when creating diagrams to organize diagrams by workspace',
        subsections: [
            {
                title: '10.1 Select workspace during creation',
                description:
                    'When creating a new diagram, choose from your existing workspaces to keep your work organized by project or category.',
                image: '/images/docs/docs10.1.png',
                alt: 'Workspace selection during diagram creation',
            },
            {
                title: '10.2 Edit diagram name',
                description:
                    'Customize your diagram name in the top-left corner for better organization within your selected workspace.',
                image: '/images/docs/docs10.2.png',
                alt: 'Diagram name editing option',
            },
        ],
    },
];