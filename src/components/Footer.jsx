import React from "react";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <h2>Nandini Sahu</h2>

        <p>
          B.Tech Information Technology Student | Web Developer | AI/ML Enthusiast
        </p>

        <div className="footer-links">

          <a href="https://github.com/Nandinisahu75" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://www.linkedin.com/in/nandini-sahu-a194b2404" target="_blank" rel="noreferrer">
            LinkedIn
          </a>

          <a href="mailto:nandini9232@gmail.com">
            Email
          </a>

        </div>

        <p className="copyright">
          © 2026 Nandini Sahu. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;