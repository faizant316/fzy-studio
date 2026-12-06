// A client's package breakdown: the packages, a side-by-side table, how it
// works, editing after launch, care plans and a few things good to know.
// Nothing to sign. Every word and price comes from components/packages/data.ts.

import { STUDIO, usd, type Breakdown } from "./data";
import SiteFilm from "./SiteFilm";

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

// ==phrase== in a line gets a soft pink highlighter stroke behind it.
function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/==(.+?)==/).map((part, i) =>
        i % 2 ? (
          <span key={i} className="fzp-hl">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

function SecHead({ children, aside }: { children: React.ReactNode; aside?: string }) {
  return (
    <div className="fzp-sec-head">
      <h2 className="fzp-label">{children}</h2>
      {aside ? <p className="fzp-label">{aside}</p> : null}
    </div>
  );
}

function Cell({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <td className="c">
        <svg aria-label="Included" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </td>
    );
  if (v === false)
    return (
      <td className="c">
        <i aria-label="Not included" />
      </td>
    );
  return <td className="c w">{v}</td>;
}

export default function PackagesDoc({ b }: { b: Breakdown }) {
  return (
    <div className="fzp-doc">
      {/* Header */}
      <header className="fzp-head">
        <div>
          <p className="fzp-mark">FZY</p>
          <p className="fzp-label fzp-mark-sub">Development · Design &amp; engineering</p>
        </div>
        <address>
          {STUDIO.person}
          <br />
          {STUDIO.email} · {STUDIO.phone}
          <br />
          {STUDIO.site}
        </address>
      </header>

      {/* Title */}
      <div className="fzp-title">
        <div>
          <p className="fzp-label">For {b.client.business}</p>
          <h1>{b.title}</h1>
        </div>
        <p className="fzp-for">
          Prepared for {b.client.contact}
          <br />
          {b.date}
        </p>
      </div>

      {/* At a glance */}
      <div className="fzp-glance">
        {b.glance.map(([v, k]) => (
          <div key={k}>
            <b>{v}</b>
            <span>{k}</span>
          </div>
        ))}
      </div>
      <p className="fzp-intro">{b.intro}</p>

      {/* The packages */}
      <section className="fzp-sec">
        <SecHead aside="One-time prices">The packages</SecHead>
        <div className="fzp-opts">
          {b.packages.map((o, i) => (
            <article key={o.id} className={`fzp-opt${o.recommended ? " rec" : ""}`}>
              {o.recommended ? <span className="fzp-tag">Recommended</span> : null}
              <div className="fzp-opt-top">
                <div>
                  <p className="fzp-label">Package {i + 1}</p>
                  <h3 className="fzp-opt-name">{o.name}</h3>
                  {o.sub ? (
                    <p className={`fzp-sub${o.subHi ? " hi" : ""}`}>
                      <Marked text={o.sub} />
                    </p>
                  ) : null}
                </div>
                <p className="fzp-price">
                  <b>
                    <span className="fzp-hl">{usd(o.price)}</span>
                  </b>
                  <span>one time</span>
                </p>
              </div>
              <p className="fzp-pitch">
                <Marked text={o.pitch} />
              </p>
              {o.recommended ? (
                <p className="fzp-why">
                  <b>Why I recommend it.</b> {o.recommended.why}
                </p>
              ) : null}
              {o.more ? (
                <p className="fzp-why">
                  <b>{o.more.title}</b> {o.more.p}
                </p>
              ) : null}
              <ul className="fzp-inc">
                {o.includes.map(([t, d]) => (
                  <li key={t}>
                    <Check />
                    <p>
                      {t}
                      {d ? <small>{d}</small> : null}
                    </p>
                  </li>
                ))}
              </ul>
              {o.note ? (
                <p className="fzp-note">
                  <b>{o.note.title}</b> {o.note.p}
                </p>
              ) : null}
              <p className="fzp-fit">
                <span>
                  <b>Best if</b> {o.bestIf}
                </span>
                <span>{o.weeks}</span>
              </p>
              {o.film ? <SiteFilm film={o.film} /> : null}
            </article>
          ))}
        </div>
      </section>

      {/* Care plans */}
      <section className="fzp-sec">
        <SecHead aside="Optional">Monthly care</SecHead>
        <div className="fzp-rule" />
        <div className="fzp-care">
          {b.care.map((c) => (
            <div key={c.id}>
              <div className="t">
                <h3 className="fzp-h">{c.name}</h3>
                <span>{c.price}</span>
              </div>
              <p>{c.p}</p>
            </div>
          ))}
        </div>
        <p className="fzp-small">
          Month to month, no contract. Start one at launch or later, or not at all. Without a plan, your hosting is set up in
          your own name: see Domain and hosting below.
        </p>
      </section>

      {/* Side by side */}
      <section className="fzp-sec">
        <SecHead>Side by side</SecHead>
        <table className="fzp-cmp">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr">Feature</span>
              </th>
              {b.packages.map((o) => (
                <th key={o.id} scope="col" className={o.recommended ? "rec" : undefined}>
                  <span className="n">{o.short}</span>
                  <span className="p">{usd(o.price)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.compare.map((g) => [
              <tr key={g.group} className="grp">
                <th colSpan={4} scope="colgroup">
                  {g.group}
                </th>
              </tr>,
              ...g.rows.map(([label, vals]) => (
                <tr key={label}>
                  <td>{label}</td>
                  {vals.map((v, i) => (
                    <Cell key={i} v={v} />
                  ))}
                </tr>
              )),
            ])}
          </tbody>
        </table>
      </section>

      {/* How it works */}
      <section className="fzp-sec">
        <SecHead aside="2 to 5 weeks">How it works</SecHead>
        <div className="fzp-rule" />
        <ol className="fzp-steps">
          {b.steps.map((t, i) => (
            <li key={t.title}>
              <span className="fzp-label">Step {i + 1}</span>
              <div>
                <h3 className="fzp-h">{t.title}</h3>
                <p>{t.p}</p>
              </div>
            </li>
          ))}
        </ol>
        <table className="fzp-pay">
          <thead>
            <tr>
              <th scope="col">Package</th>
              <th scope="col">To start</th>
              <th scope="col">At launch</th>
            </tr>
          </thead>
          <tbody>
            {b.packages.map((o) => (
              <tr key={o.id}>
                <td>{o.name}</td>
                <td>{usd(Math.round(o.price / 2))}</td>
                <td>{usd(o.price - Math.round(o.price / 2))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="fzp-small">Paid by {b.payMethods}, with a receipt for every payment. Or pay it all at the start if you prefer.</p>
      </section>

      {/* Changes after launch */}
      <section className="fzp-sec">
        <SecHead aside="Every package">Making changes after launch</SecHead>
        <div className="fzp-rule" />
        <p className="fzp-intro" style={{ marginTop: 16 }}>
          Every package comes with your own editor that works from your phone. With Package 2 or 3, it is built right into
          your dashboard. Everyday updates are yours to make, whenever you want.
        </p>
        <div className="fzp-split">
          <div>
            <h3 className="fzp-h">You can do it yourself</h3>
            <ul>
              {b.selfEdit.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="fzp-h">Message me for</h3>
            <ul>
              {b.askMe.map(([s, d]) => (
                <li key={s}>
                  {s}
                  {d ? <small>{d}</small> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="fzp-small">
          Bigger changes are included in Business Care above. Without a plan, I quote them at a flat price before I start, so
          there are never surprise bills.
        </p>
      </section>

      {/* Good to know */}
      <section className="fzp-sec">
        <SecHead>Good to know</SecHead>
        <div className="fzp-rule" />
        <div className="fzp-care">
          {b.goodToKnow.map((g) => (
            <div key={g.h}>
              <h3 className="fzp-h">{g.h}</h3>
              <p>{g.p}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="fzp-foot">
        <span>
          {STUDIO.name} · Prepared for {b.client.business}
        </span>
        <span>Pricing held through {b.heldUntil}</span>
      </footer>
    </div>
  );
}
