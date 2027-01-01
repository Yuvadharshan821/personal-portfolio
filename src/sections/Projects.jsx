import React from "react";

import {
  FaShoppingBag,
  FaFilm,
  FaRobot,
  FaChrome,
  FaGithub,
  FaExternalLinkAlt,
  FaStopwatch
} from "react-icons/fa";

function Projects() {

  const projects = [
    {
      title: "Yuva Fashion World",

      description:
        "A modern e-commerce fashion platform featuring product browsing, wishlist, shopping cart, checkout, order management and an admin dashboard.",

      icon: <FaShoppingBag />,

      color: "#ec4899",

      technologies: [
        "React",
        "JavaScript",
        "Firebase",
        "CSS",
        "Vite"
      ],

      github: "https://github.com/Yuvadharshan821/Fashions",

      live: "https://yuva-fashionworld.vercel.app/"
    },

    {
      title: "MyVerse",

      description:
        "A Netflix-inspired personal entertainment library to organize movies, anime, web series and storyline games with watchlists, ratings and custom collections.",

      icon: <FaFilm />,

      color: "#ef4444",

      technologies: [
        "React",
        "Firebase",
        "Firestore",
        "JavaScript",
        "CSS"
      ],

      github: "https://github.com/Yuvadharshan821/MYVERSE",

      live: "https://myverse-lovat.vercel.app/"
    },

    {
      title: "AI ATS Checker",

      description:
        "An AI-powered resume evaluation system with a Telegram chatbot, job description matching, ATS scoring, skill-gap analysis and a candidate analytics dashboard.",

      icon: <FaRobot />,

      color: "#8b5cf6",

      technologies: [
        "Node.js",
        "Express.js",
        "React",
        "AI",
        "Telegram API"
      ],

      github: "https://github.com/Yuvadharshan821/AI-ATS-Checker",

      live: null
    },

    {
      title: "Smart Tab Manager",

      description:
        "A lightweight Chrome extension that helps users search, organize, close, save and restore browser tabs through named sessions with a modern dark-themed interface.",

      icon: <FaChrome />,

      color: "#a855f7",

      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Chrome APIs",
        "Manifest V3"
      ],

      github: "https://github.com/Yuvadharshan821/smart-tab-manager",

      live: null
    },

    {
      title: "FocusFlow",

      description:
        "A productivity-focused Chrome extension featuring Pomodoro timers, custom website blocking, task management, notes export to TXT and PDF, and productivity statistics.",

      icon: <FaStopwatch />,

      color: "#06b6d4",

      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Chrome APIs",
        "Manifest V3"
      ],

      github: "https://github.com/Yuvadharshan821/FocusFlow-Chrome-Extension",

      live: null
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2 className="section-title">
        My <span>Projects</span>
      </h2>

      <p className="section-subtitle">
        A collection of projects I have developed
        while learning and building real-world applications.
      </p>

      <div className="projects-container">

        {projects.map((project) => (

          <div className="project-card" key={project.title}>

            <div
              className="project-banner"
              style={{ "--project-color": project.color }}
            >

              <div className="project-icon">
                {project.icon}
              </div>

            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">

                {project.technologies.map((tech) => (

                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>

                ))}

              </div>

              <div className="project-links">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github"
                >
                  <FaGithub /> GitHub
                </a>

                {project.live && (

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>

                )}

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
