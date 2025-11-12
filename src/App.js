import React, { useState } from "react";
import SplashScreen from "./components/SplashScreen"; // loading screen
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true); // controls splash visibility

  return (
    <>
      {loading ? (
        // 🔹 Show splash screen first
        <SplashScreen onFinish={() => setLoading(false)} />
      ) : (
        // 🔹 Then show your full website
        <div className="App">
          <Navbar />
          <HeroSection />
          <About />
          <Projects />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
