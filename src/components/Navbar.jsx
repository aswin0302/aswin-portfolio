
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <nav className="navbar-container container">

        {/* Logo */}
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          AD<span>.</span>
        </a>

        {/* Desktop Navigation */}
        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="navbar-link"
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}

          <div className="mobile-navbar-actions">
            <ThemeToggle />
            <a href="#contact" className="primary-button" onClick={closeMenu}>
              Let's Talk <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="navbar-actions">
          <ThemeToggle />

          <a href="#contact" className="primary-button navbar-cta">
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </nav>
    </header>
  );
}

export default Navbar;
