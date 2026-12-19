import { useEffect, useRef, useState } from 'react';
import { screenIds } from '../content';
import type { LandingCopy, Language } from '../content';
import { Icon, Phone } from './UI';
import { androidRelease, screenImage, screenSize } from '../site';

type Screen = typeof screenIds[number];

export default function Showcase({ copy, language }: { copy: LandingCopy; language: Language }) {
  const [active, setActive] = useState<Screen>('competitions');
  const chapters = useRef<HTMLOListElement>(null);
  const showScreenshotLanguage = language === 'en' || androidRelease;

  useEffect(() => {
    const items = Array.from(chapters.current?.querySelectorAll<HTMLElement>('[data-screen]') ?? []);
    if (!items.length) return;

    const desktop = window.matchMedia('(min-width: 791px)');
    let frame = 0;

    function updateScreen() {
      frame = 0;
      if (!desktop.matches) return;

      const readingLine = window.innerHeight * .42;
      let screen: Screen = 'competitions';
      for (const [index, chapter] of items.entries()) {
        if (chapter.getBoundingClientRect().top > readingLine) break;
        screen = screenIds[index];
      }
      setActive(screen);
    }

    function scheduleUpdate() {
      if (!frame && desktop.matches) frame = requestAnimationFrame(updateScreen);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <section className="container tour" id="san-pham" aria-labelledby="tour-title">
      <div className="tour-intro" data-reveal>
        <h2 id="tour-title">{copy.tourTitle}</h2>
        <p>{copy.tourDescription}</p>
      </div>

      <div className="tour-layout" id="giao-dien">
        <div className="tour-sticky">
          <nav className="tour-nav" aria-label={copy.tourNavigation}>
            {screenIds.map(id => (
              <a
                key={id}
                href={`#tinh-nang-${id}`}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setActive(id)}
              >
                {copy.screens[id].name}
              </a>
            ))}
          </nav>
          <div data-active-screen={active} className="tour-preview" role="img" aria-label={copy.screens[active].alt}>
            <div className="phone tour-device">
              {screenIds.map(id => (
                <img
                  key={id}
                  src={screenImage(id)}
                  alt=""
                  {...screenSize}
                  loading="lazy"
                  decoding="async"
                  className={active === id ? 'tour-screen is-active' : 'tour-screen'}
                />
              ))}
            </div>
          </div>
          {showScreenshotLanguage && <p className="screen-language">{copy.screenshotLanguage}</p>}
        </div>

        <ol className="tour-chapters" ref={chapters}>
          {screenIds.map(id => {
            const item = copy.screens[id];
            return (
              <li id={`tinh-nang-${id}`} key={id} data-screen={id} tabIndex={-1} className="tour-chapter">
                <div className="chapter-body">
                  <span className="chapter-label"><Icon name="arrow-up" size={14} />{item.name}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="tour-mobile-preview">
                  <Phone screen={id} label={item.alt} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      {showScreenshotLanguage && <p className="screen-language mobile-screen-language">{copy.screenshotLanguage}</p>}
    </section>
  );
}
