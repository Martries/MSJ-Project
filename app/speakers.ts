import records from "@/data/speakers.json";

export type Entry = {
  name: string; designation: string; photo: string; alt: string;
  href: string; category: string; order: number;
};

// Keep full HTML on the server. Only pass listing fields to the browser.
export const entries: Entry[] = Object.values(records).map(s => {
  const {name,designation,photo,alt,category,order} = {...s,...s.directory};
  const prefix = s.group === "2025" ? "2025-speakers/" : "";
  return {name,designation,photo,alt,category,order,href:"/speakers-bio/"+prefix+s.slug};
}).sort((a,b)=>a.order-b.order);
