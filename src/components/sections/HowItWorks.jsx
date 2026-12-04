import Art from "../ui/Art.jsx";
import SectionHead from "../ui/SectionHead.jsx";
import { howItWorks } from "../../data/site.js";
import "./HowItWorks.css";

export default function HowItWorks() {
  return (
    <section className="section how">
      <SectionHead title={howItWorks.title} text={howItWorks.text} />
      <div className="grid-3">
        {howItWorks.steps.map((s, i) => (
          <article className="step" key={s.title}>
            <div className="step__img">
              <Art variant={s.variant} tone={s.tone} label={s.title} />
            </div>
            <span className="step__badge" aria-hidden="true">
              <span>{i + 1}.</span>
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
