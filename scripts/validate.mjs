import fs from "node:fs";
import assert from "node:assert/strict";
const json = file => JSON.parse(fs.readFileSync("data/"+file+".json","utf8"));
const groups = json("groups").map(g=>g.key);
const routes = ["index","about","speakers","workshops","opportunities","contact","terms","privacy",
  ...Object.keys(json("team")).map(k=>"team-deets/"+k)];
for(const [id,s] of Object.entries(json("speakers"))) {
  const card = {...s,...s.directory};
  const year = s.group==="2025";
  assert.equal(id,(year?"2025/":"")+s.slug);
  assert(["2025","main","graduate"].includes(s.group) && groups.includes(card.category),id);
  assert(s.name && card.name && s.bodyHtml && Number.isInteger(card.order),id);
  for(const file of [s.photo,card.photo]) {
    assert(fs.existsSync("public"+file),file);
    if (/\.(png|jpe?g)$/i.test(file)) for(const w of [400,960,1600])
      assert(fs.existsSync("public"+file.replace("/images/","/media/"+w+"/")+".webp"),file);
  }
  routes.push("speakers-bio/"+(year?"2025-speakers/":"")+s.slug);
}
assert.equal(new Set(routes).size,routes.length);
const sitemap = fs.readFileSync("out/sitemap.xml","utf8");
for(const route of routes) {
  const html = fs.readFileSync("out/"+route+".html","utf8");
  for (const [,link] of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi))
    assert(!/[←-⇿➜➝➞➟➠➡]|&(?:rarr|nearr);|(?:fa|bx)-arrow/.test(link), route+" decorative arrow");
  if (route === "index") {
    const featured = html.match(/<section class="journeys"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    assert(/href="\/speakers"[^>]*>Explore All Speakers/.test(featured));
    const profiles = [...featured.matchAll(/href="\/(speakers-bio\/[^"]+)"/g)].map(m=>m[1]);
    assert(profiles.length && profiles.length < Object.keys(json("speakers")).length);
    assert(profiles.every(path=>routes.includes(path)));
  }
  assert(sitemap.includes("https://mysciencejourney.com/"+(route==="index"?"":route)+"</loc>"),route);
  for(const [,variants] of html.matchAll(/<img[^>]*? srcSet="([^"]+)"/gi))
    for(const variant of variants.split(","))
      assert(fs.existsSync("out"+decodeURI(variant.trim().split(" ")[0])),variant);
  for(const [,src] of html.matchAll(/<img[^>]*? src="(\/[^"]+)"/g))
    assert(fs.existsSync("out"+decodeURI(src)),route+" "+src);
}
console.log(routes.length,"routes, sitemap, image sources and speaker data verified");
