import Link from "next/link";
import type { Entry } from "@/app/speakers";
import Photo from "./Photo";

export default function SpeakerCard({ person, featured = false }: {
  person: Entry;
  featured?: boolean;
}) {
  const sizes = featured
    ? "(max-width: 760px) 120px, (max-width: 1300px) 28vw, 390px"
    : "(max-width: 599px) 92vw, (max-width: 960px) 42vw, 290px";

  return (
    <article>
      <Photo src={person.photo} alt="" sizes={sizes} />
      <div className="portrait-copy">
        <h3>{person.name}</h3>
        <p>{person.designation}</p>
        <Link href={person.href} prefetch={false}>
          View Profile<span className="visually-hidden"> for {person.name}</span>
        </Link>
      </div>
    </article>
  );
}
