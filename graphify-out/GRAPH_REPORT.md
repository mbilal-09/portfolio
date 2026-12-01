# Graph Report - portfolio  (2026-12-01)

## Corpus Check
- 24 files · ~8,620 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .xml 1, .css 1)

## Summary
- 223 nodes · 432 edges · 12 communities
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 26 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0729c04e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- npm Dependencies
- App.jsx
- CV Skills and Roles
- Muhammad Bilal
- Portfolio Projects
- Employers and Roles
- react
- White Background Portrait
- Vite React Tooling
- Nav.jsx
- Education
- Vercel Deploy Config

## God Nodes (most connected - your core abstractions)
1. `Stack` - 23 edges
2. `Muhammad Bilal` - 16 edges
3. `Muhammad Bilal` - 16 edges
4. `Reveal()` - 14 edges
5. `SectionHeading()` - 12 edges
6. `Freelancer (June 2024–Present)` - 12 edges
7. `Mid-Level Full Stack Developer (May 2024–Present)` - 12 edges
8. `App()` - 11 edges
9. `Roll()` - 11 edges
10. `react` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Muhammad Bilal` --references--> `Portfolio Website`  [INFERRED]
  public/resume.pdf → index.html
- `Muhammad Bilal` --conceptually_related_to--> `Muhammad Bilal`  [INFERRED]
  index.html → public/cv.html
- `Muhammad Bilal` --references--> `Portfolio Website`  [INFERRED]
  public/cv.html → index.html
- `Experience` --shares_data_with--> `Experience`  [INFERRED]
  public/cv.html → public/resume.pdf
- `Stack` --shares_data_with--> `Skills`  [INFERRED]
  public/cv.html → public/resume.pdf

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Schema.org site identity** — index_website, index_profile_page, index_muhammad_bilal [EXTRACTED 1.00]
- **Professional experience timeline** — public_cv_mid_level_full_stack_developer, public_cv_freelancer, public_cv_junior_full_stack_developer, public_cv_mern_stack_intern [EXTRACTED 1.00]
- **Portfolio project set** — public_cv_jadwa_investment, public_cv_ectotrack, public_cv_ask_me_anything, public_cv_dream_meaning_pro, public_cv_dono_volunteering, public_cv_gi_connect, public_cv_pharma_asia [EXTRACTED 1.00]

## Communities (12 total, 0 thin omitted)

### Community 0 - "npm Dependencies"
Cohesion: 0.07
Nodes (38): devDependencies, @babel/core@^7.29.7, babel-plugin-react-compiler@^1.0.0, eslint@^10.14.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.7, globals@^17.13.0 (+30 more)

### Community 1 - "App.jsx"
Cohesion: 0.14
Nodes (30): react, App(), Arrow(), clock, Contact(), socials, durationFor(), Experience() (+22 more)

### Community 2 - "CV Skills and Roles"
Cohesion: 0.15
Nodes (32): Karachi, Pakistan, CI/CD, Dart, Experience, Express, Firebase, Flutter, Freelancer (June 2024–Present) (+24 more)

### Community 3 - "Muhammad Bilal"
Cohesion: 0.14
Nodes (16): Firebase, Flutter, GitHub mbilal-09, JavaScript, LinkedIn m-bilaal, Muhammad Bilal, Next.js, Node.js (+8 more)

### Community 4 - "Portfolio Projects"
Cohesion: 0.14
Nodes (18): Ask Me Anything, Dono Volunteering, Dream Meaning PRO, EctoTrack, GI Connect, Jadwa Investment, OpenAI, Pharma Asia (+10 more)

### Community 5 - "Employers and Roles"
Cohesion: 0.17
Nodes (12): DigiTrends, BNG Labs, DigiApp Solutions, DigiTrends, BNG Labs, DigiApp Solutions, DigiTrends, Experience (+4 more)

### Community 6 - "react"
Cohesion: 0.15
Nodes (9): dependencies, lenis@^1.3.27, react@^19.3.1, react-dom@^19.3.1, react-router-dom@^7.18.5, lenis, react-dom, react-router-dom (+1 more)

### Community 7 - "White Background Portrait"
Cohesion: 0.20
Nodes (10): Portrait Photograph, Young Adult Appearance, Full Dark Beard and Mustache, Black Collared Button-Down Shirt, Slight Closed-Mouth Smile, Chest-Up Head and Shoulders Crop, Textured Upward Dark Hair, Professional Headshot (+2 more)

### Community 8 - "Vite React Tooling"
Cohesion: 0.22
Nodes (10): Babel, ESLint, Oxc, @vitejs/plugin-react, @vitejs/plugin-react-swc, React Compiler, React + Vite, SWC (+2 more)

### Community 9 - "Nav.jsx"
Cohesion: 0.48
Nodes (6): activeSection(), hold(), links, Nav(), sectionInView(), subscribe()

### Community 10 - "Education"
Cohesion: 0.22
Nodes (11): Saylani Mass IT Training, Bachelor of Science in Computer Science (2024–2028), Education, Saylani Mass IT Training, Sir Syed University of Engineering and Technology, Web and Mobile Development (2022–2023), Bachelor of Science in Computer Science (2024–2028), Education (+3 more)

### Community 11 - "Vercel Deploy Config"
Cohesion: 0.29
Nodes (6): buildCommand, framework, installCommand, outputDirectory, redirects, $schema

## Ambiguous Edges - Review These
- `Young Adult Appearance` → `Man Facing the Camera`  [AMBIGUOUS]
  public/portrait.jpg · relation: appears_to_be

## Knowledge Gaps
- **39 isolated node(s):** `CI/CD`, `Dart`, `Express`, `Gemini`, `Product delivery` (+34 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 64 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `npm Dependencies`, `Nav.jsx`, `react`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Muhammad Bilal` (e.g. with `Muhammad Bilal` and `Portfolio Website`) actually correct?**
  _`Muhammad Bilal` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `CI/CD`, `Dart`, `Express` to the rest of the system?**
  _39 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `npm Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07439024390243902 - nodes in this community are weakly interconnected._
- **Why does `Muhammad Bilal` connect `CV Skills and Roles` to `Education`, `Muhammad Bilal`, `Portfolio Projects`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Young Adult Appearance` and `Man Facing the Camera`?**
  _Edge tagged AMBIGUOUS (relation: appears_to_be) - confidence is low._