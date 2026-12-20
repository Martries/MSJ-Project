# Investigating failures

## Build or validation


Read the first error in the build log and identify its stage. A missing module suggests a lockfile or import issue. Compare Node versions, then run npm ci in a clean checkout. A generateStaticParams failure suggests malformed JSON, a duplicate slug or incorrect group. A missing out file means the build failed, or validation ran against stale output. Rebuild before rechecking.


## Images and profiles


In the Network panel inspect currentSrc, request status and content type. A JPEG called Photo.JPG maps to Photo.JPG.webp with exactly that case. Compare git ls-files public with the URL, including spaces. Windows can hide case errors that fail on Linux. Regenerate with npm run images, stage derivatives and refresh without cache.


For a missing profile compare the object key, slug, group and directory.category. Confirm that the relevant page’s generateStaticParams includes it, then inspect out/speakers-bio and out/sitemap.xml. Directory ordering is numeric inside each category. If a search appears empty, clear q and group, inspect the directory override, and check console errors around hydration.


## Layout and keyboard


Inspect the affected node’s computed styles and identify which stylesheet wins. Test a hard refresh, then a client-side transition. At narrow widths compare document.body.scrollWidth with innerWidth. Inspect long words, fixed sizes, grid minimums and swiper wrappers. Avoid concealing overflow that would hide controls. Test focus after closing a modal or menu.


## Integrations


For a failed external link compare the original URL with the actual href and follow redirects manually. Record questionable destinations in DISCREPANCIES.md and request editorial confirmation. For Formspree inspect method, action and field names in contact/page.tsx. Inspect provider errors and quota with the owner. Submit only authorized test data.


Google Forms links for community registration and speaker applications are separate. Verify the displayed form title before publishing. Social links live in Footer, About and Contact. Medium is an external navigation entry. If a recording fails, confirm the embed ID, embedding permission, thumbnail response and content blockers. Test the direct YouTube link before changing the component.


## Delivery


A successful local build and missing live update often indicate a different branch or stale deploy. Compare git rev-parse HEAD to the deploy commit. Inspect the first failing log section, environment context, Node version and out directory. BRANCH is supplied by Netlify. No runtime credentials are required for the static browser forms. Never include tokens in client code or diagnostic screenshots.
