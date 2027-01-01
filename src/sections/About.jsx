import React from "react";
import {
  FaCode,
  FaGraduationCap,
  FaLaptopCode,
  FaCertificate
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">

      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <p className="section-subtitle">
        A little introduction about myself
      </p>

      <div className="about-container">

        <div className="about-text">

          <h3>Who I Am</h3>

          <p>
            I am Pattiriki Yuvadharshan, a B.Tech
            graduate from Mother Theresa Institute
            of Engineering and Technology with
            82% in my undergraduate studies.
          </p>

          <p>
            I am an aspiring Full Stack Developer
            with knowledge of Java, React,
            JavaScript, Firebase, Node.js and
            Express.js. I enjoy building modern,
            responsive and user-friendly web
            applications.
          </p>

          <p>
            I am passionate about problem-solving,
            learning new technologies and
            developing real-world projects.
            My goal is to grow as a professional
            Full Stack Developer.
          </p>

        </div>

        <div className="about-cards">

          <div className="about-card">
            <FaGraduationCap />
            <h3>Education</h3>
            <p>B.Tech - 82%</p>
          </div>

          <div className="about-card">
            <FaCode />
            <h3>Development</h3>
            <p>Full Stack Developer</p>
          </div>

          <div className="about-card">
            <FaLaptopCode />
            <h3>Projects</h3>
            <p>5 Completed Projects</p>
          </div>

          <div className="about-card">
            <FaCertificate />
            <h3>Certification</h3>
            <p>Java Full Stack Development</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
