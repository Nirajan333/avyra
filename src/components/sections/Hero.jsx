import Art from "../ui/Art.jsx";
import Button from "../ui/Button.jsx";
import { hero } from "../../data/site.js";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <Art {...hero.art} />
      </div>
      <div className="hero__card">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>
          {hero.titleLines.map((line, i) => (
            <span key={line}>
              {line}
              {i < hero.titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className="hero__text">{hero.text}</p>
        <Button to={hero.cta.to}>{hero.cta.label}</Button>
      </div>
    </section>
  );
}
