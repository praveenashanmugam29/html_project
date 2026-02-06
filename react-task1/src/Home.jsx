function Home({ goBack }) {
  return (
    <div className="home-container">
      <h1>Home Page 🏠</h1>
      <p>You successfully moved to next page!</p>

      <button className="back-btn" onClick={goBack}>
        ← Back to Welcome
      </button>
    </div>
  );
}

export default Home;
