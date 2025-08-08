import React from "react";
import AppNavbar from "./Navbar";
import "./index.css";

function App() {
  return (
    <>
      <AppNavbar />
      <div className="container mt-4">
        <h1>Welcome to OnlineEdu</h1>
        <p>Your platform for learning.</p>
      </div>
    </>
  );
}

export default App;
