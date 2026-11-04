# Kavindu Chamith — Portfolio

A responsive portfolio for Kavindu Chamith Mallikaarachchi, a Software Engineering undergraduate working on full-stack and mobile development alongside data engineering. Built with Next.js, React, TypeScript, Tailwind CSS and Motion, with distinct charcoal panels and an interactive particle portrait.

The reference-inspired palette uses near-black (`#08080a`), white (`#f4f4f5`), red highlights (`#e5484d`) and crimson actions (`#be2533`). Lighter charcoal cards, visible borders and alternating section backgrounds establish clear separation. Text uses solid colors throughout. Brand logos retain their original colors, with light backing for dark artwork instead of inversion or color filters. Theme tokens are in `app/globals.css`.

The hero's fine square pattern in `components/HeroSquarePattern.tsx` adapts the `PixelGrid` wave-and-fade approach from [InfoBash's hero](https://github.com/Kavindu-Chamith/InfoBash/blob/main/src/components/Hero.tsx). Three distinct fields—flowing ribbons, expanding arcs and drifting clusters—crossfade over 2.5 seconds. A shuffled sequence visits every field before repeating; each scene varies its scale, direction and origin. Brighter red squares remain strongly masked behind the full portrait and subdued behind text. A travelling fade makes both sides appear and disappear. The canvas caps its pixel ratio and frame rate, pauses off-screen and in background tabs, and displays a static pattern when reduced motion is requested.

## Local development

```sh
npm install
npm run dev
```

Visit http://localhost:3000. Build with `npm run build`; deploy the generated `out/` directory to a static host.

## Personalization

- `lib/profile.ts`: name, email, WhatsApp, social links, CV and portrait paths.
- `components/Hero.tsx`: introduction and professional interests.
- `components/Skills.tsx`: software and data engineering skills from both CVs.
- `components/EducationExperience.tsx`: education, training, experience and leadership.
- `components/Projects.tsx`: Infobash V5.0, BloodLink, TicketHub and PulseTrack. Original projects are archived in the source and hidden from visitors.
- `components/Certificates.tsx`: preserved original certificate component, currently not rendered.
- `public/assets/KavinduChamith_DataEngineering_CV.pdf`: supplied downloadable CV.
- `public/assets/Kavindu_Chamith_Software_Engineering_CV.docx`: supplied software engineering CV, downloadable as a Word document alongside the data engineering PDF.
- `public/assets/kavindu-chamith.webp`: optimized supplied studio portrait.
- `public/assets/kavindu-chamith-cutout.png`: transparent cutout created with the built-in imagegen tool.
- `public/assets/kavindu-chamith-particles.webp`: optimized cutout with alpha, sampled by the sphere-to-portrait particle animation in `components/three/OrbitScene.tsx`. The portrait is raised in the frame and keeps a fixed orientation. Moving the cursor repels nearby particles; the portrait itself does not turn or sway.

The contact form opens a WhatsApp conversation with the entered message. It does not store submissions or send messages automatically.

## Content sources and retained material

Personal details, education, work experience, leadership, skills and PulseTrack come from the supplied data engineering CV. PulseTrack is explicitly in development; no live demo or repository URL was supplied.

Software engineering skills, BloodLink, TicketHub and additional study details come from the supplied `Kavindu_Chamith_Software_Engineering_CV.docx`. BloodLink is in progress; TicketHub is described as a group project, with Kavindu's contributions specified rather than crediting him for the whole product. No public source or demo links were supplied for these projects.

Infobash V5.0 combines the new CV with [Kavindu's LinkedIn project post](https://www.linkedin.com/posts/kavindu-chamit03_softwareengineering-webdevelopment-nextjs-activity-7501189747772645376-SeZr). Its live link, https://infobash2026.vercel.app, is supplied in the software engineering CV. Illustrations show workflows, not screenshots of delivered applications.

The owner requested that the friend's projects and certificates be hidden for now. Original project entries remain archived in the source, and the certificate component is not rendered by the page. Their images and verification links do not establish Kavindu's work or credentials. Add personal entries when available. Legacy assets and `app/page.tsx.backup` remain in place.

No public deployment URL is configured in this repository.

## Transparent portrait asset

Created with the built-in imagegen tool, then encoded as WebP with alpha retained. The PNG master is `public/assets/kavindu-chamith-cutout.png`; the animation uses `public/assets/kavindu-chamith-particles.webp`.

Final imagegen prompt:

> Use case: background-extraction. Asset type: transparent portrait source for a website particle animation. Input image: edit target, the supplied studio portrait of Kavindu. Remove ONLY the teal studio background and return a clean, genuinely transparent RGBA cutout of this exact person. Preserve his identity, facial features, expression, glasses, hairstyle and fine hair edges, ears, skin texture, navy suit, blue shirt, tie, existing lighting, pose, proportions and original framing. Keep the subject unchanged. No new objects, no text, no halo, no shadow, no replacement background, no checkerboard baked into the pixels. Transparent pixels around his silhouette, including above his head and beside his shoulders.
