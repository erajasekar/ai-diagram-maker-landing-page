import type { GuideSection } from '~/components/widgets/GuideSections.astro';
import { diagramCreationSections } from './diagram-creation';
import { viewingExportingSections } from './viewing-exporting';
import { managingDiagramsSections } from './managing-diagrams';
import { advancedFeaturesSections } from './advanced-features';

export const allDocSections: GuideSection[] = [
    ...diagramCreationSections,
    ...viewingExportingSections,
    ...managingDiagramsSections,
    ...advancedFeaturesSections,
];