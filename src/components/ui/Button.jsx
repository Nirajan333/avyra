import { Link } from "react-router-dom";

// One button for the whole site. Pass `to` for in-app links (including "/#section"),
// `href` for external links, or neither for a real <button>.
export default function Button({ to, href, className = "", children, ...rest }) {
  const cls = `btn ${className}`.trim();
  if (to) {
    return (
      <Link className={cls} to={to} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a className={cls} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
