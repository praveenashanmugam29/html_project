function Welcome({ goNext }) {
  return (
    <div className="welcome-container">
      <h1>Welcome to React 🚀</h1>
      <p>Learn • Build • Grow</p>

      <button className="start-btn" onClick={goNext}>
        Get Started →
      </button>
    </div>
  );
}

export default Welcome;
