
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  Award,
  ArrowUpRight,
  UserRound,
} from "lucide-react";
import "./About.css";

const highlights = [
  {
    icon: BriefcaseBusiness,
    title: "Current Experience",
    subtitle: "Website & Visual Designer",
    description: "Thinksoft Digital Solutions — Nov 2025 to Present",
  },
  {
    icon: Award,
    title: "Internship Experience",
    subtitle: "UI/UX Design & WordPress",
    description: "Code Neptune and SayIT — 2024 to 2025",
  },
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: "M.Sc. Computer Science",
    description: "St. Joseph's College, Tiruchirappalli — 2024",
  },
];

function About() {
  return (
    <section className="about-section section" id="about">
      <div className="container">
        <motion.div
          className="about-layout"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Left Content */}
          <div className="about-left">
            <span className="section-label">
              <UserRound size={14} />
              ABOUT ME
            </span>

            <div className="about-text">
              <p>
                I'm <strong>Aswin</strong>, a UI/UX Designer and
                Visual Designer with a background in Computer
                Science. I enjoy creating thoughtful digital
                experiences through clean interfaces and engaging
                visual design.
              </p>

              <p>
                My experience includes website and mobile app
                design, WordPress development, design workflows,
                promotional creatives and short-form video editing.
                I'm always exploring new ideas and improving my
                skills to create meaningful, user-focused work.
              </p>
            </div>

            <a href="#contact" className="primary-button">
              Get In Touch
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Right Information Cards */}
          <div className="about-right">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-info-card"
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="about-info-icon">
                    <Icon size={21} />
                  </div>

                  <div className="about-info-content">
                    <h3>{item.title}</h3>
                    <span>{item.subtitle}</span>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
