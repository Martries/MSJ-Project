# Component contracts

## Shared shell


app/components/Navbar.tsx takes no props. <Navbar /> reads usePathname for active links and toggles Bootstrap collapse classes with React state. Edit links once for both main and bio layouts. Verify Escape and focus travel when changing the menu. app/components/Footer.tsx takes no props. <Footer /> supplies Next links and external community anchors. Check accessible names when replacing an icon.


## Photographs and playback


app/components/Photo.tsx extends React ComponentProps<"img"> with required string src and alt. media(src,width) inserts the width folder and appends .webp. sizes describes displayed width, while srcSet lists available sources. Existing WebP files use the original.

    <Photo src="/images/team/Ruth.jpg" alt="" sizes="300px" />

An empty alt is appropriate next to the same person’s visible name. Use descriptive text for an event photograph. The hero overrides lazy loading with loading="eager" and fetchPriority="high". Keep this exception narrow.


app/components/Video.tsx accepts string src and title. It extracts a YouTube ID from the embed URL and displays a lazy thumbnail. Clicking the native button mounts an iframe. The title is also used to label the button. The component assumes a YouTube embed path. Validate a different provider separately.

    <Video src="https://www.youtube.com/embed/VX_1gNv5qKE"
      title="MSJ Webinar ft Professor Christian Happi (Nigeria)" />

## Page boundaries


app/(main)/HomeContent.tsx accepts children: React.ReactNode. The server page sends the featured section as children so HomeContent can use Swiper without importing the complete directory. Example usage is <HomeContent>{featured}</HomeContent>.


app/(main)/speakers/SpeakersContent.tsx takes entries: Entry[] from app/speakers.ts. <SpeakersContent entries={entries} /> needs groups.json and Photo. Keep presentation fields small and never pass biography HTML into the filter.


app/components/SpeakerDetail.tsx receives html: string. <SpeakerDetail html={s.bodyHtml} /> presents reviewed archive HTML. Check the first image and original links when changing the parser.


app/(team)/team-deets/[slug]/TeamContent.tsx accepts slides: Slide[] with heading, bodyHtml, id, className, linkHref, linkClass, linkText, img and alt strings. <TeamContent slides={slides} /> renders Swiper controls. WorkshopsContent and OpportunitiesContent each take no props. Their local state is confined to a single page.

## SpeakerCard

app/components/SpeakerCard.tsx takes person: Entry and optional featured: boolean. The directory and homepage share a single biography anchor with the speaker’s name in its accessible label. Its empty pseudo-element extends the target over the card. Do not nest additional controls. Featured cards use a compact horizontal layout through 760px. The homepage computes the total independently from the sample and places Explore All Speakers before the cards.
