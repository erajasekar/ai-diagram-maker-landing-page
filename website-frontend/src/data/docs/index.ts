import type { GuideSection } from '~/components/widgets/guide-sections/types';
import { diagramCreationSections } from './diagram-creation';
import { viewingExportingSections } from './viewing-exporting';
import { managingDiagramsSections } from './managing-diagrams';
import { advancedFeaturesSections } from './advanced-features';
import { iconFeaturesSections } from './icon-features';
import { apiMcpFeaturesSections } from './api-mcp-features';
import { d2ToMermaidSections } from './d2-to-mermaid';
import { planModeSections } from './plan-mode';

export const allDocSections: GuideSection[] = [
    ...diagramCreationSections,
    ...viewingExportingSections,
    ...managingDiagramsSections,
    ...advancedFeaturesSections,
    ...iconFeaturesSections,
    ...apiMcpFeaturesSections,
    ...d2ToMermaidSections,
    ...planModeSections,
];