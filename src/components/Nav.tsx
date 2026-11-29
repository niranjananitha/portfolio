import { content } from "@/lib/content";
import { cx, ui } from "./ui";
import s from "./Nav.module.css";

// Without JS, "Search" is a plain link to the Ask section and the summary is a
// link to the static Abstract card in Correspondence. The islands turn them
// into the command palette and the summary dialog (data-palette-open,
// data-summary-open).

export function Nav() {
  const { nav, resume } = content.site;
  const links = nav.links.map((l) => (
    <li key={l.href}>
      <a className={s.link} href={l.href}>
        {l.label}
      </a>
    </li>
  ));
  const search = (
    <a className={cx(ui.btn, ui.sm, s.action)} href={nav.commandButton.noJsHref} data-palette-open="">
      {nav.commandButton.label}
      <kbd className="kbd-hint" data-kbd="" data-structural="">
        {nav.commandButton.kbd}
      </kbd>
    </a>
  );
  const resumeBtn = (
    <a className={cx(ui.btn, ui.sm, s.action)} href={resume.href} download={resume.downloadName}>
      {nav.resumeButton.label}
    </a>
  );
  const summary = (
    <a className={cx(ui.btn, ui.sm, s.action)} href={nav.summaryButton.noJsHref} data-summary-open="" data-structural="">
      {nav.summaryButton.label}
    </a>
  );
  return (
    <header className={s.nav}>
      <div className={cx("wrap", s.inner)}>
        <a className={s.logo} href="#top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={nav.logo.src} alt={nav.logo.alt} width={30} height={30} />
          <span className={s.name}>{content.site.name}</span>
        </a>

        <nav className={s.desktop} aria-label="Sections">
          <ul className={s.links}>{links}</ul>
        </nav>

        <div className={s.actions}>
          <span className={s.desktopOnly}>{search}</span>
          <span className={s.desktopOnly}>{summary}</span>
          <span className={s.resumeTop}>{resumeBtn}</span>
          <details className={s.menu}>
            <summary className={cx(ui.btn, ui.sm, s.menuButton)}>Menu</summary>
            <div className={s.panel}>
              <nav className="wrap" aria-label="Sections (menu)">
                <ul className={s.menuLinks}>{links}</ul>
                <div className={s.menuActions}>
                  {search}
                  {summary}
                  <span className={s.resumeMenu}>{resumeBtn}</span>
                </div>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
