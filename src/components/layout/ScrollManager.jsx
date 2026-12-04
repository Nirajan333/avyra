import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the "#section" in the URL, or back to the top on a new page.
// `key` changes on every navigation, so clicking the same nav link twice still scrolls.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}
