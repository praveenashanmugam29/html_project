import { useState } from "react";
import Welcome from "./components/Welcome";
import Home from "./Home";
import "./App.css";


function App() {
  const [page, setPage] = useState("welcome");

  return (
    <>
      {page === "welcome" ? (
        <Welcome goNext={() => setPage("home")} />
      ) : (
        <Home goBack={() => setPage("welcome")} />
      )}
    </>
  );
}

export default App;
