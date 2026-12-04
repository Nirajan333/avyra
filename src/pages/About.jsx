import Art from "../components/ui/Art.jsx";
import Button from "../components/ui/Button.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import Newsletter from "../components/sections/Newsletter.jsx";
import { about } from "../data/site.js";
import "./About.css";

export default function About() {
  const { hero, story, stats, values } = about;

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>
          {hero.titleLines.map((line, i) => (
            <span key={line}>
              {line}
              {i < hero.titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className="page-hero__text">{hero.text}</p>
      </section>

      <section className="story">
        <div className="story__inner">
          <div className="story__media">
            <Art {...story.art} />
          </div>
          <div className="story__copy">
            <h2>{story.title}</h2>
            {story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <Button to={story.cta.to}>{story.cta.label}</Button>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="AVYRA in numbers">
        <div className="stats__inner">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title={values.title} text={values.text} />
        <div className="grid-3">
          {values.items.map((v) => (
            <article className="value" key={v.title}>
              <div className="value__img">
                <Art variant={v.variant} tone={v.tone} label={v.title} />
              </div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
