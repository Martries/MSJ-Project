# How MSJ reaches a reader

MSJ connects African scientists with people exploring scientific careers. The content is curated in Git. A photograph, a biography and a conference report travel with the code that presents them.


## From a commit to a page

    JSON + TSX + CSS + public/  →  next build  →  out/
    Browser  →  Netlify CDN  →  HTML + styles + JS
    React hydration  →  local search, menus and galleries

Next.js 16.2.9 reads the App Router tree during the build. Route groups in parentheses select a layout without adding a URL segment. The root layout supplies language, metadata, local fonts and the skip link. A nested layout adds a main landmark and its own styles. Each page supplies the content inside it.


Static export in next.config.ts emits about.html for /about. Netlify resolves clean paths. The server does not run React for each visitor. A new JSON record requires a new build. With images.unoptimized enabled, there is no live image resizing endpoint.


React 19 composes markup. A client boundary still produces initial HTML, then hydration attaches event handlers. Keep large biography HTML on the build side. Send only index fields into interactive components. TypeScript checks prop shapes during compilation. Runtime assertions in scripts/validate.mjs supplement that check for local assets and route coverage.


## Dependencies and change impact


Bootstrap supplies responsive utilities, collapse styling and grid classes. React Bootstrap handles workshop modal focus and visibility. Swiper 14 handles testimonials and team slides. Removing it requires replacing controls, keyboard behaviour and slide CSS. Boxicons and Font Awesome still use CDN styles on main and bio routes. Check icon labels if those requests fail.


Fontsource variable Roboto and Montserrat replace Google stylesheet requests. Their wght.css imports in app/layout.tsx map weights to local WOFF2 subsets. Sharp is now a direct development dependency for WebP generation. Keep its native binary compatible with Node. No framework migration or runtime database was introduced.


Check package-lock.json alongside package.json on upgrades. Rebuild, lint, check interactive routes and compare the screenshot archive before accepting dependency changes. Read the installed Next.js guide under node_modules/next/dist/docs before changing routing.
