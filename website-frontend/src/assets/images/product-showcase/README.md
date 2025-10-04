# Product Showcase Images

This directory contains the product showcase images displayed on the homepage.

## Required Images

Please save your product screenshots with the following names:

1. **er-diagram-example.png** - Your E-Commerce Database ER Diagram screenshot
2. **sequence-diagram-example.png** - Your Payment Processing Sequence Diagram screenshot
3. **architecture-diagram-example.png** - Additional architecture diagram (optional)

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
