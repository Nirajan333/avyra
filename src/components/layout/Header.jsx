import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { brand, navLinks } from "../../data/site.js";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const close = () => setOpen(false);

  // Close the mobile menu on navigation and when Escape is pressed
  useEffect(close, [pathname, hash]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="header">
      <div className="header__inner">
        <Link className="logo" to="/" aria-label={`${brand.name} home`}>
          {brand.short}
          <span className="logo__sub">Beauty</span>
        </Link>

        <button
          className={`header__toggle ${open ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`nav ${open ? "nav--open" : ""}`}>
          {navLinks.map((l) =>
            l.hash ? (
              <Link key={l.label} to={l.to}>
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.label}
                to={l.to}
                end={l.end}
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
              >
                {l.label}
              </NavLink>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
