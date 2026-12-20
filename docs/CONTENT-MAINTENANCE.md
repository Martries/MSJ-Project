# Maintenance 6–15 · Community content

Files below are relative to app/(main) unless otherwise specified. Each change ends with the same build, validation, local preview and demo-only workflow in DEPLOYMENT.md. For new JPEG or PNG files retain the original in public/images and run npm run images. Use accurate case and avoid renaming published files.


## 6–8. Workshops, images and reports


6. In workshops/WorkshopsContent.tsx copy a past-workshop-card and its matching Modal. Allocate a free number, for example setShow(6) and show={show === 6}. Use a unique title ID and matching aria-labelledby. Update title, category, date and approved narrative. Keep onHide={close}. Verify the correct dialog opens and Escape closes it.


7. For the current conference use conferenceImagePath and conferencePhotos. A real entry is {file:"conference-group.webp", alt:"Three people posing in front of the conference banners"}. WebP originals load directly. Update both summary and modal if older events have separate image lists. Review the full group at phone width.


8. Add the approved accessible PDF under public/reports. In Modal.Body add <a href="/reports/event.pdf">Workshop report (PDF)</a>. Open the PDF from the exported preview and check its title, pages and permissions.


## 9–10. Recordings and testimonials


9. In HomeContent.tsx duplicate a webinar-item. Use Video with the embed URL and transcript-quality title as shown in COMPONENTS.md. Update the adjacent video-description. Check that no player appears before interaction and the correct recording starts after selection.


10. Add an object to TESTIMONIALS. The type permits JSX for quotation and attribution.

    {img:"/images/people/portrait.jpg", alt:"Approved name",
     quote:<>Approved quotation</>, details:<>
       <span className="name">Approved name</span>
       <span className="job">Approved role</span></>}

Check attribution, consent, slide controls and the longest quotation on mobile.


## 11–15. Resources and common edits


11. In opportunities/OpportunitiesContent.tsx append {name:"Find a PhD",desc:"Approved summary",url:"https://www.findaphd.com/"} to the appropriate CATEGORIES items only if absent. Test the destination, search and filter.


12. In data/team.json edit the person’s slides, using anita as a reference. Keep slide IDs unique. Update the card in about/page.tsx and verify /team-deets/anita including all controls.


13. In HomeContent.tsx edit welcome copy, figures or #news. The featured profiles come from the first ordered entry per group in page.tsx. Check the join destination separately from speaker applications.


14. In contact/page.tsx change both mailto and visible address. Preserve the Formspree action and field names. Search the repository for the old address and confirm each intended replacement.


15. Update the links array in app/components/Navbar.tsx and matching links in app/components/Footer.tsx. Use external:true for a new external destination. Test current-page styling, mobile collapse and keyboard focus.
