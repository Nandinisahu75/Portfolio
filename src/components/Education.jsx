import React from "react";
import "../css/Education.css";

function Education() {
  return (
    <section className="education" id="education">

      <div className="section-title">

        <h4>EDUCATION</h4>

        <h2>My Academic Journey</h2>

      </div>

      <div className="education-container">

        <div className="education-card">

          <span>2023 - Present</span>

          <h3>B.Tech Information Technology</h3>

          <h4>Amity University, Gwalior</h4>

          <p>
            Currently pursuing Bachelor of Technology in Information
            Technology with a CGPA of <strong>8.14</strong>.
          </p>

        </div>

        <div className="education-card">

          <span>2022</span>

          <h3>Higher Secondary (12th)</h3>

          <h4>M.P. Board</h4>

          <p>
            Completed Higher Secondary Education with strong academic
            performance and developed interest in Computer Science.
          </p>

        </div>

        <div className="education-card">

          <span>2020</span>

          <h3>High School (10th)</h3>

          <h4>M.P. Board</h4>

          <p>
            Successfully completed High School while building a strong
            foundation in Mathematics and Science.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Education;