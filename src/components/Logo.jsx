import "./Logo.css";

/** AD monogram. Links to the top of the page. */
function Logo({ onClick, className = "" }) {
  return (
    <a
      href="#home"
      className={`logo ${className}`}
      aria-label="Aswin D. — back to top"
      onClick={onClick}
    >
      <span className="logo__mark" aria-hidden="true">
        AD
        <span className="logo__dot" />
      </span>
    </a>
  );
}

export default Logo;
