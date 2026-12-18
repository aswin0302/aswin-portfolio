import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { navLinks } from "./data/navigation";
import Hero from "./sections/Hero";
import about from "./sections/About";
import "./App.css";

/* Temporary anchors so every navigation link has a real target.
   Replace each one with its section component as it is built. */
const upcomingSections = navLinks.filter((link) => link.id !== "home");

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />

        {upcomingSections.map((link) => (
          <section key={link.id} id={link.id} className="container section">
            <p className="section-label">{link.label}</p>
          </section>
        ))}
      </main>

      <Footer />
    </>
  );
}

export default App;
