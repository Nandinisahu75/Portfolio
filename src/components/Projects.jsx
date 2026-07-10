import React from "react";
import "../css/Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="section-title">
        <h4>PROJECTS</h4>
        <h2>Featured Projects</h2>
      </div>

      <div className="projects-container">

        {/* Project 1 */}

        <div className="project-card">

          <h3>🌱 EcoScan – AI Waste Management System</h3>

          <p>
            Developed an AI-powered waste classification system that detects
            waste from uploaded images and provides recycling suggestions.
            The system also includes user authentication, reward points,
            leaderboard and multilingual support.
          </p>

          <span>Python • Flask • CNN • HTML • CSS • JavaScript</span>

          <div className="project-buttons">

            <a
              href="https://github.com/Nandinisahu75"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

          </div>

        </div>

        {/* Project 2 */}

        <div className="project-card">

          <h3>😊 Emotion Detection Using CNN</h3>

          <p>
            Built a deep learning model using TensorFlow and OpenCV to detect
            human emotions from facial expressions using the FER2013 dataset.
          </p>

          <span>Python • TensorFlow • OpenCV • CNN</span>

          <div className="project-buttons">

            <a
              href="https://github.com/Nandinisahu75"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

          </div>

        </div>

        {/* Project 3 */}

        <div className="project-card">

          <h3>🏠 Bangalore House Price Prediction</h3>

          <p>
            Machine Learning web application that predicts Bangalore house
            prices based on location, area, BHK and other property features.
          </p>

          <span>Python • Machine Learning • Flask • Scikit-Learn</span>

          <div className="project-buttons">

            <a
              href="https://github.com/Nandinisahu75"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

          </div>

        </div>

        {/* Project 4 */}

        <div className="project-card">

          <h3>💼 Personal Portfolio Website</h3>

          <p>
            Designed and developed a fully responsive personal portfolio
            using React, Vite and CSS to showcase projects, skills,
            education and certifications.
          </p>

          <span>React • Vite • CSS • JavaScript</span>

          <div className="project-buttons">

            <a
              href="https://github.com/Nandinisahu75"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;