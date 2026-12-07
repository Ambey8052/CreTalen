import { CONTENT } from '../../models/siteContent';

// split-text-left with the page's one still diagram. diagram.js draws the hub into the .dg element,
// so React hands it the spec once and never touches its children afterwards.
export default function Content() {
  const spec = { __html: `<script type="application/json">${JSON.stringify(CONTENT.diagram)}</script>` };
  return (
    <section className="section" id="content" aria-labelledby="content-h">
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id="content-h">{CONTENT.title}</h2>
            <p>{CONTENT.intro}</p>
          </div>
          <ul className="rows">
            {CONTENT.rows.map((r) => (
              <li key={r.name}><span className="rows__name">{r.name}</span><span className="rows__value">{r.value}</span></li>
            ))}
          </ul>
        </div>
        <div className="span-6 start-7">
          <div className="panel tw:[--p-h:520px]! tw:max-sm:[--p-h:340px]! tw:bg-surface!">
            <div className="dg" data-diagram="" dangerouslySetInnerHTML={spec} />
          </div>
        </div>
      </div>
    </section>
  );
}
