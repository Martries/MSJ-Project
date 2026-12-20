import { entries } from "@/app/speakers";
import type { Metadata } from "next";
import Footer from "../../components/Footer";
import SpeakersContent from "./SpeakersContent";

export const metadata: Metadata = {
  title: "Speakers",
  alternates: { canonical: "/speakers" },
};

export default function SpeakersPage() {
  return (
    <>
      <header className="mast wrap">
        <small>Our scientific community</small>
        <h1>Meet our speakers</h1>
        <p>Explore the career journeys of African scientists across research, industry and academia.</p>
        <details><summary>About the webinar series</summary><p>
              Since the inception of <em>My Science Journey</em> (MSJ) webinar series, our esteemed
              speakers have been the driving force behind realizing the mission of empowering
              scientists to navigate the complexities of their career growth. Each speaker,
              representing diverse fields from industry, research, and academia, has generously
              shared their time, personal experiences, and invaluable advice. Our speakers have
              shared timely experiences and problems they are solving in their respective
              disciplines, such as biotechnology, epidemiology, healthcare, food security,
              environmental health, pharmaceuticals, population genetics, aerospace engineering,
              and more. Their contributions have enriched our understanding of these fields and
              inspired My ScienceJourney community.
            </p></details>
      </header>
      <SpeakersContent entries={entries} />
      <aside className="invite"><h2>Become a Speaker</h2>
            <p>
              Interested in sharing your scientific journey with our community? We&apos;d love to
              hear from you.
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf7lqfrWDYfUstH1EZkdnF67ilYOD1nXrJvnpCHlfW9IfSchg/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Apply Now
            </a></aside>
      <Footer />
    </>
  );
}
