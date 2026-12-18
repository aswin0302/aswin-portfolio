import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { contact, navLinks } from "../data/navigation";
import useActiveSection from "../hooks/useActiveSection";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

const SECTION_IDS = navLinks.map((link) => link.id);
const EASE = [0.22, 1, 0.36, 1];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);
  const activeId = useActiveSection(SECTION_IDS);
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Stronger glass once the page scrolls under the navbar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The menu only exists below 1024px — close it if the window grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // While open: lock page scroll, focus the first link, close on Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const button = menuButtonRef.current;

    document.body.classList.add("menu-open");
    menuRef.current?.querySelector("a")?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKeyDown);
      button?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: -12, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -8, scale: 0.98 },
      };

  return (
    <>
      <header
        className={`navbar${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}
      >
        <nav className="navbar-container" aria-label="Primary">
          <Logo onClick={closeMenu} />

          <ul className="navbar-links">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-indicator"
                        className="navbar-indicator"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    )}
                    <span className="navbar-link-label">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="navbar-actions">
            <ThemeToggle />

            <a href="#contact" className="primary-button navbar-cta" onClick={closeMenu}>
              <span>Let&rsquo;s Talk</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="navbar-menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="navbar-menu-icon" aria-hidden="true">
                <Menu className="navbar-menu-icon-open" size={20} />
                <X className="navbar-menu-icon-close" size={20} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Rendered outside the header so its backdrop blur sees the page. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="backdrop"
            className="navbar-backdrop"
            aria-hidden="true"
            onClick={closeMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
            <motion.div
              key="menu"
              id="mobile-menu"
              ref={menuRef}
              className="mobile-menu"
              {...panelMotion}
              transition={{ duration: 0.32, ease: EASE }}
            >
              <nav aria-label="Mobile">
                <motion.ul
                  className="mobile-menu-links"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.045, delayChildren: 0.06 } },
                  }}
                >
                  {navLinks.map((link, index) => {
                    const isActive = activeId === link.id;
                    return (
                      <motion.li
                        key={link.id}
                        variants={{
                          hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
                        }}
                      >
                        <a
                          href={`#${link.id}`}
                          className={`mobile-menu-link${isActive ? " is-active" : ""}`}
                          aria-current={isActive ? "location" : undefined}
                          onClick={closeMenu}
                        >
                          <span className="mobile-menu-index">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{link.label}</span>
                          <ArrowUpRight className="mobile-menu-arrow" size={18} aria-hidden="true" />
                        </a>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </nav>

              <div className="mobile-menu-footer">
                <a href="#contact" className="primary-button mobile-menu-cta" onClick={closeMenu}>
                  Let&rsquo;s Talk <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <div className="mobile-menu-social">
                  {[contact.linkedin, contact.behance].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mobile-menu-social-link"
                    >
                      {item.label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
