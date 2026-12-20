/**
 * Renders a speaker (or team) bio body. The inner HTML was captured verbatim
 * from the original static page by scripts/parse-speakers.mjs, preserving inline
 * links and exact wording; only internal *.html links were rewritten to clean
 * routes. Wrapped in the original <><div className="wrap pt-4"><a href="/speakers">← All speakers</a> {recording && <a href={recording}>Watch recording ↗</a>}</div>
    <section class="speaker-detail container">.
 */
export default function SpeakerDetail({ html }: { html: string }) {
  const body = html.replace(/<img[^>]+>/i, tag => tag
    .replace(/alt="[^"]*"/i, 'alt=""')
    .replace(/src="\/images\/([^"]+\.(?:jpe?g|png))"/i, 'src="/media/960/$1.webp"'))
    .replace(/h4 class="biography/g,'h2 class="biography').replace("Biography</h4>","Biography</h2>");
  const recording = html.match(/<iframe[^>]+src="([^"]+)"/i)?.[1];
  return (
    <><div className="wrap pt-4"><a href="/speakers">← All speakers</a> {recording && <a href={recording}>Watch recording ↗</a>}</div>
    <section
      className="speaker-detail container"
      dangerouslySetInnerHTML={{ __html: body }}
    /></>
  );
}
