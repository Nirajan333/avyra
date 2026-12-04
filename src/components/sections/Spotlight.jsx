import Art from "../ui/Art.jsx";
import Button from "../ui/Button.jsx";
import { spotlight } from "../../data/site.js";
import "./Spotlight.css";

export default function Spotlight() {
  return (
    <section className="spotlight" id="spotlight">
      <div className="spotlight__inner">
        <div className="spotlight__copy">
          <h2>{spotlight.title}</h2>
          <p>{spotlight.text}</p>
          <Button to={spotlight.cta.to}>{spotlight.cta.label}</Button>
        </div>
        <div className="spotlight__media">
          <span className="spotlight__circle" aria-hidden="true" />
          <div className="spotlight__photo">
            <Art {...spotlight.art} />
          </div>
        </div>
      </div>
    </section>
  );
}
