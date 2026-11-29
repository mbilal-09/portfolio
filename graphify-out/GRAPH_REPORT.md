# Graph Report - portfolio  (2026-11-29)

## Corpus Check
- 23 files · ~8,205 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .xml 1, .css 1)

## Summary
- 228 nodes · 417 edges · 11 communities
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a72da81`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- npm Dependencies
- App.jsx
- CV Skills and Roles
- Muhammad Bilal
- Portfolio Projects
- Employers and Roles
- App.jsx
- White Background Portrait
- Vite React Tooling
- Favicon Headshot
- Vercel Deploy Config

## God Nodes (most connected - your core abstractions)
1. `Stack` - 23 edges
2. `Muhammad Bilal` - 16 edges
3. `Muhammad Bilal` - 16 edges
4. `Freelancer (June 2024–Present)` - 12 edges
5. `Mid-Level Full Stack Developer (May 2024–Present)` - 12 edges
6. `App()` - 11 edges
7. `react` - 10 edges
8. `Junior Full Stack Developer (Jan 2024–May 2024)` - 10 edges
9. `MERN Stack Intern (Oct 2023–Dec 2023)` - 9 edges
10. `Projects` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Stack` --shares_data_with--> `Skills`  [INFERRED]
  public/cv.html → public/resume.pdf
- `Muhammad Bilal` --references--> `Portfolio Website`  [INFERRED]
  public/resume.pdf → index.html
- `Muhammad Bilal` --conceptually_related_to--> `Muhammad Bilal`  [INFERRED]
  index.html → public/cv.html
- `Muhammad Bilal` --references--> `Portfolio Website`  [INFERRED]
  public/cv.html → index.html
- `Muhammad Bilal` --conceptually_related_to--> `Muhammad Bilal`  [INFERRED]
  public/resume.pdf → public/cv.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Schema.org site identity** — index_website, index_profile_page, index_muhammad_bilal [EXTRACTED 1.00]
- **Professional experience timeline** — public_cv_mid_level_full_stack_developer, public_cv_freelancer, public_cv_junior_full_stack_developer, public_cv_mern_stack_intern [EXTRACTED 1.00]
- **Portfolio project set** — public_cv_jadwa_investment, public_cv_ectotrack, public_cv_ask_me_anything, public_cv_dream_meaning_pro, public_cv_dono_volunteering, public_cv_gi_connect, public_cv_pharma_asia [EXTRACTED 1.00]

## Communities (11 total, 0 thin omitted)

### Community 0 - "npm Dependencies"
Cohesion: 0.07
Nodes (38): devDependencies, @babel/core@^7.29.7, babel-plugin-react-compiler@^1.0.0, eslint@^10.14.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.7, globals@^17.13.0 (+30 more)

### Community 1 - "App.jsx"
Cohesion: 0.13
Nodes (27): Arrow(), clock, Contact(), socials, durationFor(), Experience(), months, Hero() (+19 more)

### Community 2 - "CV Skills and Roles"
Cohesion: 0.20
Nodes (27): CI/CD, Dart, Experience, Express, Firebase, Flutter, Freelancer (June 2024–Present), Gemini (+19 more)

### Community 3 - "Muhammad Bilal"
Cohesion: 0.07
Nodes (32): Firebase, Flutter, GitHub mbilal-09, JavaScript, Karachi, Pakistan, LinkedIn m-bilaal, Muhammad Bilal, Next.js (+24 more)

### Community 4 - "Portfolio Projects"
Cohesion: 0.14
Nodes (18): Ask Me Anything, Dono Volunteering, Dream Meaning PRO, EctoTrack, GI Connect, Jadwa Investment, OpenAI, Pharma Asia (+10 more)

### Community 5 - "Employers and Roles"
Cohesion: 0.17
Nodes (12): DigiTrends, BNG Labs, DigiApp Solutions, DigiTrends, BNG Labs, DigiApp Solutions, DigiTrends, Experience (+4 more)

### Community 6 - "App.jsx"
Cohesion: 0.14
Nodes (18): dependencies, lenis@^1.3.27, react@^19.3.1, react-dom@^19.3.1, react-router-dom@^7.18.5, lenis, react, react-dom (+10 more)

### Community 7 - "White Background Portrait"
Cohesion: 0.20
Nodes (10): Portrait Photograph, Young Adult Appearance, Full Dark Beard and Mustache, Black Collared Button-Down Shirt, Slight Closed-Mouth Smile, Chest-Up Head and Shoulders Crop, Textured Upward Dark Hair, Professional Headshot (+2 more)

### Community 8 - "Vite React Tooling"
Cohesion: 0.22
Nodes (10): Babel, ESLint, Oxc, @vitejs/plugin-react, @vitejs/plugin-react-swc, React Compiler, React + Vite, SWC (+2 more)

### Community 10 - "Favicon Headshot"
Cohesion: 0.29
Nodes (7): Portfolio Favicon, Black, Headshot of a Bearded Man in a Black Shirt, Light Gray, Medium Brown, No Lettermark or Text, Personal Identity Mark

### Community 11 - "Vercel Deploy Config"
Cohesion: 0.29
Nodes (6): buildCommand, framework, installCommand, outputDirectory, redirects, $schema

## Ambiguous Edges - Review These
- `Young Adult Appearance` → `Man Facing the Camera`  [AMBIGUOUS]
  public/portrait.jpg · relation: appears_to_be

## Knowledge Gaps
- **44 isolated node(s):** `Black`, `Light Gray`, `Medium Brown`, `No Lettermark or Text`, `Personal Identity Mark` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 67 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `npm Dependencies`, `App.jsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Muhammad Bilal` (e.g. with `Muhammad Bilal` and `Portfolio Website`) actually correct?**
  _`Muhammad Bilal` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Black`, `Light Gray`, `Medium Brown` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `npm Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07439024390243902 - nodes in this community are weakly interconnected._
- **Why does `Muhammad Bilal` connect `CV Skills and Roles` to `Muhammad Bilal`, `Portfolio Projects`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13205128205128205 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Young Adult Appearance` and `Man Facing the Camera`?**
  _Edge tagged AMBIGUOUS (relation: appears_to_be) - confidence is low._