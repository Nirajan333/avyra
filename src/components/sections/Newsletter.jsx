import { useState } from "react";
import { newsletter } from "../../data/site.js";
import "./Newsletter.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | done | error

  const onSubmit = (e) => {
    e.preventDefault();
    const ok = EMAIL_RE.test(email);
    setStatus(ok ? "done" : "error");
    // TODO: send `email` to your mailing-list service here when ok is true
    if (ok) setEmail("");
  };

  return (
    <section className="newsletter">
      <h2>{newsletter.title}</h2>
      <p className="newsletter__text">{newsletter.text}</p>

      <form className="newsletter__form" onSubmit={onSubmit} noValidate>
        <input
          type="email"
          placeholder={newsletter.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-label="Email address"
          aria-invalid={status === "error"}
        />
        <button type="submit">Submit</button>
      </form>

      <p className={`newsletter__msg newsletter__msg--${status}`} role="status">
        {status === "done" && newsletter.success}
        {status === "error" && newsletter.error}
      </p>
    </section>
  );
}
