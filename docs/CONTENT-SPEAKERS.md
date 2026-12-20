# Maintenance 1–5 · Scientists

For every procedure, work on demo or a feature branch. Follow the validation and deployment checklist in DEPLOYMENT.md. Examples with placeholders are local exercises. Replace every placeholder with approved material before committing.


## 1. Add a speaker


Open data/speakers.json and copy an existing record of the same route family. Choose an unused stable key. This abbreviated example shows the required shape.

    "speaker-68": {
      "slug":"speaker-68", "group":"main",
      "name":"Approved name", "designation":"Approved role",
      "photo":"/images/speakers-images/portrait.jpg",
      "alt":"Approved name",
      "bodyHtml":"<h1>Approved name</h1><p>Approved biography</p>",
      "directory":{"category":"main","order":41}
    }

Use the existing full row markup for the finished profile. Update its embedded portrait, name, designation, links and text too. Save UTF-8 JSON without trailing commas. Add the original, run npm run images and check /speakers, /speakers-bio/speaker-68 and the sitemap. Never reuse an existing slug.


## 2. Revise a biography


Locate the ID, compare directory overrides with the profile and retain approved differences. Edit the exact paragraph in bodyHtml, escaping embedded double quotes as JSON requires. For example, use <p>Approved second paragraph.</p>. Keep inline professional links. Compare the rendered page against the supplied text. Never paste scripts, tracking code or unreviewed HTML.


## 3. Replace a portrait


Keep the old file for history. Add a clearly named JPEG or PNG under public/images/speakers-images. Replace photo and the first img src inside bodyHtml. Inspect directory.photo before changing it. Run npm run images. At 390 and 1440px inspect the card and profile, and verify the currentSrc in browser developer tools.


## 4. Associate a recording


Verify the session and participant using the published programme. Add a labelled anchor inside bodyHtml, for example <a href='https://www.youtube.com/watch?v=VIDEO_ID'>Watch the session</a>. Preserve existing recording links. Test that the intended talk opens. SpeakerDetail also detects an existing double-quoted iframe src.


## 5. Create a directory category


In data/groups.json append an object such as

    {"key":"series","toggleHeading":"Series","pageTitle":"Series speakers"}

Set directory.category to series on confirmed records. Keep group unchanged to preserve the biography path. Verify the button, counts, a combined search and browser Back. Changing route families additionally affects static params, lookup keys and sitemap generation and needs a URL preservation plan.
