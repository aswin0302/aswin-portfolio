import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase } from "lucide-react";
import { Fragment } from "react";
import portrait640 from "../assets/images/aswin-portrait-640.jpg";
import portrait1100 from "../assets/images/aswin-portrait-1100.jpg";
import { hero } from "../data/hero";
import "./Hero.css";

const EASE = [0.22, 1, 0.36, 1];

/** Splits the title into words and marks the accent phrase. "&" stays glued to the word before it. */
function getTitleWords(title, accent) {
  const at = title.indexOf(accent);
  const lead = at > -1 ? title.slice(0, at) : title;
  const tail = at > -1 ? accent : "";
  const toWords = (text, isAccent) =>
    text
      .replace(/ &/g, "\u00A0&")
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, isAccent }));
  return [...toWords(lead, false), ...toWords(tail, true)];
}

/** A glass card that floats beside the portrait. */
function FloatingCard({ className, delay, duration, reduced, children }) {
  return (
    <motion.div
      className={`hero-float ${className}`}
      initial={{ opacity: 0, y: reduced ? 0 : 18, scale: reduced ? 1 : 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      <motion.div
        className="hero-card"
        animate={reduced ? undefined : { y: [0, -9, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: delay + 0.8 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const rise = reduced ? 0 : 24;

  const group = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: rise },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };
  const titleGroup = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05 } },
  };
  const word = {
    hidden: { opacity: 0, y: reduced ? 0 : 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
  };

  const words = getTitleWords(hero.title, hero.accent);
  const { primaryCta, secondaryCta } = hero;

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        {/* ---------- Content ---------- */}
        <motion.div className="hero-content" variants={group} initial="hidden" animate="show">
          <motion.p className="hero-status" variants={item}>
            <span className="hero-status-dot" aria-hidden="true" />
            {hero.availability}
          </motion.p>

          <motion.p className="hero-eyebrow" variants={item}>
            {hero.eyebrow}
          </motion.p>

          <motion.h1 id="hero-title" className="hero-title" variants={titleGroup}>
            {words.map((entry, index) => (
              <Fragment key={index}>
                <motion.span
                  className={`hero-word${entry.isAccent ? " is-accent" : ""}`}
                  variants={word}
                >
                  {entry.word}
                </motion.span>{" "}
              </Fragment>
            ))}
          </motion.h1>

          <motion.p className="hero-description" variants={item}>
            {hero.description}
          </motion.p>

          <motion.ul className="hero-services" aria-label="Services" variants={item}>
            {hero.services.map(({ label, icon: Icon }) => (
              <li key={label} className="hero-service">
                <Icon size={16} aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>

          <motion.div className="hero-actions" variants={item}>
            <a href={primaryCta.href} className="primary-button">
              {primaryCta.label}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={secondaryCta.href} className="secondary-button">
              {secondaryCta.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        {/* ---------- Portrait ---------- */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: reduced ? 0 : 36, scale: reduced ? 1 : 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
        >
          <span className="hero-glow" aria-hidden="true" />
          <span className="hero-outline" aria-hidden="true" />

          <div className="hero-frame">
            <motion.div
              className="hero-media"
              initial={reduced ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0% round 28px)" }}
              animate={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0% round 28px)" }}
              transition={{ duration: reduced ? 0.5 : 1.15, delay: 0.45, ease: EASE }}
            >
              <motion.img
                src={portrait1100}
                srcSet={`${portrait640} 640w, ${portrait1100} 1100w`}
                sizes="(max-width: 767px) 90vw, 500px"
                width="1100"
                height="1467"
                alt={hero.portraitAlt}
                fetchPriority="high"
                decoding="async"
                initial={{ scale: reduced ? 1 : 1.14 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, delay: 0.45, ease: EASE }}
              />
            </motion.div>
          </div>

          <FloatingCard className="hero-float--tools" delay={1.1} duration={5.2} reduced={reduced}>
            <p className="hero-card-label">{hero.tools.label}</p>
            <ul className="hero-tools">
              {hero.tools.items.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </FloatingCard>

          <FloatingCard className="hero-float--current" delay={1.3} duration={6.2} reduced={reduced}>
            <div className="hero-current">
              <span className="hero-current-icon" aria-hidden="true">
                <Briefcase size={18} />
              </span>
              <div>
                <p className="hero-card-label">{hero.current.label}</p>
                <p className="hero-current-role">{hero.current.role}</p>
                <p className="hero-current-company">{hero.current.company}</p>
              </div>
            </div>
          </FloatingCard>
        </motion.div>
      </div>

      {/* ---------- Scroll indicator ---------- */}
      <motion.a
        href="#about"
        className="hero-scroll"
        aria-label="Scroll to the About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      >
        <span className="hero-scroll-mouse" aria-hidden="true">
          <span className="hero-scroll-dot" />
        </span>
        <span className="hero-scroll-text">Scroll</span>
      </motion.a>
    </section>
  );
}

export default Hero;
