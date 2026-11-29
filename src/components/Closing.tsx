// §7 First 90 days (hidden until personalised), §8 Ask the filing (static
// fallback), §9 Correspondence, footer.
import { content, noteForQuestion } from "@/lib/content";
import { Band, SectionHead, cx, ui } from "./ui";
import s from "./Closing.module.css";

const mailto = (email: string, subject: string, body?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export function NinetyDays() {
  const n = content.ninety;
  const variants = ["fullstack", "ml"] as const;
  // Both variants ship in the static HTML; PersonalisationBanner picks one with
  // roleMatch and reveals the section only when ?for= is present.
  return (
    <Band
      id={n.id}
      tone="sheet"
      labelledBy="ninety-h"
      extra={{
        "data-for-hidden": "",
        "data-heading-template": n.headingTemplate,
        "data-role-match": JSON.stringify(n.roleMatch),
        "data-default-variant": n.defaultVariant,
      }}
    >
      <SectionHead
        kicker={n.kicker}
        sheet="Supplementary sheet"
        heading={n.heading}
        headingId="ninety-h"
        headingStructural
        intro={<p>{n.intro}</p>}
      />
      <div className={s.variantSwitch} role="group" aria-label={n.variantLabel} data-variant-switch="" hidden>
        {variants.map((v) => (
          <button
            key={v}
            type="button"
            className={cx(ui.btn, ui.sm)}
            data-show-variant={v}
            aria-pressed={v === n.defaultVariant ? "true" : "false"}
          >
            {n.variantNames[v]}
          </button>
        ))}
      </div>
      {variants.map((v) => (
        <div key={v} className={s.phases} data-variant={v} hidden={v !== n.defaultVariant}>
          {n.phases.map((p) => (
            <div key={p.id} className={s.phase}>
              <p className={s.range} data-structural="">
                {p.range}
              </p>
              <h3 className={s.phaseTitle}>{p.title[v]}</h3>
              <ul>
                {p.plans[v].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </Band>
  );
}

export function Ask() {
  const a = content.ask;
  const { email } = content.site;
  return (
    <Band id={a.id} tone="paper" labelledBy="ask-h">
      <SectionHead kicker={a.kicker} sheet="Sheet 8 of 9" heading={a.heading} headingId="ask-h" intro={<p>{a.intro}</p>} />
      <div
        className={s.ask}
        data-ask=""
        data-meta-template={a.metaTemplate}
        data-no-match={a.noMatch}
        data-email-button={a.emailButton}
        data-email-subject={a.emailSubject}
        data-email-body={a.emailBodyTemplate}
        data-evidence-label={a.evidenceLabel}
        data-related-label={a.relatedLabel}
        data-email={email}
      >
        {/* Without JS this form opens a mail draft with the question in the body.
            AskTheFiling intercepts submit and answers from the notes instead. */}
        <form
          className={s.askForm}
          action={mailto(email, a.emailSubject)}
          method="post"
          encType="text/plain"
          role="search"
        >
          <label className={s.askLabel} htmlFor="ask-q">
            {a.label}
          </label>
          <div className={s.askRow}>
            <input id="ask-q" name="question" type="search" placeholder={a.placeholder} autoComplete="off" enterKeyHint="search" />
            <button className={cx(ui.btn, ui.primary)} type="submit">
              {a.submit}
            </button>
          </div>
        </form>
        <p className={cx(s.noJs, "nojs-only")}>{a.noJs}</p>
        <ul className={s.suggestions} aria-label="Suggested questions">
          {a.suggestions.map((q) => {
            const note = noteForQuestion(q);
            return (
              <li key={q}>
                <a className={ui.tap} href={`#${note.sources[0]}`} data-ask-chip={q}>
                  {q}
                </a>
              </li>
            );
          })}
        </ul>
        <div className={s.answer} data-ask-result="" aria-live="polite" />
        <a
          className={cx(ui.btn, s.emailAsk, "nojs-only")}
          href={mailto(email, a.emailSubject, a.emailBodyTemplate.replace("{question}", ""))}
        >
          {a.emailButton}
        </a>
      </div>
    </Band>
  );
}

export function Contact() {
  const c = content.contact;
  const { site, summary } = content;
  const links = c.links.map((id) => site.links.find((l) => l.id === id)!);
  return (
    <Band id={c.id} tone="sheet" labelledBy="contact-h">
      <SectionHead
        kicker={c.kicker}
        sheet="Sheet 9 of 9"
        heading={c.heading}
        headingId="contact-h"
        intro={c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      />
      <div className={s.contactGrid}>
        <div className={s.left}>
          {/* No-JS fallback for the summary dialog; hidden under html.js (the dialog shows the same bullets). */}
          <article id={summary.id} className={cx(ui.card, s.abstract, "nojs-block")} aria-labelledby="summary-h" data-summary-card="">
            <div className={ui.strip}>
              <span>Abstract</span>
            </div>
            <div className={ui.cardBody}>
              <h3 id="summary-h" className={s.abstractH} data-structural="" data-close-label={summary.closeLabel}>
                {summary.heading}
              </h3>
              <ul className={s.bullets}>
                {summary.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <a className={cx(ui.btn, ui.primary, s.abstractBtn)} href={site.resume.href} download={site.resume.downloadName}>
                {summary.resumeButton}
              </a>
            </div>
          </article>

          <p className={s.emailWrap}>
            <a className={s.email} href={`mailto:${c.email}`} data-email-link="">
              {c.email}
            </a>
          </p>
          <p className={s.emailActions}>
            <a className={cx(ui.btn, ui.sm)} href={c.gmail.href} rel="noreferrer">
              {c.gmail.label}
            </a>
          </p>

          <dl className={s.links}>
            {links.map((l) => (
              <div key={l.id}>
                <dt>{l.label}</dt>
                <dd>
                  <a className={ui.tap} href={l.href} rel="noreferrer me">
                    {l.display}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt>{site.resume.label}</dt>
              <dd>
                <a className={ui.tap} href={site.resume.href} download={site.resume.downloadName}>
                  {c.resumeLabel}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className={cx(ui.card, s.formCard)}>
          <div className={ui.strip}>
            <span>Compose</span>
          </div>
          {/* Works without JS: POST + text/plain to a mailto: action puts every
              field into the email body; the subject comes from the action URL. */}
          <form
            className={cx(ui.cardBody, s.form)}
            action={mailto(c.email, c.form.subjectFallback)}
            method="post"
            encType="text/plain"
            data-compose=""
            data-email={c.email}
            data-subject-template={c.form.subjectTemplate}
            data-subject-fallback={c.form.subjectFallback}
            data-body-template={c.form.bodyTemplate}
          >
            {c.form.fields.map((f) => (
              <div key={f.name} className={s.field}>
                <label htmlFor={`f-${f.name}`}>{f.label}</label>
                <input id={`f-${f.name}`} name={f.name} type="text" required={f.required} autoComplete={f.name === "name" ? "name" : f.name === "company" ? "organization" : "off"} />
              </div>
            ))}
            <div className={s.field}>
              <label htmlFor="f-message">Message</label>
              <textarea id="f-message" name="message" rows={4} />
            </div>
            <button className={cx(ui.btn, ui.primary)} type="submit">
              {c.form.submit}
            </button>
          </form>
        </div>
      </div>
    </Band>
  );
}

export function Footer() {
  const { site } = content;
  return (
    <footer className={s.footer}>
      <div className={cx("wrap", s.footerInner)}>
        <div className={s.footRow}>
          <div className={s.footLeft}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/lockup-paper.svg" alt="Niranjan P N" width={117} height={32} loading="lazy" />
            <p>{site.footer.copyright}</p>
          </div>
          <div className={s.footRight}>
            <p>{site.footer.builtWith}</p>
            <a className={ui.tap} href="#top">
              {site.footer.backToTop}
            </a>
          </div>
        </div>
        <nav id="contents" className={s.contents} aria-label="Contents">
          {/* Navigation labels only (§ numbers, "30-sec", "90 days"): structural. */}
          <ol data-structural="">
            {site.sections.map((sec) => (
              <li key={sec.id}>
                <a className={ui.tap} href={`#${sec.id}`}>
                  {/^\d+$/.test(sec.kicker) ? <>{sec.kicker}&nbsp;</> : null}
                  {sec.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </footer>
  );
}
