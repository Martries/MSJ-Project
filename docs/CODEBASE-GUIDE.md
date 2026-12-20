# Repository and route map
    app/layout.tsx             root metadata and document
    app/globals.css            tokens and shared treatments
    app/components/            shared UI and media helpers
    app/speakers.ts            server-side directory projection
    app/sitemap.ts             production route inventory
    app/(main)/                six primary page entry points
    app/(bio)/speakers-bio/    two static profile families
    app/(team)/team-deets/     profile slides by slug
    app/(bare)/                privacy and terms
    data/                      speaker, category and team JSON
    public/images/             original photographs
    public/media/              generated image variants
    styles/                    existing route styles
    scripts/                   migration and maintenance tools
    docs/                      guides and evidence
    next.config.ts             static export and URL policy
    netlify.toml               publish directory and contexts
    tsconfig.json              compiler and @/ path mapping
    eslint.config.mjs          source quality rules

## Main routes


Paths below are relative to app/(main). Each folder uses page.tsx for metadata and composition. Shared layout.tsx loads Bootstrap and styles/styles.css. Navigation comes from Navbar and each page includes Footer.


/ uses page.tsx to select the first entry of each category and pass a rendered section into HomeContent.tsx. Edit the introduction there, keep slides in TESTIMONIALS and test Swiper navigation after changing quotes.


/about uses about/page.tsx for the vision video, story and manually curated team cards. Keep profile links synchronized with data/team.json. /contact uses contact/page.tsx for the Formspree POST and social links. Keep field names stable.


/speakers uses speakers/page.tsx for editorial copy and the speaker application. SpeakersContent.tsx owns search state. /workshops uses workshops/WorkshopsContent.tsx for photographs, buttons and matched Modal blocks. /opportunities uses opportunities/OpportunitiesContent.tsx for CATEGORIES, query and active category. Test category switching after adding a resource.


## Other layouts


/speakers-bio/[slug] and /speakers-bio/2025-speakers/[slug] use corresponding page.tsx files under app/(bio), SpeakerDetail and styles/speaker-bio.css. /team-deets/[slug] uses app/(team)/team-deets/[slug]/page.tsx and TeamContent.tsx with styles/team-deets.css. Use manual slide controls to inspect long text.


/terms and /privacy live under app/(bare) with styles/terms.css. Preserve approved wording. Check the home link and reading width. Put new public sections in a main group folder and add metadata, sitemap entry, validation route and navigation as appropriate.
