# Documentation Data Structure

This directory contains the segregated documentation data for the AI Diagram Maker user guide.

## File Structure

- `index.ts` - Main export file that combines all documentation sections
- `diagram-creation.ts` - Sections 1-3: Creating and editing diagrams
- `viewing-exporting.ts` - Sections 4-6: Viewing, zooming, and exporting diagrams
- `managing-diagrams.ts` - Sections 7-10: Opening diagrams, dashboard, and workspaces
- `advanced-features.ts` - Sections 11-15: Version control, uploads, and account management

## Usage

Import the combined sections in your Astro components:

```typescript
import { allDocSections } from '~/data/docs';
```

Or import specific sections:

```typescript
import { diagramCreationSections } from '~/data/docs/diagram-creation';
```

## Benefits

- **Modularity**: Each feature area is in its own file for easier maintenance
- **Scalability**: Easy to add new sections or modify existing ones
- **Collaboration**: Multiple developers can work on different sections simultaneously
- **Performance**: Better code splitting and loading

## Adding New Sections

1. Create a new TypeScript file in this directory
2. Export an array of `GuideSection` objects
3. Add the import to `index.ts`
4. Include it in the `allDocSections` array