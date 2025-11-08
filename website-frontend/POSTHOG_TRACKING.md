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

## Tracking Labels Added

### Homepage
- `hero-cta-start-diagramming` - Hero primary CTA
- `hero-cta-watch-demo` - Hero demo button
- `header-get-started` - Header Get Started button
- `bottom-cta-start-designing` - Bottom CTA

### Pricing Page
- `pricing-toggle-monthly` - Monthly toggle button
- `pricing-toggle-yearly` - Yearly toggle button
- `pricing-basic-plan` - Basic plan button
- `pricing-plus-plan` - Plus plan button
- `pricing-max-plan` - Max plan button

### Free Tools Pages (Flowchart, Sequence, ERD, UML)
- `free-tool-generate-diagram` - Generate button
- `free-tool-signup-free` - Sign up button

That's it! PostHog autocapture handles the rest.

