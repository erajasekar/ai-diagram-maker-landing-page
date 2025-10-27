import type { GuideSection } from '~/components/widgets/guide-sections/types';

export const managingDiagramsSections: GuideSection[] = [
    {
        id: 'opening-diagrams',
        title: 'Opening Diagrams',
        description: 'Access and manage your saved diagrams with ease. Learn how to navigate your diagram library and quickly find the projects you need to continue working on.',
        subsections: [
            {
                title: '5.1 Navigate to open diagram option',
                description: 'Click the "Open Diagram" option in the top-left menu to browse and access your saved diagrams. This provides instant access to your complete diagram library, allowing you to continue work on previous projects or reference past designs. Organize your workflow efficiently by quickly retrieving any diagram from your collection.',
                image: '/images/docs/docs5.1.png',
                alt: 'Open diagram menu option',
            },
            {
                title: '5.2 Diagram library with search',
                description:
                    'Browse your diagram collection with a search bar to quickly find and open previously created diagrams. Filter through your work by keywords, project names, or diagram types. This powerful search functionality ensures you can locate any diagram instantly, even in large collections with hundreds of saved projects.',
                image: '/images/docs/docs5.2.png',
                alt: 'Diagram library with search',
            },
        ],
    },
    {
        id: 'dashboard-view',
        title: 'Dashboard',
        description: 'Get an overview of your diagram projects and activity. Learn how to navigate your personal dashboard to track progress and manage your creative workflow.',
        subsections: [
            {
                title: '6.1 Navigate to dashboard',
                description:
                    'Access the dashboard from the top navigation to view all your created diagrams and manage your workspace. Navigate to the dashboard which is on the top navbar. This central hub provides an overview of your diagram collection, recent activity, and workspace organization. Use it to get a complete picture of your diagramming projects and productivity.',
                image: '/images/docs/docs6.1.png',
                alt: 'Dashboard navigation option',
            },
            {
                title: '6.2 View recent diagrams',
                description: 'View your recently created diagrams in the dashboard for quick access and continued editing. This chronological view helps you pick up where you left off and maintain momentum on active projects. Access your most recent work instantly without searching through your entire collection.',
                image: '/images/docs/docs6.2.png',
                alt: 'Recent diagrams in dashboard',
            },
            {
                title: '6.3 Search diagrams in dashboard',
                description: 'Use the search functionality within the dashboard to quickly find specific diagrams. Enter keywords, diagram names, or filter by date to locate your diagrams efficiently among your collection.',
                image: '/images/docs/docs6.3.png',
                alt: 'Dashboard search interface',
            },
        ],
    },
    {
        id: 'managing-workspace',
        title: 'Managing Workspace',
        description: 'Organize and maintain your diagram workspace effectively. Discover tools and features that help you keep your projects tidy and accessible.',
        subsections: [
            {
                title: '7.1 Navigate to dashboard section',
                description: 'Go to the dashboard section to access workspace management features. This dedicated area provides tools for organizing your diagrams into logical groups and maintaining a structured workflow. Access all workspace-related functionality from this central management hub.',
                image: '/images/docs/docs7.1.png',
                alt: 'Dashboard section navigation',
            },
            {
                title: '7.2 Create workspace option',
                description:
                    'On the left side, you have the option to create a new workspace for organizing your diagrams by project or category. When creating a workspace, you\'ll need to enter a name and optionally add a description to help identify and organize your work. Workspaces help you maintain clean separation between different types of work, making it easier to find and manage related diagrams. Create meaningful groupings that match your workflow and project structure.',
                image: '/images/docs/docs7.2.png',
                alt: 'Create new workspace option',
            },
            {
                title: '7.3 Filter diagram by workspaces',
                description: 'Easily filter diagrams by their associated workspaces to manage multiple diagram collections separately. This flexibility allows you to work on different projects or categories without mixing diagrams. Seamlessly transition between contexts while maintaining organization and focus on specific work areas.',
                image: '/images/docs/docs7.3.png',
                alt: 'Workspace switching interface',
            },
            {
                title: '7.4 Select workspace for diagram',
                description:
                    'When creating a new diagram, choose from your existing workspaces to keep your work organized by project or category. This ensures each diagram is automatically filed in the appropriate location, making future retrieval and management much easier. Maintain a clean, logical structure from the moment of creation.',
                image: '/images/docs/docs7.4.png',
                alt: 'Workspace selection during diagram creation',
            },
            {
                title: '7.5  Edit diagram title',
                description:
                    'Customize your diagram title in the top-left corner for better organization within your selected workspace. Choose descriptive, meaningful titles that make it easy to identify diagrams at a glance. Good naming conventions improve searchability and help team members understand diagram content quickly.',
                image: '/images/docs/docs7.5.png',
                alt: 'Diagram title editing option',
            },
        ],
    },
];