# Schema.org Structured Data Components

This directory contains reusable Astro components for adding schema.org structured data to improve SEO and Google search results.

## Overview

All schema components follow a consistent pattern:
1. Accept props for customization
2. Use existing metadata/variables to avoid duplication
3. Output JSON-LD format in `<script type="application/ld+json">` tags
4. Are added via the `structured-data` slot in Layout.astro

## Available Components

### 1. WebSiteSchema.astro
**Purpose:** Basic website information for the homepage  
**Schema Type:** `WebSite`  
**Usage:**
```astro
<WebSiteSchema />
```
**Features:**
- Automatically uses site name and URL from config
- Includes SearchAction for site search functionality

### 2. SoftwareApplicationSchema.astro
**Purpose:** Describes the software application  
**Schema Type:** `SoftwareApplication`  
**Props:**
- `name` (optional): Application name
- `description` (optional): Application description
- `applicationCategory` (optional): Category (default: "DeveloperApplication")
- `operatingSystem` (optional): OS (default: "Web")
- `offers` (optional): Pricing information `{ price: string, priceCurrency: string }`

**Usage:**
```astro
<SoftwareApplicationSchema 
  name="AI Diagram Maker"
  description={metadata.description}
  offers={{ price: "5.00", priceCurrency: "USD" }}
/>
```

### 3. FAQPageSchema.astro
**Purpose:** Structured FAQ data for better search result features  
**Schema Type:** `FAQPage`  
**Props:**
- `items`: Array of FAQ items with `title` and `description`

**Usage:**
```astro
const faqItems = [
  { title: "Question?", description: "Answer..." }
];

<FAQPageSchema items={faqItems} />
```

**Best Practice:** Define FAQ items once and reuse for both UI component and schema:
```astro
<FAQs items={faqItems} />
<FAQPageSchema items={faqItems} />
```

### 4. VideoObjectSchema.astro
**Purpose:** Video content metadata for rich search results  
**Schema Type:** `VideoObject`  
**Props:**
- `name`: Video title
- `description`: Video description
- `thumbnailUrl`: Thumbnail image URL
- `uploadDate`: ISO 8601 date string
- `contentUrl` (optional): Direct video URL
- `embedUrl` (optional): Embed URL (e.g., YouTube)
- `duration` (optional): ISO 8601 duration (default: "PT2M30S")

**Usage:**
```astro
<VideoObjectSchema
  name="AI Diagram Maker Demo"
  description="Watch how AI creates diagrams"
  thumbnailUrl="https://i.ytimg.com/vi/VIDEO_ID/maxresdefault.jpg"
  uploadDate="2024-01-15T00:00:00Z"
  embedUrl="https://www.youtube.com/embed/VIDEO_ID"
  duration="PT2M30S"
/>
```

### 5. BreadcrumbListSchema.astro
**Purpose:** Navigation breadcrumbs for better site structure in search  
**Schema Type:** `BreadcrumbList`  
**Props:**
- `items`: Array of breadcrumb items with `name` and `url`

**Usage:**
```astro
const breadcrumbItems = [
  { name: 'Home', url: '/' },
  { name: 'Blog', url: '/blog' },
  { name: 'Article Title', url: '/blog/article' }
];

<BreadcrumbListSchema items={breadcrumbItems} />
```

### 6. ArticleSchema.astro
**Purpose:** Blog post/article metadata  
**Schema Type:** `Article`  
**Props:**
- `post`: Post object with title, excerpt, dates, author, category, tags
- `url`: Canonical URL of the article
- `image` (optional): Featured image URL

**Usage:**
```astro
<ArticleSchema 
  post={post} 
  url={canonicalUrl} 
  image={imageUrl} 
/>
```

## Implementation Pattern

### Adding Schema to a Page

1. **Import the schema components:**
```astro
---
import WebSiteSchema from '~/components/schema/WebSiteSchema.astro';
import SoftwareApplicationSchema from '~/components/schema/SoftwareApplicationSchema.astro';
---
```

2. **Add to the structured-data slot:**
```astro
<Layout metadata={metadata}>
  <Fragment slot="structured-data">
    <WebSiteSchema />
    <SoftwareApplicationSchema 
      name="Your App"
      description={metadata.description}
    />
  </Fragment>
  
  <!-- Page content -->
</Layout>
```

### Avoiding Duplication

**✅ Good - Reuse variables:**
```astro
const faqItems = [
  { title: "Question?", description: "Answer" }
];

<FAQs items={faqItems} />
<FAQPageSchema items={faqItems} />
```

**❌ Bad - Duplicate content:**
```astro
<FAQs items={[{ title: "Question?", description: "Answer" }]} />
<FAQPageSchema items={[{ title: "Question?", description: "Answer" }]} />
```

## Current Implementation

### Homepage (index.astro)
- ✅ WebSiteSchema
- ✅ SoftwareApplicationSchema
- ✅ FAQPageSchema
- ✅ VideoObjectSchema
- ✅ BreadcrumbListSchema

### Blog Posts ([...slug].astro)
- ✅ ArticleSchema
- ✅ BreadcrumbListSchema

### Pricing Page
- ✅ SoftwareApplicationSchema (with pricing)
- ✅ FAQPageSchema
- ✅ BreadcrumbListSchema

### Tool Pages (flowchart, sequence, ERD, UML generators)
- ✅ SoftwareApplicationSchema
- ✅ BreadcrumbListSchema

## Testing

### Validation Tools
1. **Google Rich Results Test:** https://search.google.com/test/rich-results
2. **Schema Markup Validator:** https://validator.schema.org/
3. **Google Search Console:** Monitor structured data in production

### Manual Testing
```bash
# Build the site
npm run build

# Check generated HTML for JSON-LD scripts
grep -r "application/ld+json" dist/
```

## Best Practices

1. **Use existing metadata:** Pull from frontmatter, config, or page metadata
2. **Define once, use everywhere:** Create variables for content used in both UI and schema
3. **Keep it simple:** Only add schema types that provide SEO value
4. **Test regularly:** Use Google's tools to validate markup
5. **Update with content:** When updating page content, update schema too
6. **Use absolute URLs:** Always use full URLs for images and links in schema

## Resources

- [Schema.org Documentation](https://schema.org/)
- [Google Search Central - Structured Data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Astro Structured Data Guide](https://stephen-lunt.dev/blog/astro-structured-data/)
