import Art from "../ui/Art.jsx";
import SectionHead from "../ui/SectionHead.jsx";
import { range } from "../../data/site.js";
import "./Range.css";

export default function Range() {
  return (
    <section className="section" id="range">
      <SectionHead title={range.title} text={range.text} />
      <div className="grid-3">
        {range.cards.map((c) => (
          <a className="range-card" href="#range" key={c.name}>
            <div className="range-card__img">
              <Art variant={c.variant} tone={c.tone} label={c.name} />
            </div>
            <span className="range-card__label">{c.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
