import { useEffect, useRef, useState } from 'react';
import Features from './components/Features';
import LanguageSwitch from './components/LanguageSwitch';
import Showcase from './components/Showcase';
import { Brand, ExternalLink, Icon, Phone } from './components/UI';
import { getInitialLanguage, navigation, releaseInfo, saveLanguage, translations } from './content';
import { androidRelease, base, copyrightYear, links } from './site';
import './App.css';

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);
  const copy = translations[language];
  const release = androidRelease ? releaseInfo[language] : undefined;
  const primaryHref = release ? links.android : links.prototype;
  const primaryLabel = release?.download ?? copy.prototype;
  const primaryIcon = release ? 'download' : 'arrow-up';

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.description);
  }, [copy, language]);

  useEffect(() => {
    if (androidRelease && window.location.hash === '#download') {
      document.getElementById('download')?.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: .15 });
    main.current?.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">{copy.skip}</a>
      <header className="site-header" onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <div className="container nav-inner">
          <Brand label={copy.backToTop} />
          <div className="header-actions">
            <LanguageSwitch value={language} label={copy.language} onChange={next => {
              saveLanguage(next);
              setLanguage(next);
            }} />
            <ExternalLink href={primaryHref} className="button button-light nav-cta">
              {primaryLabel} <Icon name={primaryIcon} size={15} />
            </ExternalLink>
            <button
              ref={menuButton}
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? copy.closeMenu : copy.menu}
              aria-controls="main-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(open => !open)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
            </button>
          </div>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="main-navigation" aria-label={copy.navigation}>
            {navigation.map(([href, key]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{copy.nav[key]}</a>
            ))}
            <ExternalLink href={primaryHref} className="button button-light nav-mobile-cta">
              {primaryLabel} <Icon name={primaryIcon} size={16} />
            </ExternalLink>
          </nav>
        </div>
      </header>

      <main id="main" ref={main} tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy container">
            <p className="hero-audience">{copy.audience}</p>
            <h1 id="hero-title">{copy.heroTitle} <span>{copy.heroAccent}</span></h1>
            <p className="hero-description">{copy.heroDescription}</p>
            <div className="hero-actions">
              <ExternalLink href={primaryHref} className="button button-light">
                {primaryLabel} <Icon name={primaryIcon} size={18} />
              </ExternalLink>
              <a className="button button-outline" href="#san-pham">
                {copy.nav.product} <Icon name="arrow" size={18} />
              </a>
            </div>
            <p className="hero-status">{copy.productStatus}</p>
          </div>
          <div className="hero-art container" role="group" aria-label={copy.heroVisual}>
            <div className="hero-orbits" aria-hidden="true" />
            <Phone
              screen={release ? 'competitions' : 'interests'}
              label={release ? copy.screens.competitions.alt : copy.interestsAlt}
              className="hero-phone hero-phone-left"
              eager
            />
            <Phone screen="team" label={copy.screens.team.alt} className="hero-phone hero-phone-right" eager />
            <Phone screen="home" label={copy.homeAlt} className="hero-phone hero-phone-center" eager />
          </div>
        </section>

        <div className="field-band">
          <div className="container field-inner">
            <p>{copy.disciplinesLabel}</p>
            <ul>
              {copy.disciplines.map(discipline => <li key={discipline}>{discipline}</li>)}
            </ul>
          </div>
        </div>

        <Showcase copy={copy} language={language} />
        <Features copy={copy} />

        {release && (
          <section className="container install-section" id="download" aria-labelledby="install-title">
            <div className="install-card" data-reveal>
              <div>
                <h2 id="install-title">{release.installation}</h2>
                <p>{release.availability}</p>
                <div className="install-actions">
                  <ExternalLink href={links.android} className="button button-dark">
                    {release.download} <Icon name="download" size={18} />
                  </ExternalLink>
                  <ExternalLink href={links.feedback} className="text-link">
                    {release.feedback} <Icon name="arrow-up" size={15} />
                  </ExternalLink>
                </div>
              </div>
              <ol className="install-steps">
                {release.steps.map(step => <li key={step}>{step}</li>)}
              </ol>
            </div>
          </section>
        )}

        <section className="faq-section container" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title" data-reveal>{copy.faqTitle}</h2>
          <div className="faq-list" data-reveal>
            {copy.questions.map(({ question, answer }, index) => (
              <details key={index}>
                <summary>{question}<Icon name="plus" size={20} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <div className="container closing-inner">
            <img src={`${base}multition-logo.svg`} alt="" width="64" height="51" />
            <h2 id="closing-title">{copy.closingTitle}</h2>
            <p>{copy.closingDescription}</p>
            <ExternalLink href={primaryHref} className="button button-dark">
              {primaryLabel} <Icon name={primaryIcon} size={18} />
            </ExternalLink>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Brand label={copy.backToTop} />
              <p>{copy.footerDescription}</p>
            </div>
            <nav className="footer-links" aria-label={copy.footerNavigation}>
              <a href="#san-pham">{copy.nav.product}</a>
              <a href="#faq">{copy.nav.faq}</a>
              {release && <a href="#download">{release.installation}</a>}
              {release && <ExternalLink href={links.feedback}>{release.feedback} <Icon name="arrow-up" size={14} /></ExternalLink>}
              {release && <ExternalLink href={links.release}>{release.releaseNotes} <Icon name="arrow-up" size={14} /></ExternalLink>}
              <ExternalLink href={links.figma}>{copy.figma} <Icon name="arrow-up" size={14} /></ExternalLink>
              {links.behance && <ExternalLink href={links.behance}>Behance <Icon name="arrow-up" size={14} /></ExternalLink>}
              <ExternalLink href={links.github}>GitHub <Icon name="arrow-up" size={14} /></ExternalLink>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© {copyrightYear} Multition</span>
            <p lang="en">WE connect, YOU collab</p>
            <a href="#">{copy.backToTop} ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
