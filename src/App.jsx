
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main id="home" className="container section">
        <p className="section-label">Design System / 01</p>

        <h1 className="section-title">
          Building meaningful digital experiences.
        </h1>

        <p style={{ marginTop: "16px", maxWidth: "600px" }}>
          Welcome to my portfolio.
          Clean layouts, thoughtful details and modern interactions.
        </p>

        <div style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "30px"
        }}>
          <button className="primary-button">
            View My Work
          </button>

          <button className="secondary-button">
            Let's Work Together
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
