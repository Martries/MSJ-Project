# Visual system and accessibility

Shared values live under body.msj in app/globals.css. Blue #005bb5 identifies actions, ink #102a43 carries copy, orange #ffa500 marks active elements and mist #eef6fc separates sections. Keep orange accents on borders and pair light surfaces with dark text. The shared corner radius is 14px.


Use .wrap for a 90% content column capped at 1216px. --space scales from 32px through 5vw to 76px. Montserrat Variable provides compact headings. Roboto Variable carries body text. The homepage uses an italic serif line for emphasis.


## Extend a treatment

    .msj .report { padding-block:var(--space); color:var(--ink) }
    .msj .report img { max-width:100%; border-radius:var(--curve) }

Scope the rule to the feature. Inspect computed styles first. Some inherited selectors in styles/styles.css have higher specificity and important flags. Avoid adding another global p, img or button rule. Replace existing definitions when retiring a feature. Test both direct loads and internal navigation.


The portrait grid uses four tracks, two through 960px and one through 599px. Navigation expands at Bootstrap’s 992px boundary. Test both sides of these thresholds. The home figure uses cover. Speaker portraits use contain within a reserved 4:5 area so faces remain visible. Review unusual source padding.


## Interactions


Use links for destinations, native buttons for state and aria-pressed on group selectors. Preserve visible focus, the skip link and the main landmark. The directory announces results using role=status. Keep motion short, such as the 200ms hover lift, and respect prefers-reduced-motion. Test with Tab, Shift+Tab, Enter and Space. Verify modal dismissal and focus return.


## Search and sharing


app/layout.tsx sets metadataBase to the production origin, title template, verification and Open Graph defaults. Use alternates.canonical for every page. app/sitemap.ts enumerates static pages and generates profile paths from JSON. Any defined BRANCH other than main requests noindex and nofollow at build time. The default Netlify command copies public/robots-noindex.txt into out/robots.txt. context.main retains production robots. crawlers may not see a meta directive when crawling is blocked. Do not rely on these controls for privacy.


No new structured data is assumed. Test the resulting HTML head, including inherited social defaults, when adding a new public page.

## MSJ interaction rules

Preserve authentic photographs, blue and orange, image-led offering cards, soft elevation and purposeful transitions. Keep information and actions available without hovering. Give keyboard focus the same feedback as pointer hover. Disable movement for reduced motion. Use plain text for ordinary links and actions. Never append decorative arrows through text, icon classes, SVG or pseudo-elements. Keep meaningful carousel controls.
