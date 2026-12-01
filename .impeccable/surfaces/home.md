# Surface Brief: skmdev.in Portfolio Redesign

<!-- impeccable:surface-schema 1 -->

## Scope & Visitor Mode

Home page of a personal portfolio. Mode: **Experience** — the work itself leads from the first viewport; the interface recedes.

## Audience, Job, Action, Proof

Recruiters hiring a Java backend developer, evaluating for a job or contract. Primary action: connect on LinkedIn/GitHub or email. Proof: the existing section content (tech stack, 6 projects, experience timeline, focus, mindset) carried over unchanged from skmdev.in.

## Constraints

React 19 + Vite + Tailwind CSS v4 + TypeScript. Responsive breakpoints at 820px and 560px. No binding brand constraints beyond name (skmdev / Kalimuthu S), role (Java Backend Developer), and existing content. Dribbble reference shot 27359340 is WAF-blocked and unavailable; design direction derived from impeccable craft floor + Vercel React best practices.

## Chosen Direction (concept-seed assigned index 4, seed:e96d97b542cd3709)

**THESIS:** A dark-terminal portfolio where the work leads from the first viewport; no decorative chrome, no kickers, no section numbers, no gradient text, no glass blur. One authored motion moment (reveal on scroll). The interface is the artifact.

**OWN-WORLD:** Near-black ground (#07090d), off-white text (#e9edf7), blue (#4d7cff) / violet (#8a5cf6) / green (#55d49a) accents used as functional signals not decoration. Space Grotesk for display, Inter for body, DM Mono for code/data. Rounded-xl cards (12–16px radius), full borders only (no one-sided borders), soft shadows with offset + blur. Tracking floor -0.04em. Body measure 65–75ch. Browser surfaces (selection, caret, focus ring, scrollbar) themed from the palette.

**STORY:** Visitor understands who Kalimuthu is, what he builds (Java/Spring Boot backend), sees proof (projects, experience), and can connect on LinkedIn/GitHub/email — all within seconds of landing.

**FIRST VIEWPORT:** Terminal-styled hero with "$ whoami" prompt, name in Space Grotesk, lead sentence in DM Mono, primary CTA ("view projects"), secondary CTA (github), code card showing Developer.java class. Below: 4 stats. The primary action (connect) is reachable via nav and hero CTA.

**FORM:** Assigned direction (index 4) from concept-seed roll, seed:e96d97b542cd3709. Mode: experience. One authored reveal moment on scroll; no per-section fade-and-slide-up; no hover-on-every-card.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
