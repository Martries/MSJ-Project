"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import groups from "@/data/groups.json";
import type { Entry } from "@/app/speakers";
import Photo from "@/app/components/Photo";

export default function SpeakersContent({entries}: {entries: Entry[]}) {
  const [query,setQuery] = useState("");
  const [active,setActive] = useState("all");
  useEffect(()=>{
    const restore = () => {
      const params = new URLSearchParams(location.search);
      setQuery(params.get("q") || "");
      setActive(groups.find(g=>g.key===params.get("group"))?.key || "all");
    };
    restore();
    window.addEventListener("popstate",restore);
    return ()=>window.removeEventListener("popstate",restore);
  },[]);
  function update(q:string,group:string) {
    setActive(group);
    setQuery(q);
    const url = new URL(location.href);
    if(q) url.searchParams.set("q",q); else url.searchParams.delete("q");
    if(group==="all") url.searchParams.delete("group"); else url.searchParams.set("group",group);
    window.history.replaceState(null,"",url);
  }
  const results = entries.filter(s => (active==="all" || s.category===active) &&
    (s.name+" "+s.designation).toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="directory wrap">
    <div className="tools">
      <input type="search" aria-label="Search speakers" placeholder="Name, role or institution"
        value={query} onChange={e=>update(e.target.value,active)}/>
      {[{key:"all",pageTitle:"All",toggleHeading:null},...groups].map(g=>
        <button key={g.key} aria-pressed={active===g.key} onClick={()=>update(query,g.key)}>
          {g.toggleHeading ?? g.pageTitle}
        </button>)}
    </div>
    <p role="status">{results.length} of {entries.length} speakers</p>
    {!results.length && <button onClick={()=>update("","all")}>Clear search and filters</button>}
    {groups.map(g=>{
      const people = results.filter(s=>s.category===g.key);
      return people.length ? <section key={g.key}>
        <h2>{g.pageTitle}</h2>
        <div className="portraits">{people.map(s=>
          <article key={s.href}>
            <Photo src={s.photo} alt="" sizes="(max-width: 599px) 92vw, (max-width: 960px) 42vw, 290px"/>
            <h3><Link prefetch={false} href={s.href}>{s.name} ↗</Link></h3>
            <p>{s.designation}</p>
          </article>)}</div>
      </section> : null;
    })}
  </div>;
}
