import type { LandingCopy } from '../content';
import { Icon } from './UI';

export default function Features({ copy }: { copy: LandingCopy }) {
  return (
    <section className="paths-section" id="cach-hoat-dong" aria-labelledby="paths-title">
      <div className="container">
        <h2 id="paths-title" data-reveal>{copy.workflowTitle}</h2>
        <div className="paths-grid">
          {copy.paths.map((path, index) => (
            <article className="path-card" key={path.href} data-reveal>
              <span className="path-icon"><Icon name={index === 0 ? 'search' : 'people'} size={26} /></span>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <a className="text-link" href={path.href}>
                {path.action} <Icon name="arrow" size={17} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
