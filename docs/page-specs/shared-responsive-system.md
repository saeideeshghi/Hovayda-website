# Shared responsive system — current visual baseline

Latest user feedback overrides earlier literal per-frame font sizes for home and services. Fonts must scale gradually, with consistent section hierarchy and content edges across both pages.

Source of truth:
- src/styles/typography.css: shared fluid type roles and aliases. Article, home section, FAQ and service section headings use the same role. All heading leading is shared. No component-specific breakpoint may redefine these sizes.
- src/styles/tokens.css: --content-width, --content-max, --page-gutter, --section-space. All non-bleed content uses this rail. Media backgrounds remain full bleed. Carousel controls may sit outside the rail while the cards stay aligned to it.

Content maximum is 1120px for standard desktop and 1280px for wide desktop at 1920px. Side gutters are 16px phone, 24px tablet and 64px desktop. Section headings scale from 22px to a 40px cap; hero headings from 20px to 48px. Section/body/CTA aliases are shared between the two pages. Font families remain the supplied local Peyda, Dast Nevis and Kalameh.

Cards, panel heights and vertical spacing were reduced to fit the smaller type. Existing hover colors, 320ms motion, automatic article behavior, service highlight timer, keyboard interaction, menu, theme and approved footer social sizing remain in place. Social URLs are still unfilled.

Future pages should read the shared roles and rail rather than copy local widths or frame-specific font sizes. Measured values are recorded in docs/verification/responsive-typography.json. Earlier per-page reports are history; this shared system is the current layout/type baseline.
