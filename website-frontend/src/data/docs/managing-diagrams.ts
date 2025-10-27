import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const managingDiagramsSections: GuideSection[] = [
    {
        id: 'opening-diagrams',
        title: 'How do I open saved diagrams?',
        description: 'Access and search your saved diagrams from the diagram library.',
        subsections: [
            {
                title: '5.1 Where is the Open Diagram option?',
                description: 'Click "Open Diagram" in the top-left menu to access your diagram library and continue work on previous projects.',
                image: '/images/docs/docs5.1.png',
                alt: 'Open diagram menu option',
            },
            {
                title: '5.2 How do I search in the diagram library?',
                description:
                    'Use the search bar to find diagrams by keywords, project names, or types. Quickly locate any diagram in your collection.',
                image: '/images/docs/docs5.2.png',
                alt: 'Diagram library with search',
            },
        ],
    },
    {
        id: 'dashboard-view',
        title: 'How do I use the dashboard?',
        description: 'View and manage all your diagrams from the dashboard.',
        subsections: [
            {
                title: '6.1 Where is the dashboard?',
                description:
                    'Click "Dashboard" in the top navigation to view all diagrams, recent activity, and workspace organization.',
                image: '/images/docs/docs6.1.png',
                alt: 'Dashboard navigation option',
            },
            {
                title: '6.2 How do I see my recent diagrams?',
                description: 'View recently created diagrams in the dashboard for quick access. Pick up where you left off without searching through your entire collection.',
                image: '/images/docs/docs6.2.png',
                alt: 'Recent diagrams in dashboard',
            },
            {
                title: '6.3 How do I search from the dashboard?',
                description: 'Use the dashboard search to find specific diagrams. Enter keywords, diagram names, or filter by date to locate diagrams in your dashboard view.',
                image: '/images/docs/docs6.3.png',
                alt: 'Dashboard search interface',
            },
        ],
    },
    {
        id: 'managing-workspace',
        title: 'How do I organize diagrams into workspaces?',
        description: 'Organize diagrams by creating and managing workspaces.',
        subsections: [
            {
                title: '7.1 Where do I manage workspaces?',
                description: 'Go to the dashboard to access workspace management features. This area provides tools for organizing diagrams into logical groups and maintaining a structured workflow.',
                image: '/images/docs/docs7.1.png',
                alt: 'Dashboard section navigation',
            },
            {
                title: '7.2 How do I create a workspace?',
                description:
                    'Click "Create Workspace" on the left side. Enter a name and optional description to organize diagrams by project or category. Workspaces help maintain clean separation between different types of work.',
                image: '/images/docs/docs7.2.png',
                alt: 'Create new workspace option',
            },
            {
                title: '7.3 How do I filter diagrams by workspace?',
                description: 'Filter diagrams by workspace to manage multiple collections separately. Work on different projects without mixing diagrams.',
                image: '/images/docs/docs7.3.png',
                alt: 'Workspace switching interface',
            },
            {
                title: '7.4 How do I assign a diagram to a workspace?',
                description:
                    'When creating a diagram, choose a workspace to keep your work organized. Each diagram is automatically filed in the appropriate location for easier retrieval.',
                image: '/images/docs/docs7.4.png',
                alt: 'Workspace selection during diagram creation',
            },
            {
                title: '7.5 How do I change title of a diagram?',
                description:
                    'Click the diagram title in the top-left corner to edit. Use descriptive names for better organization and searchability.',
                image: '/images/docs/docs7.5.png',
                alt: 'Diagram title editing option',
            },
        ],
    },
];