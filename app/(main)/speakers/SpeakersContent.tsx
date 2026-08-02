"use client";

import { useState } from "react";
import Link from "next/link";
import listingData from "@/data/speakers-listing.json";

/* eslint-disable @next/next/no-img-element */

type Card = { photo: string; alt: string; name: string; designation: string; href: string };
type Group = { key: string; toggleHeading: string | null; pageTitle: string; cards: Card[] };

const listing = listingData as Group[];

const FILTERS = [
  { key: "all", label: "All" },
  ...listing.map((g) => ({ key: g.key, label: g.toggleHeading ?? g.pageTitle })),
];

function SpeakerGrid({ group }: { group: Group }) {
  return (
    <section className="bg-light py-5 speakers-section">
      <div className="container text-center">
        <div className="speaker-background" id="speakers-portfolio">
          <div className="speaker-overlay">
            <h2 className="page-title">{group.pageTitle}</h2>
            <div className="speakers-container">
              {group.cards.map((c) => (
                <div className="speaker" key={c.href}>
                  <img src={c.photo} alt={c.alt} />
                  <h2 className="speaker-name">{c.name}</h2>
                  <p className="speaker-designation">{c.designation}</p>
                  <Link href={c.href} className="view-more page-loader">
                    View More
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SpeakersContent() {
  const [active, setActive] = useState("all");

  return (
    <>
      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`filter-btn${active === f.key ? " active" : ""}`}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {listing.map((group) => (
        <div
          key={group.key}
          data-category={group.key}
          style={{ display: active === "all" || active === group.key ? undefined : "none" }}
        >
          <SpeakerGrid group={group} />
        </div>
      ))}
    </>
  );
}
