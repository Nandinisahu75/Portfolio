import React from "react";
import "../css/Certificates.css";

function Certificates() {

  return (

    <section className="certificates" id="certificates">

      <div className="section-title">

        <h4>CERTIFICATES</h4>

        <h2>My Certifications</h2>

      </div>


      <div className="certificate-container">


        <div className="certificate-card">

          <h3>Agentic AI Workshop Certificate</h3>

          <p>
            Successfully completed Agentic AI Workshop organized by
            Salesforce Admin Group, gaining knowledge about AI agents
            and modern AI concepts.
          </p>

        </div>


        <div className="certificate-card">

          <h3>AWS Cloud Certificate</h3>

          <p>
            Completed AWS Cloud certification by Amazon Web Services,
            covering cloud computing fundamentals and AWS services.
          </p>

        </div>


        <div className="certificate-card">

          <h3>Hackathon Participation Certificate</h3>

          <p>
            Participated in Hackathon organized by Amity University
            Gwalior and gained practical experience in problem solving
            and project development.
          </p>

        </div>


        <div className="certificate-card">

          <h3>Career Essentials in Generative AI</h3>

          <p>
            Completed Career Essentials in Generative AI certification
            issued by Microsoft & LinkedIn, learning fundamentals of
            Generative AI and its applications.
          </p>

        </div>


        <div className="certificate-card">

          <h3>Advanced Software Engineering Job Simulation</h3>

          <p>
            Completed Advanced Software Engineering Job Simulation
            provided by Walmart Global Tech, gaining exposure to
            software engineering practices and real-world tasks.
          </p>

        </div>


      </div>

    </section>

  );

}

export default Certificates;