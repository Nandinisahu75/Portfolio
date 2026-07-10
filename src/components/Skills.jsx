import React from "react";
import "../css/Skills.css";

function Skills() {

  return (

    <section className="skills" id="skills">

      <div className="section-title">

        <h4>MY SKILLS</h4>

        <h2>Technical Skills</h2>

      </div>

      <div className="skills-container">

        <div className="skill-card">

          <h3>Programming</h3>

          <ul>

            <li>C</li>

            <li>C++</li>

            <li>Java</li>

            <li>Python</li>

          </ul>

        </div>

        <div className="skill-card">

          <h3>Web Development</h3>

          <ul>

            <li>HTML</li>

            <li>CSS</li>

            <li>JavaScript</li>

            <li>React</li>

          </ul>

        </div>

        <div className="skill-card">

          <h3>Database</h3>

          <ul>

            <li>MySQL</li>

            <li>SQL</li>

          </ul>

        </div>

        <div className="skill-card">

          <h3>Tools</h3>

          <ul>

            <li>VS Code</li>

            <li>Git</li>

            <li>GitHub</li>

            <li>Canva</li>

          </ul>

        </div>

        <div className="skill-card">

          <h3>Soft Skills</h3>

          <ul>

            <li>Problem Solving</li>

            <li>Communication</li>

            <li>Team Work</li>

            <li>Quick Learner</li>

          </ul>

        </div>

        <div className="skill-card">

          <h3>Languages</h3>

          <ul>

            <li>English</li>

            <li>Hindi</li>

          </ul>

        </div>

      </div>

    </section>

  );

}

export default Skills;