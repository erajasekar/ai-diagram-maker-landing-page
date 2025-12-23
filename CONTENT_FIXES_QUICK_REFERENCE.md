# Quick Fix Guide: December Strategy Content

## 🔴 CRITICAL FIX #1: GitHub Integration (16+ instances)

### ❌ What's WRONG (throughout the document):
```
"native GitHub integration, your diagrams finally live alongside your code"
"You can save the diagram definition directly to your repository"
"save the diagram source directly to your repo"
"When a colleague pulls the repo they get the latest diagrams too"
```

### ✅ What's CORRECT:
- We READ from public GitHub repos to generate diagrams
- We do NOT write back to repositories
- Users must manually export and commit diagrams
- Private repos: "coming soon"

### 🔧 FIND & REPLACE:

| Find | Replace With |
|------|-------------|
| `native GitHub integration` | `GitHub repository integration (public repos only)` |
| `save.*diagram.*to.*repo` | `export diagrams for manual commit to your repository` |
| `diagrams live alongside your code` | `generate diagrams from your GitHub codebase` |

### 📍 Pages to fix:
- Pillar Page: Lines 35, 163-167, 362
- Cluster 1: Line 362
- Cluster 3: Line 751
- Cluster 6: Lines 1210, 1262, 1264 (worst offender)
- Cluster 7: Line 1463
- Cluster 11: Line 1950

---

## 🔴 CRITICAL FIX #2: Diagram-as-Code Storage

### ❌ What's WRONG (Cluster 6, lines 1156-1159):
```
"The diagram source should be a text file. That text file should 
live in the same repository as the code it describes."
```
Implies automatic version control IN the repo.

### ✅ What's CORRECT:
- We generate D2 code that can be exported
- Users manually save and commit
- No automatic sync

### 🔧 FIX:
Change to: "The AI generates D2 code that you can export and manually commit to your repository for version control"

---

## ⚠️ VERIFY: Does "Regenerate" Button Exist?

**Cluster 11 is ENTIRELY about this feature.** Please confirm with product team:

- [ ] Is there a "Regenerate" button that updates existing diagrams?
- [ ] Or do users re-paste code to create new diagrams?

**If no Regenerate button:** Cluster 11 needs complete rewrite.

**References to check:**
- Cluster 5, line 1068
- Cluster 7, line 1431
- Cluster 11: entire page

---

## ⚠️ MODERATE FIX: VS Code/Cursor Integration

### Current text (Pillar, lines 169-170):
```
"For users of VS Code, Cursor, or Windsurf, we fit right in."
[Later admits]: "we don't have a plugin yet"
```

### 🔧 FIX:
Move disclaimer upfront:
```
"While we don't currently offer IDE plugins, you can easily 
copy code from VS Code, Cursor, or Windsurf and paste into 
AI Diagram Maker for instant visualization."
```

---

## ✅ ACCURATE (No changes needed)

These claims are all correct:
- ✅ Text-to-diagram via natural language
- ✅ Chat-based refinement
- ✅ Image upload (whiteboard to diagram)
- ✅ SQL dump import for ERDs
- ✅ Code parsing (Java/Python to diagrams)
- ✅ D2 as underlying language
- ✅ Free plan available
- ✅ PNG/SVG export

---

## 📋 CHECKLIST FOR CONTENT TEAM

### Before Publishing:
- [ ] Fix all 16+ GitHub integration claims
- [ ] Verify "Regenerate" functionality with product
- [ ] Add "public repos only" disclaimer
- [ ] Clarify VS Code integration = copy-paste
- [ ] Review Cluster 6 (Diagram-as-Code) - most critical
- [ ] Review Cluster 11 if Regenerate doesn't exist

### Search these terms in the doc:
- [ ] "save.*to.*repo" → Fix all
- [ ] "native GitHub integration" → Fix all
- [ ] "diagrams live alongside" → Fix all
- [ ] "Regenerate" → Verify feature exists
- [ ] "VS Code.*Cursor.*plugin" → Add disclaimer

---

## 🎯 PRIORITY ORDER

1. **Fix GitHub integration** (Critical - misrepresents core feature)
2. **Verify Regenerate feature** (Critical if feature doesn't exist)
3. **Add public repo disclaimer** (Important for accuracy)
4. **Clarify IDE integration** (Moderate - manages expectations)

---

## 💬 ONE-LINER FOR THE TEAM

> "The December Strategy content is well-written but claims we can SAVE diagrams TO GitHub repos. We actually READ FROM repos to generate diagrams. Users must manually export. This affects ~16 instances across the document. Fix before publishing."

---

**Full detailed report:** See `CONTENT_REVIEW_REPORT.md`

