# Why Hovayda and carousel update
User requested: brand-color hover on More heading link; automatic infinite sliding; implement next Why section.

## Carousel
Actual RTL transform movement, 4500ms interval, 600ms transition. Desktop shows four columns and advances one; mobile shows two stacked cards per column and advances a pair. Three groups permit seamless previous/next boundaries; only the instances in the visible window are interactive/accessible. Focus maps to the equivalent instance when resetting a loop boundary. No duplicate control labels exposed for the same visible service.
Pause on mouse hover, focus, out-of-view and document hidden. Explicit play/pause button. Reduced-motion disables autoplay and animation while retaining manual navigation. Timer, media listeners and observer cleaned up. No new dependency and no invented services.

## Why
Figma desktop4056:9411440x690; mobile4056:1659440x440. Read-only inspection.
Peyda headings56/24, Dast Nevis tagline42/20, Kalameh body42/22.5, Peyda ExtraBold CTA32/18. Exact source mascot, arrow and button backdrop stored locally. Semantic text and actual contact link; target contact page remains future milestone. Typography in typography.css; responsive geometry in tokens.css. Dark surfaces inherit existing theme tokens. Intermediate widths inferred.

## Supersedes
Previous expertise specification's no-autoplay decision and restriction to only two mobile service records are superseded by this explicit user request. Initial mobile composition remains content/brand, with the other services reachable by auto sliding.

Superseded: the user clarified autoplay means cycling active styling on stationary cards, not moving/reordering cards. Explicit pause control removed. See P01-active-style-articles.md.
