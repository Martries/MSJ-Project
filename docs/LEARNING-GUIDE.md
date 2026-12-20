# A guided local study

Use a disposable local feature branch. Complete each experiment before moving on. Review git diff and keep exercises out of release commits.


## 1. Follow a request


Read app/layout.tsx, app/(main)/layout.tsx and app/(main)/page.tsx. Identify the metadata, children slots and route group. Why does the browser request / instead of /(main)? Add a temporary paragraph in the page and find it in out/index.html after a build.


## 2. Understand composition


Read HomeContent.tsx and app/components/Navbar.tsx. Identify children and useState. Which parts need a browser event? Change the order of two navigation items locally and inspect mobile and desktop layouts.


## 3. Trace a person


Open data/speakers.json, data/groups.json and app/speakers.ts. Explain why bodyHtml is excluded from Entry. Change one local directory order and compare the homepage with the directory. Trace the unchanged profile URL to generateStaticParams.


## 4. Explore state


In speakers/SpeakersContent.tsx trace update, restore and results. Why does the URL change without adding a history item on every letter? Search Matimba, switch group, reload, then clear filters. Check the live count and Back behaviour.


## 5. Work with media


Read scripts/images.mjs, Photo.tsx and Video.tsx. Predict currentSrc at 390px and compare it in DevTools. What changes at higher device pixel ratios? Observe iframe creation on click. Compare loading with the Network panel set to a slow connection.


## 6. Study the cascade


Read app/globals.css and styles/styles.css. Which rule sets portrait aspect ratio? Change --curve locally and test at 599px and 600px. Use Tab to inspect the same article without a pointer.


## 7. Test the pipeline


Read scripts/validate.mjs, app/sitemap.ts, next.config.ts and netlify.toml. Explain the difference between a Git branch and a Netlify production context. Build and inspect one exported canonical. Compare public/robots.txt and public/robots-noindex.txt. Predict the demo file before examining the deployed URL. No push is necessary for this exercise.
