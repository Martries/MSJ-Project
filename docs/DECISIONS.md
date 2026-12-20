# What changed and why

## Data ownership


Previously a directory edit was independent of the HTML biography. Today the projection starts from the record and layers explicit exceptions on top.

    Before    group.cards.map((c) => ...)
    After     const {name,designation,photo,alt,category,order} =
                {...s,...s.directory};

The same fields can deliberately disagree while the editorial queue remains open. A strict one-value migration would have discarded distinctions. Embedded HTML still repeats information. A future typed biography block migration should compare every original link and paragraph before removing it.


A database would add authentication and editorial operations. Static JSON fits a curated community directory and the existing Git review process. The trade-off is a rebuild for each edit. The legacy speaker parser now writes legacy-prefixed exports to protect the active collection.


## Loading and media

    Before    <img src={c.photo} alt={c.alt} />
    After     <Photo src={s.photo} alt="" sizes="..."/>

A live image API conflicts with pure static delivery. Sharp generates three widths locally, increasing repository size while reducing browser traffic. WebP is retained for existing uploads. Photos paired with a visible name avoid duplicate announcements. Retain the archived alt fields for editorial review.

    Before    <iframe src="https://www.youtube.com/embed/..." />
    After     <Video src="..." title="..." />

A player for every talk competes with the introduction. Native buttons preserve keyboard access while deferring player creation. Thumbnail requests can still reach YouTube before play. The full player requires network access.


## Layout and interaction


The home carousel cycled every four seconds. A stable opening image and two captioned visit figures expose all three locations without timed reading. Swiper stays for existing long testimonials and team slides. Manual team navigation avoids shifting text during reading.


The old loader used timers after hydration. Removing it exposes prerendered content immediately. Reusing Navbar replaces the reduced biography menu, trading a little space for consistent navigation. Bootstrap remains for existing grids and dialogs. Shared tokens support incremental cleanup while inherited CSS still warrants route-transition testing.
