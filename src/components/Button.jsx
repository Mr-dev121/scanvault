import { Link } from "react-router-dom";

export default function Button({
  to,
  href,
  children,
  variant = "primary",
  size = "",
  icon = "",
  iconRight = "",
  className = "",
  type = "button",
  disabled = false,
  onClick,
}) {
  const classes = `btn-vault btn-vault--${variant} ${size ? `btn-vault--${size}` : ""} ${className}`.trim();

  const content = (
    <>
      {icon && <i className={`bi ${icon}`} aria-hidden="true" />}
      <span>{children}</span>
      {iconRight && <i className={`bi ${iconRight}`} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  );
}
