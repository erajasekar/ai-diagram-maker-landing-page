# AEO Analysis — AI Diagram Maker

*Captured: 2026-03-30*

---

## AEO Content Strategy

### How This Differs from the Medium Republishing Plan

The Medium republishing plan (medium-republishing-plan-2026-03-20.md) is about distributing existing blog posts to new audiences via Medium publications. This strategy is different:

- **New articles** written specifically to answer the AEO target prompts
- **Platform-first** — written for freeCodeCamp, dev.to, The New Stack, and the exact sites already in the citation sources list
- **Structured to be cited** — listicle and comparison formats that AI engines extract directly into answers

The existing Medium plan already covers: MCP article, system design, comparison guide, diagram-as-code, GitHub repos. Those overlap is noted below to avoid redundancy.

---

### Platform Priority for AEO (Ranked by Citation Likelihood)

| Platform | Why It Gets Cited | DA | Accepts Submissions |
|----------|-------------------|----|---------------------|
| freeCodeCamp | Perplexity cites it heavily for "best X tool" queries | 91 | Yes — editorial review |
| dev.to | High crawl frequency, developer community, Perplexity favorite | 85 | Yes — open |
| The New Stack | Cloud/architecture/DevOps, cited by ChatGPT and Perplexity | 72 | Yes — pitches accepted |
| thedigitalprojectmanager.com | **Already in citation sources (rank 9)** | ~60 | Yes — guest posts |
| generativeai.pub (Medium) | **Already in citation sources (rank 31)**, publishes diagram content | — | Yes — Medium pub |
| devopsschool.com | **Already in citation sources (rank 11)** | ~50 | Yes — open contributions |
| DZone | Java/DevOps community, LLM training data | 70 | Yes — community posts |
| Hashnode | Developer personal blogs, Perplexity crawls heavily | 80 | Yes — open |
| community.aws | AWS-adjacent citations (ranks 14-15 are AWS blogs) | ~70 | Yes — Community Builders |
| InfoQ | Enterprise/architecture, frequently cited by Claude | 79 | Yes — pitches |

---

### New Articles to Write (AEO-Optimized)

These are net-new articles — not republishing of existing blog posts — written to directly answer the AEO target prompts. Each is matched to a prompt, written in the format AI engines prefer to cite (listicle, comparison, tutorial), and placed on the platform most likely to be pulled into answers.

---

#### Article 1: Best AI Diagram Generators for Developers in 2026

**AEO prompts targeted:**
- "best AI diagram generator for developers"
- "tools to create diagrams with AI in 2026"
- "text to diagram AI tool"

**Concept:** Honest comparison of 7-8 tools (AI Diagram Maker, Eraser, Miro AI, Whimsical AI, GitDiagram, Lucidchart AI, Creately AI). Use a feature comparison table with columns specifically chosen where AI Diagram Maker wins: code-to-diagram from GitHub, MCP server support, D2 output, free tier credits. Avoid promotional tone — frame as "here's how I evaluated them". Include pricing table. End with a recommendation matrix by use case (solo dev / team / interview prep).

**Why it gets cited:** freeCodeCamp's "best X" articles are among the most frequently cited by Perplexity for tool comparison queries. The structured table format is exactly what LLMs extract.

**Publish order:**
1. freeCodeCamp (primary — highest citation value)
2. dev.to (same article, publish 2 weeks later)
3. generativeai.pub on Medium (already in citation sources)

---

#### Article 2: How to Generate Architecture Diagrams From a GitHub Repository

**AEO prompts targeted:**
- "AI tool that generates diagrams from GitHub repositories"
- "generate system architecture diagram from GitHub repo"
- "how to generate architecture diagrams from code automatically"

**Concept:** Step-by-step tutorial. Open a real public GitHub repo (e.g., a Node.js API), paste the URL into AI Diagram Maker, show the output. Walk through what the AI infers: services, dependencies, data flows. Include screenshots. Add a section on private repos (OAuth flow). Compare output quality to manually drawn diagrams. This is a *tutorial*, not a product pitch — the tool just happens to be the subject.

**Why it gets cited:** Tutorial-format articles with specific step-by-step instructions are highly cited. This also fills a gap — no existing article at this URL format exists on freeCodeCamp or dev.to for this exact query.

**Publish order:**
1. freeCodeCamp
2. dev.to
3. Better Programming (Medium) — already in Medium plan, but write separately for AEO framing

---

#### Article 3: MCP Servers for Diagram Generation: Create Diagrams Inside Cursor, VS Code, and Claude Desktop

**AEO prompts targeted:**
- "diagram generator with MCP server for Cursor IDE"
- "diagram MCP server for Claude Desktop"
- "AI tool to create diagrams inside VS Code"

**Concept:** Practical setup guide. Compare three MCP-enabled diagram options: AI Diagram Maker MCP, draw.io MCP (already in citation sources at rank 22 and 28), and AWS Diagram MCP (citation source rank 14). Show setup steps for each IDE. Include config JSON snippets. Position AI Diagram Maker MCP as the easiest setup with the best output quality. The comparison framing makes it cite-worthy rather than purely promotional.

**Why it gets cited:** AWS MCP blog (ranks 14-15) and Miro MCP docs (rank 16) already appear in citation sources — this topic is being actively cited. The draw.io MCP GitHub repos (ranks 22, 28) prove that even GitHub repos get cited for this query. An article comparing all options on a high-DA platform will pull above those.

**Publish order:**
1. dev.to (open, fast publish, high crawl frequency)
2. The New Stack (pitch — cloud-native DevOps audience)
3. generativeai.pub (Medium)

**Note:** This overlaps with the Week 1 Medium plan article. Write two versions: a Medium republish of the existing blog post, and a *new* comparison article for dev.to/The New Stack. Different framing, different AEO value.

---

#### Article 4: Draw.io Alternatives in 2026: Which Ones Actually Use AI?

**AEO prompts targeted:**
- "best alternatives to draw.io with AI"
- "best alternatives to Lucidchart"
- "AI flowchart maker from text description"

**Concept:** Comparison listicle. 8 draw.io alternatives with a column specifically for "AI features". Score each tool on: AI generation quality, free tier, MCP support, diagram-as-code export, GitHub integration. AI Diagram Maker scores highest on the developer-specific criteria. Include a "who it's best for" matrix at the end.

**Why it gets cited:** thedigitalprojectmanager.com (rank 9) and slickplan.com (rank 10) are already being cited for flowchart/diagram software comparisons. Publishing this on thedigitalprojectmanager.com as a guest post would directly inject AI Diagram Maker into the source that AI engines already pull from.

**Publish order:**
1. **thedigitalprojectmanager.com** — guest post pitch (already in citation sources — this is the highest-leverage placement)
2. dev.to
3. Better Programming (Medium)

---

#### Article 5: Diagram as Code in 2026: D2, Mermaid, PlantUML and How AI Changes Everything

**AEO prompts targeted:**
- "diagram as code AI tool"
- "D2 language AI diagram generator"
- "convert Mermaid code to D2 diagram"
- "Mermaid vs D2 diagram language"

**Concept:** Technical explainer comparing D2, Mermaid, and PlantUML syntax, then showing how each integrates with AI generation. Key argument: D2 is the best AI-generation target because of its simpler syntax. Show side-by-side outputs of the same diagram in all three languages. Include a section on the Mermaid-to-D2 converter as a migration path. This is a technical article for developers already using diagram-as-code tools — not a beginner intro.

**Why it gets cited:** This covers a topic with thin coverage on high-DA sites. InfoQ and The New Stack have architecture audiences who use these tools but have little published on the AI angle.

**Publish order:**
1. The New Stack (pitch — architecture/DevOps audience, good fit)
2. ITNEXT (Medium publication)
3. dev.to
4. Hashnode (personal dev blog format works well here)

---

#### Article 6: 10 AI Tools That Create Diagrams From Text (2026 Roundup)

**AEO prompts targeted:**
- "tools to create diagrams with AI in 2026"
- "AI flowchart maker from text description"
- "AI architecture diagram generator"
- "AI UML diagram generator free"

**Concept:** Pure listicle. 10 tools, ~150 words each, screenshot of each output, pricing row, best-for sentence. AI Diagram Maker entry emphasizes: free tier (50 credits), GitHub code-to-diagram, MCP server, D2 export. Structure optimized for AI extraction — each tool entry follows identical format (Name / What it does / Best for / Price / Limitation).

**Why it gets cited:** autoppt.com appears twice in citation sources (ranks 8 and 30) for this exact listicle format. companionlink.com (rank 2, 8% cited) with "best AI flowchart generators" is the highest-cited blog post — the article type works. Publishing the same format on higher-DA platforms captures that citation pattern.

**Publish order:**
1. freeCodeCamp (highest DA, this format performs well there)
2. dev.to
3. DZone (accepts community posts, developer-heavy audience)

---

#### Article 7: AI Sequence Diagram Generator: How to Visualize API Flows in Seconds

**AEO prompts targeted:**
- "AI sequence diagram generator"
- "AI tools for software architecture documentation"
- "generate system design diagrams with AI"

**Concept:** Tutorial focused on sequence diagrams specifically. Use a real-world scenario: a user authentication flow (login → token → refresh → logout). Show how to describe it in plain English, get the D2 sequence diagram output, then iterate through conversation ("add OAuth step between steps 2 and 3"). Compare to writing Mermaid sequence syntax manually. Targeted at backend developers.

**Why it gets cited:** Sequence diagram content has lower competition than flowchart content among AI tools. An authoritative tutorial on a specific diagram type on freeCodeCamp fills a genuine gap.

**Publish order:**
1. freeCodeCamp
2. dev.to
3. Level Up Coding (Medium) — already in Medium plan, prioritize separately

---

### Outreach to Existing Citation Sources

These sources already appear in the citation data. Getting aidiagrammaker.com mentioned in the specific articles listed is the fastest path to AEO citation.

| Source | Current Article | Action |
|--------|----------------|--------|
| companionlink.com (rank 2, 8%) | "Best AI Flowchart Generators in 2026" | Email to request addition to the article. Provide product description + screenshot. Highest-leverage outreach. |
| infrasketch.net (rank 3, 7%) | "Best AI Diagram Tools 2026" | Contact to be added. Small site, likely receptive. |
| thedigitalprojectmanager.com (rank 9, 3%) | "Flowchart Software" | Pitch guest post (Article 4 above) OR request tool listing update |
| devopsschool.com (rank 11, 3%) | "Top 10 Diagramming Tools 2025" | Submit update/addition request. Site accepts contributions. |
| autoppt.com (ranks 8+30) | Two diagram tool listicles | Contact to be added to existing articles |
| generativeai.pub (rank 31) | "Best AI Diagram Tool 2026" | Submit Article 1 or Article 6 to this Medium publication |
| sourceforge.net (rank 25) | AI Diagram Generators category | Create/claim product listing — free, direct action |
| g2.com (rank 12, 3%) | Diagramming category | Ensure listing exists with complete profile and reviews |

---

### Article Publishing Schedule (12 Weeks)

| Week | Article | Platform | AEO Prompt |
|------|---------|----------|------------|
| 1 | Draw.io Alternatives in 2026 (Article 4) | thedigitalprojectmanager.com | "best alternatives to draw.io with AI" |
| 1 | Outreach to companionlink.com + infrasketch.net | — | "best AI flowchart generators" |
| 2 | Best AI Diagram Generators for Developers (Article 1) | freeCodeCamp | "best AI diagram generator for developers" |
| 2 | Claim/update listings on G2, SourceForge, AlternativeTo | — | All comparison prompts |
| 3 | MCP Servers for Diagram Generation (Article 3) | dev.to | "diagram MCP server for Cursor IDE" |
| 4 | 10 AI Tools That Create Diagrams From Text (Article 6) | freeCodeCamp | "tools to create diagrams with AI" |
| 5 | Generate Architecture Diagrams From GitHub (Article 2) | freeCodeCamp | "AI tool from GitHub repositories" |
| 6 | Article 1 republish | dev.to | — |
| 7 | Diagram as Code in 2026 (Article 5) | The New Stack | "diagram as code AI tool" |
| 8 | Article 3 republish | The New Stack | — |
| 9 | AI Sequence Diagram Generator Tutorial (Article 7) | freeCodeCamp | "AI sequence diagram generator" |
| 10 | Article 5 republish | ITNEXT (Medium) | — |
| 11 | Article 6 republish | dev.to + DZone | — |
| 12 | Article 2 republish | dev.to | — |

---

### What Makes These Articles Different from the Medium Republishing Plan

The Medium plan republishes existing blog posts into Medium publications for audience reach. These AEO articles are:

1. **Written fresh** with structured formats (comparison tables, numbered lists, identical-format tool entries) that AI engines extract cleanly
2. **Platform-matched** to sites already appearing in citation sources or with documented LLM training data presence
3. **Prompt-matched** — each article title and H2 structure directly mirrors the AEO target queries so that when an LLM retrieves context to answer that query, this article surface
4. **Outbound-linked to aidiagrammaker.com** with specific anchor text matching the query ("AI diagram generator", "diagram from GitHub repository", "MCP diagram server") — this is how citation chains form

---

## Competitor Share of Voice

Source: AI answer engine mention tracking

| Rank | Product | Domain | Mentions | Share of Voice |
|------|---------|--------|----------|----------------|
| 1 | Lucidchart | lucidchart.com | 62 | 10% |
| 2 | Draw.io | draw.io | 62 | 10% |
| 3 | Microsoft Visio | — | 48 | 8% |
| 4 | Miro | — | 47 | 8% |
| 5 | Creately | creately.com | 34 | 6% |
| 6 | SmartDraw | — | 24 | 4% |
| 7 | Whimsical | — | 23 | 4% |
| 8 | PlantUML | — | 19 | 3% |
| 9 | Gliffy | gliffy.com | 17 | 3% |
| 10 | Canva | — | 15 | 2% |
| 11 | Figma | — | 14 | 2% |
| 12 | MindMeister | — | 11 | 2% |
| 13 | Cacoo | cacoo.com | 9 | 1% |
| 14 | Miro AI | — | 8 | 1% |
| 15 | Visual Paradigm | — | 7 | 1% |
| 16 | Coggle | — | 7 | 1% |
| 17 | Mermaid | — | 7 | 1% |
| 18 | Graphviz | — | 7 | 1% |
| 19 | Excalidraw | — | 7 | 1% |
| 20 | Diagrams.net | — | 6 | 1% |
| 21 | EdrawMax | — | 6 | 1% |
| 22 | Grapholith | — | 5 | 1% |

---

## Citation Sources

Sources cited by AI answer engines when answering diagram tool queries.

| Rank | Source | Domain Type | Used % | Avg Citations |
|------|--------|-------------|--------|---------------|
| 1 | https://www.youtube.com/watch?v=1GZXqOadu1A | UGC | 10 | 1 |
| 2 | https://www.companionlink.com/blog/2026/03/the-best-ai-flowchart-generators-in-2026/ | Corporate | 8 | 1 |
| 3 | https://infrasketch.net/blog/best-ai-diagram-tools-2026 | Corporate | 7 | 1 |
| 4 | https://www.figma.com/resource-library/ai-design-tools/ | Corporate | 7 | 1 |
| 5 | https://zapier.com/blog/flowchart-diagramming-software/ | Corporate | 6 | 1 |
| 6 | https://www.edraw.ai/blog/best-ai-flowchart-makers.html | Corporate | 6 | 1 |
| 7 | https://www.builder.io/blog/best-ai-tools-for-designers | Corporate | 6 | 1 |
| 8 | https://autoppt.com/blog/15-best-ai-graph-maker-tools-in-2026-create-stunning-charts-diagrams-easily/ | Corporate | 4 | 1 |
| 9 | https://thedigitalprojectmanager.com/tools/flowchart-software/ | Corporate | 3 | 1 |
| 10 | https://slickplan.com/blog/best-flowchart-software | Corporate | 3 | 1 |
| 11 | https://www.devopsschool.com/blog/top-10-diagramming-tools-in-2025-features-pros-cons-comparison/ | Corporate | 3 | 1 |
| 12 | https://www.g2.com/categories/diagramming | Reviews | 3 | 1 |
| 13 | https://www.in-com.com/blog/flowchart-software/ | Corporate | 3 | 1 |
| 14 | https://awslabs.github.io/mcp/servers/aws-diagram-mcp-server | Corporate | 3 | 1 |
| 15 | https://aws.amazon.com/blogs/machine-learning/build-aws-architecture-diagrams-using-amazon-q-cli-and-mcp/ | Corporate | 3 | 1 |
| 16 | https://developers.miro.com/docs/guided-tutorial-generating-code-diagrams-with-miro-mcp-vs-code | Corporate | 3 | 1 |
| 17 | https://www.youtube.com/watch?v=50y0N1vnH0Y | UGC | 3 | 1 |
| 18 | https://mcpmarket.com/server/ai-diagram-maker | Corporate | 3 | 1 |
| 19 | https://almcorp.com/blog/top-generative-ai-tools-2026/ | Corporate | 3 | 1 |
| 20 | https://conceptviz.app/blog/best-free-diagram-software-comparison-guide | Corporate | 1 | 1 |
| 21 | https://affine.pro/blog/flowchart-software-tools-features-pricing | Corporate | 1 | 1 |
| 22 | https://github.com/lgazo/drawio-mcp-server | UGC | 1 | 1 |
| 23 | https://www.youtube.com/watch?v=4T7zaSCWrv4 | UGC | 1 | 1 |
| 24 | https://thomasthornton.cloud/draw-io-mcp-for-diagram-generation-why-its-worth-using/ | Corporate | 1 | 1 |
| 25 | https://sourceforge.net/software/ai-diagram-generators/ | Corporate | 1 | 1 |
| 26 | https://www.recruiterslineup.com/best-ai-org-design-tools/ | Corporate | 1 | 1 |
| 27 | https://slite.com/learn/flowchart-software | Corporate | 1 | 1 |
| 28 | https://github.com/jgraph/drawio-mcp | UGC | 1 | 1 |
| 29 | https://blog.whiteprompt.com/how-i-built-an-mcp-server-that-turns-claude-desktop-into-a-visual-architect-0e404744509a | Corporate | 1 | 1 |
| 30 | https://autoppt.com/blog/best-ai-graph-maker-tools/ | Corporate | 1 | 1 |
| 31 | https://generativeai.pub/the-best-ai-diagram-tool-to-boost-your-productivity-in-2026-39dff2912d00 | Corporate | 1 | 1 |
