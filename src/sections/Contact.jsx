import React, { useState } from "react";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    const gmailURL =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=yuvadharshan2005@gmail.com` +
      `&su=${subject}&body=${body}`;

    window.open(gmailURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        <div className="section-heading">
          <span className="section-subtitle">
            Let's Connect
          </span>
          <h2>Contact Me</h2>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Get In Touch</h3>

            <p>
              I'm open to internship and full stack
              developer opportunities. Feel free to
              reach out and connect with me.
            </p>

            <a href="mailto:yuvadharshan2005@gmail.com">
              <FaEnvelope />
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/pattiriki-yuvadharshan/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
              LinkedIn
            </a>

            <a
              href="https://github.com/Yuvadharshan821"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
              GitHub
            </a>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              aria-label="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              aria-label="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              aria-label="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              <FaPaperPlane />
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;