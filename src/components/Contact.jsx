import React from "react";
import "../css/Contact.css";

function Contact() {

  return (

    <section className="contact" id="contact">

      <div className="section-title">

        <h4>CONTACT</h4>

        <h2>Let's Connect</h2>

      </div>

      <div className="contact-container">

        {/* Left */}

        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            I am currently looking for internship opportunities in
            Software Development, Web Development and AI/ML.
          </p>

          <div className="contact-item">

            <h4>Email</h4>

            <p>nandini9232@gmail.com</p>

          </div>

          <div className="contact-item">

            <h4>Location</h4>

            <p>Gwalior, Madhya Pradesh, India</p>

          </div>

          <div className="contact-item">

            <h4>GitHub</h4>

            <a
              href="https://github.com/Nandinisahu75"
              target="_blank"
              rel="noreferrer"
            >
              github.com/Nandinisahu75
            </a>

          </div>

          <div className="contact-item">

            <h4>LinkedIn</h4>

            <a
              href="https://www.linkedin.com/in/nandini-sahu-a194b2404"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/nandini-sahu-a194b2404
            </a>

          </div>

        </div>

        {/* Right */}

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">

            Send Message

          </button>

        </form>

      </div>

    </section>

  );

}

export default Contact;