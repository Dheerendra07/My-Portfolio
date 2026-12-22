# Portfolio rebuild — persistent project context

Last updated: 2026-12-21
Canonical repo for portfolio rebuild: https://github.com/Dheerendra07/My-Portfolio
Owner: Dheerendra Singh (`Dheerendra07`)
Default branch: `main`

## Start here in a future session

Read this file before making any portfolio change. The portfolio is a living professional record, not only a landing page. Keep this document current whenever verified project/deployment/credential/timeline facts change.

## Repository decision

- `My-Portfolio` is the selected working repository. It is the newer structured static portfolio (HTML, CSS, JS and existing resume asset).
- `Portfolio` is the older one-file portfolio. Preserve it as a legacy/archive repo; do not edit it during this rebuild.
- Keep the existing `assets/Dheerendra_s_resume.pdf` untouched unless a new resume is explicitly supplied.
- A previous `CNAME` value (`dheerendrasingh.com`) was deleted in September 2026. Do not restore or use it: the domain was not confirmed as the developer portfolio domain.
- GitHub repository metadata confirms GitHub Pages is enabled and the configured homepage is https://dheerendra07.github.io/My-Portfolio/ . The rebuilt page title/content shell and all three front-end assets were fetched successfully from this public URL after the rebuild commit.
- No portfolio service was found in the connected primary Render workspace; GitHub Pages is the portfolio host. The older `Portfolio` repository also reports Pages enabled but has no homepage value, so it remains archived and unchanged.

## Latest visual refinement (working branch: editorial-footer-refinement)

- The prior version felt like a generic landing page because it used text-only project rows and an oversized anonymous hero headline. The current refinement makes the owner identity the hero and makes the selected work section a visual project-led case-study gallery.
- Project preview panels are CSS-built illustrative interface studies, explicitly labelled as such; they are not claimed to be screenshots of deployed products.
- Selected work: one dominant Project Autopsy feature plus three distinct visual project previews for LABTRACE, Family Archive and AKTU Syllabus Portal. Remaining projects stay in the searchable archive.
- Learning chronology is grouped into four eras (June; July–August; September–October; November–December), with source/evidence collapsed by default; Jan–May stays one short archive note. Month-level records and links remain present in the data.

## Design and experience decisions

- Direction: monochrome minimalist editorial interface matching the supplied Hika Deme reference: white canvas, black and grey typography only, generous empty space, simple centered navigation, bold oversized left-aligned hero, black pill CTA, outlined secondary CTA, no coloured accents, gradients, neon or decorative cards. Distinct section layouts use only white, near-white, grey and black.
- Closing experience: TEDxIIMT-inspired editorial CTA and full-width dark footer in monochrome only. Footer uses one brand column, three numbered navigation/work/connect columns, a restrained multi-line divider, and a compact legal/back-to-top strip. No TED red or unrelated event artwork is reused.
- Motion: short, purposeful hover/reveal transitions only. No hidden cursor, matrix background, forced scrolling, exaggerated parallax or decorative effects that distract.
- Accessibility: keyboard focus, semantic headings, skip link, mobile navigation, reduced-motion support.
- Project presentation: curated selected work first; all other tracked projects in a searchable/filterable editorial index (not a wall of identical cards).
- Contact: direct mailto and social links. No fake submission form or claim of backend message delivery.
- Skills: do not claim React/Next.js as personal skills based only on their use in individual projects. Avoid overstating AWS, infrastructure or system-design expertise.

## Project inventory and known public endpoints

| Project | Status / exact note | Demo | Source |
|---|---|---|---|
| Project Autopsy | Deployed; owner-reported URL. Its private repo was not visible in primary Render services during this audit. | https://project-autopsy.onrender.com | private: https://github.com/Dheerendra07/Project-Autopsy |
| LABTRACE | Research preview; Render deployment is recorded live, but Moss credential validation/smoke evidence remains pending. Not production-ready. | https://labtrace-preview.onrender.com | https://github.com/Dheerendra07/LABTRACE |
| Family Archive | Render deployment is live, but previous user report mentioned an Internal Server Error. Recheck actual runtime before calling healthy. | https://family-archive-foundation.onrender.com | private: https://github.com/Dheerendra07/family-archive-foundation |
| AKTU Syllabus Portal | Render deployment recorded live. | https://aktu-syllabus-portal.onrender.com | https://github.com/Dheerendra07/AKTU-Syllabus-Portal |
| Smart Study Path | Active development; canonical successor to Smart Quiz AI. | none confirmed | private: https://github.com/Dheerendra07/Smart-study-path |
| Smart Quiz AI | Legacy app, Render deployment recorded live. Smart Study Path is the source of truth for successor product work. | https://smart-quiz-ai-t4r7.onrender.com | private: https://github.com/Dheerendra07/Smart-Quiz---AI |
| TEDxIIMT Prototype | Render deployment recorded live. | https://tedxiimt-prototype-zeis.onrender.com | https://github.com/Dheerendra07/TedXiimt.prototype |
| Drip or Drop | Web export/preview of a mobile-first app; Render deployment recorded live. | https://drip-or-drop.onrender.com | https://github.com/Dheerendra07/drip-or-drop |
| Pizza House | Launch preparation only; Razorpay remains Test Mode. Not certified for real customer payments/operation. | https://pizza-house-web-n75h.onrender.com | https://github.com/Dheerendra07/OIBSIP-WebDev-L3-Pizza-Delivery-Full-Stack-Application |
| CampusSlot | Repository prototype; no deployed service confirmed in connected Render workspace. | none confirmed | https://github.com/Dheerendra07/CampusSlot |

Deployment facts were read from the user's connected Render workspace on 2026-12-21. A Render deploy state of `live` proves deployment state, not full application health or production readiness.

## Certificates and recognition currently known

- 23 Microsoft Learn badges (individual badge titles and award URLs still need reconciliation).
- Gemini Certified Student — 18 Aug 2026; recorded as valid through 2029.
- HP LIFE AI — 19 Aug 2026.
- HP LIFE Agile Project Management — 19 Aug 2026.
- HP LIFE Ambassador — 19 Aug 2026.
- Google Cloud BigQuery ML Skill Badge — date not recorded.
- Deloitte Technology Job Simulation — date not recorded.
- Forage Product Management Job Simulation — date not recorded.
- Public credential profile used by the previous portfolio: https://www.credly.com/users/dheerendra-singh.e4830387
- Individual award URLs are not available in the repository; don't invent them.

## Learning / activity archive evidence (2026)

- Jan–May: no reliable dated source reconstructed in the present audit. In the public UI, group these five months into one compact archive-gap entry rather than repeating five long placeholders.
- June: `Portfolio` commit on 25 Jun 2026. First public one-file portfolio.
- July: 9 commits in `javascript-array-methods`; 17 commits in `Smart-Quiz---AI`. Array methods, Smart Quiz AI features and AI PDF Teacher flow.
- August: developer-learning-notes (JSON/XML and related structured-data notes), RAG-Learning-from-scratch, DBMS-Practice-Concept, and 47 Smart-Quiz---AI commits. Gemini Certified Student (18 Aug) and three HP LIFE records (19 Aug).
- September: My-Portfolio created on 9 Sep; Java practice includes sorting/search practice. CNAME added then deleted; don't reintroduce without verification.
- October: Smart-study-path and CampusSlot activity. Smart-study-path README defines it as the canonical new student-platform repository.
- November: TEDxIIMT frontend/reel/mobile refinement in Git history. IIT Bombay Techfest ZeroCode zonal qualification through IIT Patna (18 Oct 2026) and NO MANUAL CODE event leadership (2 Nov 2026) are user-provided event records; retain provenance.
- December: Project Autopsy, Family Archive, LABTRACE and AKTU Syllabus Portal active development. GitHub commit dates document changes, not the first day a topic was learned.

## Evidence rules

1. Never infer a learning start date from a commit date. Say "repository activity recorded in this month".
2. Original course/video/source URLs are currently missing for several topics. Display "original learning source not recorded" until supplied.
3. Do not call a project production-ready just because Render says its last deploy is live.
4. Keep "live", "preview", "legacy", "in development", "prototype" and "runtime needs recheck" distinct.
5. Preserve privacy labels for private source repositories; do not expose private source code as publicly accessible.
6. Keep the full archive complete as new work arrives; use curated selections only for the home section.

## Latest implementation checkpoint (2026-12-21)

- Rebuild commit: `3aa64183f194f23e87c4886dd0e0d601ecf1c116` on `main`.
- Public GitHub Pages URL confirmed: https://dheerendra07.github.io/My-Portfolio/ . Page metadata/title and the `index.js`, `portfolio-data.js`, and `style.css` assets were fetched from the hosted URL after the commit.
- JavaScript syntax checks passed for `index.js` and `portfolio-data.js`. Live browser QA on 21 Dec 2026 verified featured work, all 10 project entries, all 12 timeline months, credential and skill sections, project details, search and category filtering; no visible runtime errors were observed. A full visual/keyboard review across phone, tablet and desktop widths remains recommended.

## Immediate follow-up checklist

- [x] Confirm portfolio host and deployed URL (GitHub Pages; old CNAME remains unsafe to reuse).
- [ ] Verify individual certificate/credential URLs and Microsoft badge titles.
- [ ] Add original learning sources (courses, documentation, videos) month by month where the user can confirm them.
- [ ] Recheck Family Archive runtime and LABTRACE Moss validation before changing their status labels.
- [ ] Add new projects and dated activity to `portfolio-data.js` and this file together.
- [ ] Review mobile / tablet / desktop after the correct portfolio URL is confirmed.
- [ ] Review the light-mode redesign preview branch before merging to main and publishing.

## Files

- `index.html`: page structure and metadata.
- `style.css`: design tokens, responsive layout, motion and accessibility.
- `portfolio-data.js`: curated project, timeline, credential and skill records.
- `index.js`: rendering, filtering, disclosure interactions, menu and reveal behaviour.
- `assets/Dheerendra_s_resume.pdf`: existing résumé file.


## Notion evidence added (read-only workspace audit, 2026-12-21)

- `Today - Learning` page records a dated 29 Jun 2026 activity: JavaScript localStorage, CSS `@keyframes`, `:root`, opacity/transform, and SweetAlert2. The linked JavaScript notes include a toast-notification implementation with a native `alert()` fallback and the official SweetAlert2 documentation URL. CSS and localStorage original lesson sources are not recorded.
- `Tech Company Engineering Academy — Zero to 10 Million Users` was last edited 9 Dec 2026. It documents a 24-module Hinglish enterprise-engineering curriculum from servers/networking through backend/data/security/DevOps/observability/DR/distributed systems/FinOps and capstone. Its checkbox tracker records that all 24 deep-dive chapters were expanded; this is documentation progress, not proof of topic mastery.
- `AWS Engineer Field Guide — 26 Connected Infrastructure Topics` was last edited 6 Dec 2026. It connects AWS/hybrid infrastructure topics and includes official docs for Route 53, S3, WAF, VPC, EKS, ALB, Direct Connect, RDS, CloudWatch, CloudTrail and IAM, plus Grafana, Jaeger, Kiali and Splunk references. Its five learning stages remain unchecked.
- The Academy capstone explicitly marks actual app/infrastructure deployment, load/security/failover/restore tests and a measured 10M-scale capacity claim as not performed. Portfolio wording must preserve that distinction.
- Relevant Notion pages:
  - Today - Learning: https://app.notion.com/p/38e4ae7bf75d80999e75d83a3ce41b90
  - CSS notes: https://app.notion.com/p/38e4ae7bf75d8006963edfa73366938b
  - JavaScript/SweetAlert2 notes: https://app.notion.com/p/38e4ae7bf75d8016a649f14726075174
  - Engineering Academy: https://app.notion.com/p/42e4ae7bf75d81509963eb0c6306f790
  - AWS Field Guide: https://app.notion.com/p/42e4ae7bf75d8139baf0d42ff43974b6
  - AWS Learning Folder: https://app.notion.com/p/42e4ae7bf75d81d68aecf3ecfddb614c
  - Enterprise Capstone: https://app.notion.com/p/42e4ae7bf75d81488336e5f8bc94ba0c
- No Notion content was changed during this audit. Unrelated personal/admin notes were excluded.

## Latest colour and layout repair (2026-12-21)

- Added a restrained indigo brand accent with muted project-specific tints (Project Autopsy indigo, LABTRACE teal, Family Archive violet, AKTU Portal blue); the white/black editorial base and TEDx-inspired dark closing footer remain.
- Featured project cards now use explicit project ID classes, equal-height flex content, wrap-safe actions, responsive aspect ratios and min-width:0 to prevent card overlap/clipping.
- The archive is a responsive two-column card grid on desktop and one column on mobile. Titles, status text, details, badges and links can wrap; expanded detail content spans the full card width.
- Search and category filters now search all 10 tracked projects, including the four spotlighted projects, so featured projects are no longer hidden when searching/filtering. Default archive still shows the six non-featured entries, labelled separately from the four featured above.
- Added the Research filter for LABTRACE.
- Study collections and credential feature blocks now have defined card containers and consistent spacing.
- CSS reduced-motion block is explicitly closed; the stylesheet has responsive tablet/mobile overrides.

- Final card repair pass: add a Research archive filter; search and category filters query all ten projects, including featured projects, while the default archive only shows the six non-featured entries. Default count explicitly reads “more projects” and “featured above” to avoid a misleading total.
- Archive project cards use a responsive two-column desktop grid / single-column small-screen grid. All title/status/action/detail columns are min-width-safe and wrap; status stays visible on tablet.
- Featured cards use a shared height/flex pattern and project-specific muted indigo, teal, violet and blue tints. Complex LABTRACE / Autopsy / AKTU mock UI columns are reduced safely inside smaller cards.
- HTML footer duplication removed: exactly one back-to-top button and one closing body/html pair.
- Preview QA limitation: current connected browser-run tool did not start because its metered wallet balance was below zero. Syntax/data and structural checks passed; desktop/mobile visual recheck still needed before release.

## Final responsive release pass (2026-12-21)

- Responsive card system: featured case studies use a 12-column grid at wide desktop (lead case study + three project tiles), two columns at tablet, and one column on small mobile. Archive cards use two columns on desktop and one on mobile.
- All content/action areas use `min-width: 0`, flexible wrapping, overflow-safe text, non-fixed card heights where content varies, and explicit inner UI breakpoints. Project status labels remain visible at tablet sizes.
- Filter/search now updates both the featured gallery and the archive from the full 10-project data set. Featured projects stay in the gallery when they match; they do not duplicate in the archive. Category filter includes Research for LABTRACE.
- Default state shows four featured case studies and six additional projects; the count labels those separately. Empty archive state explains when matching results are entirely in the featured section.
- HTML integrity: one footer, one Back to Top button, one `</body>`, one `</html>`, seven balanced section elements, and no duplicate IDs.
- Browser automation remained unavailable due to the connected browser service's negative wallet balance. JavaScript and data syntax, stylesheet delimiter balance, structural HTML counts, responsive breakpoint rules, and project/filter data consistency passed static checks. Do not claim browser-level/mobile visual QA passed.

## Screenshot-matched portfolio redesign (working branch: ios-editorial-portfolio)

- Visual reference: the four user-provided screenshots (hero, selected work, full project index and credentials).
- Design system: iOS-inspired floating translucent navigation, soft grey canvas with a faint square grid, high-radius white glass cards, restrained soft shadows, rounded chips and comfortable editorial spacing. Accent colour remains muted indigo; project and status colours are restrained.
- Hero uses a two-panel profile layout with name/role/resume CTA and the existing 10-project / 4-selected / 23-badge / 2-study-track facts.
- Selected work uses four asymmetric case-study cards based on existing descriptions, roles and stacks; the prior CSS-drawn fake application previews are no longer rendered.
- The full index uses horizontal project rows, searchable text, category filters and a status dropdown. Featured projects remain in the featured grid and are not duplicated in the archive; active filters also update featured work.
- Credentials use categories (certifications, badges, simulations) based on the recorded credential types and a Microsoft Learn 23-badge summary panel. Links point to the public profile record and are labelled as profile links rather than falsely implying per-award verification.
- Responsive breakpoints: floating desktop nav; collapsible tablet/mobile nav; hero stacks to one column; project archive rows become stacked; featured project cards move to one column; credentials grid becomes one column on narrow screens.
- Existing project, learning-track, timeline and credential data preserved; no invented award names or verification URLs added.

## Desktop reference implementation (2026-12-21)

- User confirmed the supplied screenshots are the exact desktop design target; current scope is desktop only.
- Top navigation: floating translucent rounded glass bar with left personal identity/status, centered Overview/Work/Journey/Study/Credentials/Contact pill navigation, résumé and social controls at right.
- Hero: approximately 60/40 split glass panels; left name, role, short bio and CTAs; right education (B.Tech CSE · IIMT Engineering College, Meerut · 2023–2027), identity chip and four portfolio statistics.
- Selected work: independent filters All / Developer Tools / Research / Academic / Private Apps; four cards keep asymmetric desktop spans (7/5 then 5/7). Cards use verified descriptions, statuses, contribution and stack data instead of invented UI screenshots.
- Full index: All (10), Products, Web & UI, Prototypes and Research segmented controls; search and status select; six non-featured records are horizontal single-row cards. A small right-side chip states 10 total projects indexed.
- Credentials: left Microsoft Learn summary and learning-area grid; right seven credential cards (first four in 2 columns, last three in 3 columns), with All Credentials / Certifications / Badges / Simulations filters. Credential links open the public profile and are labelled Profile because per-award URLs are not recorded.
- Desktop breakpoint target begins at 1121px; user asked to defer mobile-specific visual work. Existing smaller-screen fallback remains but was not the target of this pass.
- Desktop QA is static: JS/data execution simulation, all filter handlers, data counts, HTML section/ID/anchor integrity and CSS delimiter balance passed. Actual browser screenshot QA is still unverified.

## iOS visual fidelity repair pass (branch: desktop-ios-visual-system)

- User feedback: previous deployed version had the broad layout, but did not feel sufficiently like the supplied iOS portfolio references.
- Root cause found: the stylesheet had grown to 108 KB through several appended override layers. A single consolidated desktop visual system replaced those layers; current CSS is approximately 67 KB.
- Desktop surfaces now use a soft graph-paper canvas, translucent floating navigation, blur/saturation, high-radius white panels, restrained shadows, pill segmented controls, and subtle brand/status tints.
- Hero is sized to the reference's two-panel 60/40 composition, approximately 570px high at 1536×864.
- Selected work now uses the reference's visibly asymmetric 2:1 / 1:2 composition (8/4 then 4/8 grid spans), rather than the earlier 7/5 interpretation.
- Archive toolbar reordered to search on the left, category segmented control in the centre, and status dropdown on the right. Project rows remain horizontal.
- Credentials maintain the left Microsoft panel and right-side 2 / 2 / 3 certificate grid. Microsoft topic tiles and proof-card surfaces share the same glass/card language.
- Header social links use simple inline SVG glyphs rather than text placeholders.
- Functional JS simulation continues to render 4 featured projects, 6 archive rows, 7 credential cards, 2 study tracks, 4 grouped timeline blocks and 3 skill groups. Selected-work, index category/status, and credential filters were simulated.
- Browser screenshot comparison remains unverified because the connected TinyFish browser wallet has a negative balance. The user must not be told the page is pixel-perfect until desktop screenshots have actually been compared.

## Final approved visual + responsive implementation (branch: ios-portfolio-desktop-mobile)

- Rebuilt the top fold to match the generated visual: floating glass navigation; quiet graph-paper background; left-aligned Dheerendra Singh intro and right-side profile panel with education, software-developer title and 4 statistics.
- Removed the extra approach strip so the page flows directly from the hero into featured projects like the approved visual.
- Featured projects display in this fixed order: Project Autopsy, Family Archive, LABTRACE, AKTU Syllabus Portal. Four equal desktop cards use large SVG project glyphs, status chips, short truthful descriptions and one circular launch action. Full descriptions, contribution, stack, notes and actual links remain in the searchable archive details.
- Featured categories: All / Development / Research / AI / Web. Project Autopsy belongs to Development and AI; LABTRACE to Research and AI; Family Archive and AKTU Portal to Web.
- Full project index remains searchable and sorted separately with category and status controls. Helper copy clarifies search covers all ten, while index category/status filters refine the six non-featured records.
- Credentials preserve the Microsoft Learn 23-badge summary on the left and the seven recorded credentials to the right. Desktop layout uses three cards on the first row and four cards on the second. Credential category tabs work. Profile-only credential URLs are labelled “Profile”, not as individual award verification links.
- Footer, learning timeline, structured study tracks, About and Contact remain present. Dark editorial footer retained.
- Responsive implementation: floating header with dropdown nav at <=760px; hero stacks on mobile with a 2x2 stats panel; featured cards use 2 columns on smaller tablets then 1 column on narrow phones; project index rows stack; credentials move under Microsoft summary and change to 2 columns / single column; study/timeline and footer grids stack at mobile breakpoints.
- Functional simulation results: 4 featured cards in specified order, 6 remaining project rows, 7 credential cards, 2 learning tracks, 4 timeline groups and 3 skill groups. AI and other selected-work filters simulated; credential filter counts checked; mobile menu open state checked.
- HTML nesting and anchors checked; CSS braces/parentheses/brackets balance. Static responsive breakpoints checked at <=1100, <=760 and <=430px. Browser-level pixel comparison was not performed; no claim of exact pixel equivalence.
