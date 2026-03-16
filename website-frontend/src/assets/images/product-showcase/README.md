# Product Showcase Images

This directory contains the product showcase images displayed on the homepage.

## Required Images

Please save your product screenshots with the following names:

1. **mcp-server-1.png** - MCP config in mcp.json with generated Simple Process Flowchart (featured first in gallery)
2. **mcp-server-2.png** - MCP flowchart from chat with "Open in AI Diagram Maker" link
3. **mcp-server-3.png** - Sequence diagram (e.g. User Communication Sequence) generated from text in chat
4. **cursor-mcp-diagram-example.png** - Cursor IDE with AI Diagram Maker MCP showing a generated diagram (recommended: screenshot of Cursor with MCP UI)
5. **order-system-er-example.png** - E-Commerce Database ER Diagram screenshot
6. **payment-processing-example.png** - Payment Processing Sequence Diagram screenshot
7. **architecture-diagram-example.png** - Additional architecture diagram (optional)

## Image Guidelines

- **Format**: PNG or JPG
- **Recommended size**: 1200x900px (4:3 aspect ratio)
- **Max file size**: Keep under 500KB for optimal loading
- **Quality**: High resolution for lightbox viewing

## Current Setup

The gallery is configured to display 3 images in a responsive grid:
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

Each image includes:
- Hover effects with title and description overlay
- Click to open in full-screen lightbox
- Keyboard navigation (arrow keys, ESC)
- Image counter and captions

## How to Add More Images

To add more images, edit `/src/pages/index.astro` and add entries to the `images` array in the `ProductShowcase` component:

```astro
{
  src: '~/assets/images/product-showcase/your-image.png',
  alt: 'Descriptive alt text for accessibility',
  title: 'Display Title',
  description: 'Brief description shown on hover'
}
```
