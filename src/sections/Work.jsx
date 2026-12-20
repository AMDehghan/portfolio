import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../gsap.js';
import { useLang } from '../i18n/context.js';
import { selectedWork } from '../selectedWork.js';

const hostOf = (url) => new URL(url).host;

/** پروژه‌های منتخب AMD: ترکیب تحریریه‌ای با پیش‌نمایش بزرگ. فقط پروژه‌های واقعی و لینک‌های زنده. */
export default function Work() {
  const { lang, num, translations } = useLang();
  const t = translations.work;
  const root = useRef(null);

  useLayoutEffect(() => {
    const mediaContext = gsap.matchMedia();
    mediaContext.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.sw-head > *', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.sw-head', start: 'top 85%' },
        });
        gsap.utils.toArray('.sw-item').forEach((item) => {
          const timeline = gsap.timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: { trigger: item, start: 'top 80%' },
          });
          timeline
            .from(item.querySelector('.sw-shot'), { y: 40, opacity: 0, duration: 0.9 })
            .from(item.querySelectorAll('.sw-info > *'), { y: 22, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.55');
        });
      },
      root
    );
    return () => mediaContext.revert();
  }, []);

  return (
    <section id="work" className="sw" ref={root} aria-labelledby="sw-title">
      <div className="sw__wrap">
        <header className="sw-head">
          <p className="sw-eyebrow">{t.eyebrow}</p>
          <h2 id="sw-title" className="sw-title">
            {t.title}
          </h2>
          <p className="sw-sub">{t.sub}</p>
        </header>

        <div className="sw-list">
          {selectedWork.map((project, index) => {
            const host = hostOf(project.url);
            const name = project.name[lang];
            return (
              <article key={project.id} className={`sw-item ${index === 0 ? 'sw-item--feature' : 'sw-item--alt'}`}>
                <a className="sw-shot" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${name} — ${t.live}`}>
                  <div className="sw-frame">
                    <div className="sw-bar" aria-hidden="true">
                      <span className="sw-bar__url" dir="ltr">
                        {host}
                      </span>
                    </div>
                    <div className="sw-view">
                      {project.image ? (
                        <img
                          src={`${import.meta.env.BASE_URL}${project.image}`}
                          alt={project.alt[lang]}
                          width={project.width}
                          height={project.height}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="sw-placeholder">
                          <span className="sw-placeholder__host" dir="ltr">
                            {host}
                          </span>
                          <span className="sw-placeholder__note">{t.soon}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </a>
                <div className="sw-info">
                  <p className="sw-index">
                    <span className="sw-index__num">
                      {num(0)}
                      {num(index + 1)}
                    </span>
                    <span className="sw-index__cat">{project.type[lang]}</span>
                  </p>
                  <h3 className="sw-name">{name}</h3>
                  <p className="sw-text">{project.text[lang]}</p>
                  <dl className="sw-meta">
                    <div>
                      <dt>{t.typeLabel}</dt>
                      <dd>{project.type[lang]}</dd>
                    </div>
                    <div>
                      <dt>{t.siteLabel}</dt>
                      <dd dir="ltr">{host}</dd>
                    </div>
                  </dl>
                  {project.stack.length > 0 && (
                    <div className="sw-stack">
                      <p className="sw-stack__label">{t.stackLabel}</p>
                      <ul className="sw-stack__list" dir="ltr">
                        {project.stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <a className="sw-link" href={project.url} target="_blank" rel="noopener noreferrer">
                    <span>{t.live}</span>
                    <span className="sw-link__arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
