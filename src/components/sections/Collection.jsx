import Art from "../ui/Art.jsx";
import SectionHead from "../ui/SectionHead.jsx";
import { collection } from "../../data/site.js";
import "./Collection.css";

export default function Collection() {
  return (
    <section className="section" id="collection">
      <SectionHead title={collection.title} text={collection.text} />
      <div className="tiles">
        {collection.tiles.map((t, i) => (
          <div className={`tile tile--${i + 1}`} key={t.label}>
            <Art variant={t.variant} tone={t.tone} label={t.label} />
          </div>
        ))}
      </div>
    </section>
  );
}
