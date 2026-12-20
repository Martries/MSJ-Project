# Following a scientist through the site

Open data/speakers.json at speaker-1. The record for Dr. Alice Matimba stores slug speaker-1, group main, designation, portrait, alternative text, trusted bodyHtml and directory settings. The name in the original alt field conflicts with the subject. See DISCREPANCIES.md. The rendered portrait beside the name uses empty alternative text to avoid announcing an unverified identity twice.


## Projecting the directory


The key line in app/speakers.ts is

    const {name,designation,photo,alt,category,order} = {...s,...s.directory};

JavaScript applies the later properties last. An approved short card value can differ from a full biography. The Entry type contains string fields for these display values, href and category plus numeric order. Only returned fields travel into SpeakersContent. The complete bodyHtml stays out of this client prop.


Entries are sorted by order. data/groups.json controls category order and button labels. On the initial page all groups are visible. Typing Matimba leaves the matching role or name in the selected cohort. The core comparison is

    (s.name+" "+s.designation).toLowerCase().includes(query.trim().toLowerCase())

The group predicate and text predicate must both pass. The result count uses results.length against entries.length. Each group maps its remaining entries to articles keyed by href. Photo chooses a responsive portrait. The heading link opens the static profile.


## History and detail pages


The update function writes q and group with history.replaceState. On mount and popstate the directory restores these parameters. Try /speakers?q=matimba and the browser Back action. The All speakers link intentionally starts a fresh directory.


For Alice, the generated route is /speakers-bio/speaker-1. generateStaticParams selects main and graduate records in the short route. The parallel 2025 page handles keys such as 2025/speaker-01 under /speakers-bio/2025-speakers/speaker-01. Never infer the URL from the person’s name.


The dynamic page awaits params, looks up the record, checks its group and passes s.bodyHtml to SpeakerDetail. generateMetadata supplies the profile title and canonical. SpeakerDetail selects a 960px portrait, preserves inline resources and exposes the first embedded recording when present. Only reviewed HTML belongs here. The renderer is not an HTML sanitizer.


npm run validate checks key and slug agreement, categories, ordering type, photo files, output pages and sitemap membership. It cannot confirm the identity in a photograph or the accuracy of a title. Review those against the original source.
