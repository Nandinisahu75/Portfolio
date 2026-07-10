import React from "react";
import "../css/Hero.css";
import Resume from "../assets/resume/resume.pdf";

import Profile from "../assets/images/profile.jpg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* Left Section */}

        <div className="hero-content">

          <h3>Hello, I'm</h3>

          <h1>
            Nandini <span>Sahu</span>
          </h1>

          <h2>B.Tech Information Technology Student</h2>

          <p>
            Passionate IT student with strong interest in
            Web Development, AI/ML and Software Development.
            I enjoy learning new technologies and building
            real-world projects.
          </p>

          <div className="hero-buttons">

            <a
              href={Resume}
              download
              className="primary-btn"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="btn-outline"
            >
              Contact Me
            </a>

          </div>

          <div className="social-links">

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nandini9232@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email
            </a>

            <a
              href="https://github.com/Nandinisahu75"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/nandini-sahu-a194b2404"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

        {/* Right Section */}

        <div className="hero-image">

          <img
            src={Profile}
            alt="Nandini Sahu"
          />

          <div className="card cgpa">
            <h3>8.14</h3>
            <p>CGPA</p>
          </div>

          <div className="card project">
            <h3>4+</h3>
            <p>Projects</p>
          </div>

          <div className="card certificate">
            <h3>5+</h3>
            <p>Certificates</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;