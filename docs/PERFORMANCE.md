# What the browser loaded

Chrome tested fresh local exports of 16fbf45 and ca21f62. Each route used a new context, 900px height, device scale 1 and no CPU or connection throttling. The server sent uncompressed files. External traffic was blocked. The About thumbnail therefore appears unavailable in the capture. Wait time after load was 650ms. Resource totals sum encodedBodySize for resource entries only, excluding the document. Values below use decimal MB.


## Initial resources and observed LCP

    Width  Page             MB before → after    LCP ms before → after
      390  Home                  7.90 → 1.11           668 → 560
      390  Speakers             28.10 → 0.98           364 → 484
      390  Alice biography       1.00 → 1.05           232 → 304
      390  Workshops             3.85 → 1.53           404 → 596
      390  Opportunities         1.27 → 1.16           360 → 500
     1440  Home                  8.46 → 1.40           800 → 344
     1440  Speakers             28.61 → 1.20           604 → 520
     1440  Workshops             4.37 → 1.87           384 → 324

The mobile directory initially requested about 96.5% fewer bytes. Scrolling loads more portraits. Lower bytes did not consistently improve single-run paint times. The biography grew slightly. Self-hosted fonts now count locally, while remote fonts were excluded before. See before/results.txt and after/results.txt for width, page, overflow pixels, LCP milliseconds, layout-shift sum, resource bytes and broken image count. The shift sum is an observation-window proxy. Home at 1440px measured 0.063 after the change.


These are lab samples, not Lighthouse scores, field Core Web Vitals or INP. Repeat with mobile throttling and external requests enabled before setting a production budget.


## Updating images


Copy originals into public/images, run npm run images, then commit public/media with them. scripts/images.mjs rotates from metadata and uses Sharp quality 83 without enlarging small files. A changed source mtime triggers regeneration. The 400, 960 and 1600 folders mirror the source hierarchy. Photo defaults to lazy decoding and the hero receives eager priority. CSS backgrounds use 960px variants. Review image quality at natural size before releasing.
