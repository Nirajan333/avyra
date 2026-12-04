import Art from "../ui/Art.jsx";
import { brand, footerPosts } from "../../data/site.js";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__about">
          <h4>{brand.name}</h4>
          <p>{brand.footerBlurb}</p>
          <h4 className="footer__follow">Follow Us</h4>
        </div>

        <div className="footer__shop" id="gallery">
          <h4>Instagram Shop</h4>
          <div className="footer__grid">
            {footerPosts.map((p) => (
              <a href="#gallery" key={p.variant} aria-label="View on Instagram">
                <Art variant={p.variant} tone={p.tone} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <p className="footer__copy">
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </p>
    </footer>
  );
}
