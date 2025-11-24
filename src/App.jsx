import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full"> 
        <Home />
      </div>

      <Footer />
    </>
  );
}

export default App;
