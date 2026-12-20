import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../gsap.js';
import { useLang } from '../i18n/context.js';
import { skillGroups } from '../aboutData.js';

/** درباره من: مقدمه، فلسفه کاری و مهارت‌ها. مستقل از بقیه‌ی بخش‌ها. */
export default function About() {
  const { num, translations } = useLang();
  const t = translations.about;
  const root = useRef(null);

  useLayoutEffect(() => {
    const mediaContext = gsap.matchMedia();
    mediaContext.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const reveal = (targets, trigger, vars = {}) =>
          gsap.from(targets, {
            y: 26,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger, start: 'top 82%' },
            ...vars,
          });
        reveal('.ab-title', '.ab-title');
        reveal('.ab-visual', '.ab-visual', { y: 40, duration: 1 });
        reveal('.ab-intro', '.ab-intro');
        reveal('.ab-principle', '.ab-principles', { stagger: 0.12 });
        reveal('.ab-group', '.ab-skills', { stagger: 0.12 });
      },
      root
    );
    return () => mediaContext.revert();
  }, []);

  return (
    <section id="about" className="ab" ref={root} aria-labelledby="ab-title">
      <div className="ab__wrap">
        <div className="ab-top">
          <h2 id="ab-title" className="ab-title">
            {t.title}
          </h2>
        </div>

        <div className="ab-main">
          <figure className="ab-visual">
            <div className="ab-visual__frame ab-visual__frame--photo">
              <img
                src={`${import.meta.env.BASE_URL}mohsen.webp`}
                alt="Amirmohsen Dehghan"
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <span>Amirmohsen Dehghan</span>
              <span>{t.role}</span>
            </figcaption>
          </figure>
          <p className="ab-intro">{t.intro}</p>
        </div>

        <div className="ab-block">
          <h3 className="ab-label">{t.philosophyTitle}</h3>
          <ol className="ab-principles">
            {t.principles.map((principle, index) => (
              <li key={principle.title} className="ab-principle">
                <span className="ab-principle__num">
                  {num(0)}
                  {num(index + 1)}
                </span>
                <h4>{principle.title}</h4>
                <p>{principle.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="ab-block">
          <h3 className="ab-label">{t.skillsTitle}</h3>
          <div className="ab-skills">
            {skillGroups.map((group) => (
              <div key={group.id} className="ab-group">
                <h4>{t.groups[group.id]}</h4>
                <ul dir="ltr">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
