import { entries } from "@/app/speakers";
import Photo from "@/app/components/Photo";
import Link from "next/link";
import type { Metadata } from "next";
import Footer from "../components/Footer";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  // Home keeps the plain brand title "My Science Journey" (root default).
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeContent>
        <section className="wrap journeys">
          <h2>Meet our speakers</h2>
          <div className="portraits">
            {entries.slice(0,4).map(s=><article key={s.href}>
              <Photo src={s.photo} sizes="300px" alt="" />
              <h3><Link href={s.href}>{s.name} ↗</Link></h3>
              <p>{s.designation}</p>
            </article>)}
          </div>
        </section>
      </HomeContent>
      <Footer />
    </>
  );
}
