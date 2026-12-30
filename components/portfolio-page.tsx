"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  caseStudies, certifications, contactInfo, education, experience, hero, keyFigures, languages,
  locales, nav, resumeFiles, sections, skills, smallProjects, ui,
  type CaseStudy, type Figure, type Locale, type Text,
} from "@/data/portfolio";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function ExternalLink({ href, locale, className, children }: { href: string; locale: Locale; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children} <span aria-hidden="true">↗</span><span className="sr-only"> {ui.newTab[locale]}</span>
    </a>
  );
}

function Tags({ items, locale }: { items: string[]; locale: Locale }) {
  return <ul className="tags" aria-label={ui.tools[locale]}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

/** Every screenshot links to its full-size file, so small text stays readable. */
function Screenshot({ figure, locale, sizes }: { figure: Figure; locale: Locale; sizes: string }) {
  return (
    <figure className="screenshot">
      <a href={`${basePath}${figure.src}`} target="_blank" rel="noreferrer">
        <Image src={`${basePath}${figure.src}`} alt={figure.alt[locale]} width={figure.width} height={figure.height} sizes={sizes} />
        <span className="sr-only"> {ui.newTab[locale]}</span>
      </a>
      <figcaption>{figure.caption[locale]}</figcaption>
    </figure>
  );
}

function MoreScreenshots({ figures, locale, label = ui.screenshots }: { figures: Figure[]; locale: Locale; label?: Text }) {
  if (figures.length === 0) return null;
  return (
    <details className="more">
      <summary>{label[locale]} ({figures.length})</summary>
      <div className="gallery">
        {figures.map((figure) => <Screenshot key={figure.src} figure={figure} locale={locale} sizes="(max-width: 700px) 100vw, 33vw" />)}
      </div>
    </details>
  );
}

function CaseStudyArticle({ study, locale }: { study: CaseStudy; locale: Locale }) {
  const [main, ...others] = study.figures;
  return (
    <article className="case" aria-labelledby={`${study.id}-title`}>
      <header>
        <h3 id={`${study.id}-title`}>{study.name[locale]}</h3>
        <p className="context">{study.context[locale]}</p>
      </header>
      <div className="case-top">
        {main ? <Screenshot figure={main} locale={locale} sizes="(max-width: 900px) 100vw, 60vw" /> : null}
        <dl className="results" aria-label={ui.results[locale]}>
          {study.results.map((result) => (
            <div key={result.label.en}><dt>{result.label[locale]}</dt><dd>{result.value[locale]}</dd></div>
          ))}
        </dl>
      </div>
      <div className="case-body">
        <div>
          <h4>{ui.problem[locale]}</h4><p>{study.problem[locale]}</p>
          <h4>{ui.role[locale]}</h4><p>{study.role[locale]}</p>
        </div>
        <div>
          <h4>{ui.work[locale]}</h4>
          <ul className="points">{study.work.map((item) => <li key={item.en}>{item[locale]}</li>)}</ul>
        </div>
      </div>
      <h4>{ui.flow[locale]}</h4>
      <ol className="flow">{study.flow.map((step) => <li key={step.en}>{step[locale]}</li>)}</ol>
      <div className="case-foot">
        <Tags items={study.technologies} locale={locale} />
        {study.liveUrl ? <ExternalLink href={study.liveUrl} locale={locale} className="text-link">{ui.live[locale]}</ExternalLink> : null}
      </div>
      <MoreScreenshots figures={others} locale={locale} />
    </article>
  );
}

export function PortfolioPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const resume = resumeFiles[locale];

  useEffect(() => { document.documentElement.lang = locale; }, [locale]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen]);

  return (
    <div id="top">
      <a className="skip-link" href="#main">{ui.skip[locale]}</a>
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand">{hero.name}</a>
          <button type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{ui.menu[locale]}</button>
          <nav id="site-nav" className={menuOpen ? "open" : ""} aria-label={ui.primaryNav[locale]}>
            {nav.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label[locale]}</a>)}
          </nav>
          <div className="language-switcher" role="group" aria-label={ui.language[locale]}>
            {locales.map((item) => (
              <button key={item} type="button" lang={item} aria-pressed={locale === item} onClick={() => setLocale(item)}>
                {item.toUpperCase()}<span className="sr-only">{item === "en" ? " English" : " Français"}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div>
            <h1>{hero.name}</h1>
            <p className="hero-role">{hero.role}</p>
            <p className="hero-statement">{hero.statement[locale]}</p>
            <p className="hero-description">{hero.description[locale]}</p>
            <div className="actions">
              <a className="button primary" href="#projects">{ui.viewProjects[locale]}</a>
              {resume ? <a className="button" href={`${basePath}${resume}`} target="_blank" rel="noreferrer">{ui.resume[locale]}</a> : null}
              <a className="button" href="#contact">{ui.contactMe[locale]}</a>
            </div>
          </div>
          <div className="portrait">
            <Image src={`${basePath}/profile-editorial.jpg`} alt={ui.portrait[locale]} width={400} height={400} priority />
          </div>
        </section>

        <dl className="key-figures" aria-label={ui.keyFigures[locale]}>
          {keyFigures.map((figure) => <div key={figure.label.en}><dt>{figure.label[locale]}</dt><dd>{figure.value[locale]}</dd></div>)}
        </dl>

        <section id="projects">
          <h2>{sections.projects[locale]}</h2>
          {caseStudies.map((study) => <CaseStudyArticle key={study.id} study={study} locale={locale} />)}
          <h3 className="sub-heading">{ui.otherProjects[locale]}</h3>
          <div className="small-projects">
            {smallProjects.map((project) => (
              <article key={project.name.en}>
                <h4>{project.name[locale]}</h4>
                <p className="context">{project.context[locale]}</p>
                <p>{project.description[locale]}</p>
                <Tags items={project.technologies} locale={locale} />
                <MoreScreenshots figures={project.figures} locale={locale} label={ui.onlyScreenshots} />
              </article>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2>{sections.experience[locale]}</h2>
          {experience.map((job) => (
            <article className="job" key={job.company}>
              <p className="job-period">{job.period[locale]}{job.location ? <span>{job.location[locale]}</span> : null}</p>
              <div>
                <h3>{job.title ? job.title[locale] : job.company}</h3>
                {job.title ? <p className="context">{job.company}</p> : null}
                {job.points.length ? <ul className="points">{job.points.map((point) => <li key={point.en}>{point[locale]}</li>)}</ul> : null}
                {job.link ? <p><ExternalLink href={job.link.url} locale={locale} className="text-link">{job.link.label[locale]}</ExternalLink></p> : null}
                {job.technologies.length ? <Tags items={job.technologies} locale={locale} /> : null}
              </div>
            </article>
          ))}
        </section>

        <section id="skills">
          <h2>{sections.skills[locale]}</h2>
          <dl className="skills">
            {skills.map((group) => <div key={group.label.en}><dt>{group.label[locale]}</dt><dd>{group.items[locale]}</dd></div>)}
          </dl>
        </section>

        <section id="education">
          <h2>{sections.education[locale]}</h2>
          <div className="education">
            <div>
              {education.map((item) => (
                <article key={item.period}><p className="job-period">{item.period}</p><h3>{item.degree[locale]}</h3><p>{item.school[locale]}</p></article>
              ))}
            </div>
            <div>
              <h3>{sections.certification[locale]}</h3>
              {certifications.map((item) => <p key={item.name.en}>{item.name[locale]}, {item.issuer}, {item.year}</p>)}
              <h3>{sections.languages[locale]}</h3>
              <dl className="languages">{languages.map((item) => <div key={item.name.en}><dt>{item.name[locale]}</dt><dd>{item.level[locale]}</dd></div>)}</dl>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="contact">
          <div><h2>{sections.contact[locale]}</h2><p>{sections.contactText[locale]}</p></div>
          <dl>
            <div><dt>{ui.email[locale]}</dt><dd><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><ExternalLink href={contactInfo.linkedin} locale={locale}>dhiabencheikh</ExternalLink></dd></div>
            <div><dt>GitHub</dt><dd><ExternalLink href={contactInfo.github} locale={locale}>dhiabench</ExternalLink></dd></div>
            <div><dt>{ui.location[locale]}</dt><dd>{contactInfo.location[locale]}</dd></div>
          </dl>
          <a className="to-top" href="#top">{ui.top[locale]} <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}
