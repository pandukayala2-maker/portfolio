import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Profile Image */}
        <div className="about-image">
          <img src="/assets/profile.png" alt="Profile" />  {/* ✅ public folder path */}
        </div>

        {/* About Text */}
        <div className="about-content">
          <h2 className="about-title">About Me</h2>
          <p className="about-text">
            I'm a passionate web developer with expertise in creating immersive digital
            experiences. I specialize in modern web technologies and love bringing creative
            ideas to life through code. My goal is to build applications that not only look
            stunning but also provide exceptional user experiences.
          </p>
          <p className="about-text">
            When I'm not coding, I enjoy exploring new technologies, contributing to
            open-source projects, and sharing knowledge with the developer community.
          </p>

          {/* Skills Section */}
          <div className="skills-grid">
            <div className="skill-card">
              <i className="fa-brands fa-html5"></i>
              <span>HTML</span>
            </div>
            <div className="skill-card">
              <i className="fa-brands fa-css3-alt"></i>
              <span>CSS</span>
            </div>
            <div className="skill-card">
              <i className="fa-brands fa-js"></i>
              <span>JavaScript</span>
            </div>
            <div className="skill-card">
              <i className="fa-brands fa-react"></i>
              <span>React</span>
            </div>
            <div className="skill-card">
              <i className="fa-solid fa-rocket"></i>
              <span>GSAP</span>
            </div>
            <div className="skill-card">
              <i className="fa-brands fa-node-js"></i>
              <span>Node.js</span>
            </div>
            <div className="skill-card">
              <i className="fa-solid fa-database"></i>
              <span>SQL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
