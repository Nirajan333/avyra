import { features } from "../../data/site.js";
import "./Features.css";

// Keys match the `icon` field in data/site.js
const ICONS = {
  delivery: (
    <svg viewBox="0 0 64 48" aria-hidden="true">
      <path d="M4 10h34v26H4zM38 18h14l8 9v9H38z" />
      <circle cx="16" cy="38" r="5" />
      <circle cx="48" cy="38" r="5" />
    </svg>
  ),
  support: (
    <svg viewBox="0 0 64 48" aria-hidden="true">
      <path d="M10 28v-4a22 22 0 0 1 44 0v4" />
      <rect x="6" y="26" width="10" height="14" rx="4" />
      <rect x="48" y="26" width="10" height="14" rx="4" />
      <path d="M52 40c0 6-8 6-16 6" />
    </svg>
  ),
  authentic: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z" />
      <path d="M16 24l6 6 11-12" />
    </svg>
  ),
};

export default function Features() {
  return (
    <section className="features" aria-label="Why shop with us">
      <div className="features__inner">
        {features.map((f) => (
          <div className="feature" key={f.title}>
            <span className="feature__icon">{ICONS[f.icon]}</span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
