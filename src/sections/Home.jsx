import React from "react";
import { FaDownload, FaEnvelope } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Home() {
  return (
    <section className="home" id="home">

      <div className="home-content">

        <p className="welcome">👋 Hello, I'm</p>

        <h1>Pattiriki Yuvadharshan</h1>

        <h2>Full Stack Developer</h2>

        <p className="description">
          Passionate about building modern, responsive
          and user-friendly web applications.
        </p>

        <div className="home-buttons">

          <a
            href="#contact"
            className="primary-btn"
          >
            <FaEnvelope /> Contact Me
          </a>

          <a
            href="/resume.pdf"
            download
            className="secondary-btn"
          >
            <FaDownload /> Resume
          </a>

        </div>
      </div>

      <div className="profile-container">
        <img src={profile} alt="Profile" />
      </div>

    </section>
  );
}

export default Home;