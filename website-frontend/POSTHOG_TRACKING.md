# PostHog Button Tracking

## Simple Implementation

PostHog's autocapture already tracks all button clicks. We just add `data-ph-label` attributes to make filtering easier.

## Usage

Add `data-ph-label` to any button for easy filtering in PostHog:

```astro
<Button 
  variant="primary"
  text="Get Started"
  data-ph-label="hero-cta-start"
/>
```

## Filtering in PostHog

In PostHog, filter autocaptured clicks by:
- **Element**: `data-ph-label = "hero-cta-start"`

## Examples Added

- Hero CTAs: `hero-cta-start-diagramming`, `hero-cta-watch-demo`
- Header: `header-get-started`
- Bottom CTA: `bottom-cta-start-designing`

That's it! PostHog handles the rest.

