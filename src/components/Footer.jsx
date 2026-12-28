import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaHeart,
  FaCode,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-about">
            <h2>Pattiriki Yuvadharshan</h2>

            <p>
              Aspiring Full Stack Developer passionate
              about building modern web applications
              and exploring Generative AI.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/Yuvadharshan821"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/pattiriki-yuvadharshan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:yuvadharshan2005@gmail.com"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-connect">
            <h3>Let's Connect</h3>

            <p>
              Open to internships, developer roles
              and exciting opportunities.
            </p>

            <a
              href="mailto:yuvadharshan2005@gmail.com"
              className="footer-email-btn"
            >
              <FaEnvelope />
              Email Me
            </a>
          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Pattiriki Yuvadharshan.
            All rights reserved.
          </p>

          <p className="footer-credit">
            Built with <FaHeart className="footer-heart" />
            and <FaCode />
          </p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to Top"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;