import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      {/* Background */}
      <div className="spline-bg">
        <iframe
          src="https://my.spline.design/dotwaves-yYFJ871SeetsbFN5s7kcWBdd/"
          frameBorder="0"
          title="Spline Background"
        ></iframe>
      </div>

      {/* Floating Orbs (decorative) */}
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>
      <div className="orb orb3"></div>
      <div className="orb orb4"></div>

      {/* Main Content */}
      <div className="hero-content">
        <h1>
          Hi, I'm <span className="highlight">Ganga pandukayala</span> <br />
          <span className="subtitle">Web Developer</span>
        </h1>
        <p>
          Crafting digital experiences that inspire and engage through innovative design and
          cutting-edge technology.
        </p>
        <button className="hire-btn">Hire Me</button>
      </div>
    </section>
  );
};

export default HeroSection;
