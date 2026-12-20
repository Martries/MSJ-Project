import { entries } from "@/app/speakers";
import SpeakerCard from "@/app/components/SpeakerCard";
import groups from "@/data/groups.json";
import Link from "next/link";
import type { Metadata } from "next";
import Footer from "../components/Footer";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  // Home keeps the plain brand title "My Science Journey" (root default).
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = groups.flatMap(group =>
    entries.filter(person => person.category === group.key).slice(0, 1)
  );

  return (
    <>
      <HomeContent>
        <section className="journeys" aria-labelledby="featured-title">
          <div className="wrap">
            <header>
              <div>
                <h2 id="featured-title">Featured speakers</h2>
                <p>Meet {featured.length} of the {entries.length} speakers who have shared their science journeys with MSJ.</p>
              </div>
              <Link className="action" href="/speakers">Explore All Speakers</Link>
            </header>
            <div className="portraits">
              {featured.map(person => <SpeakerCard key={person.href} person={person} featured />)}
            </div>
          </div>
        </section>
      </HomeContent>
      <Footer />
    </>
  );
}
