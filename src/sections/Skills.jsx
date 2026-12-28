import React from "react";

import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub
} from "react-icons/fa";

import {
  SiSpringboot,
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiVercel,
  SiPostman,
  SiExpress
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

function Skills() {

  const skills = [
    { name: "Java", icon: <FaJava />, color: "#f89820" },

    { name: "Python", icon: <FaPython />, color: "#ffd43b" },

    { name: "HTML", icon: <FaHtml5 />, color: "#e34f26" },

    { name: "CSS", icon: <FaCss3Alt />, color: "#2965f1" },

    { name: "JavaScript", icon: <FaJs />, color: "#f7df1e" },

    { name: "React", icon: <FaReact />, color: "#61dafb" },

    { name: "Node.js", icon: <FaNodeJs />, color: "#68a063" },

    { name: "Express.js", icon: <SiExpress />, color: "#ffffff" },

    { name: "Spring Boot", icon: <SiSpringboot />, color: "#6db33f" },

    { name: "Firebase", icon: <SiFirebase />, color: "#ffca28" },

    { name: "MySQL", icon: <SiMysql />, color: "#4479a1" },

    { name: "MongoDB", icon: <SiMongodb />, color: "#47a248" },

    { name: "Git", icon: <FaGitAlt />, color: "#f05032" },

    { name: "GitHub", icon: <FaGithub />, color: "#ffffff" },

    { name: "Vercel", icon: <SiVercel />, color: "#ffffff" },

    { name: "Postman", icon: <SiPostman />, color: "#ff6c37" },

    { name: "VS Code", icon: <VscVscode />, color: "#007acc" }
  ];

  return (
    <section className="skills" id="skills">

      <h2 className="section-title">
        Technical <span>Skills</span>
      </h2>

      <p className="section-subtitle">
        I have foundational knowledge and hands-on experience
        with these technologies. I am continuously learning
        and improving my technical skills.
      </p>

      <div className="learning-status">
        <span className="learning-dot"></span>
        Currently Learning &amp; Improving
      </div>

      <div className="skills-container">

        {skills.map((skill) => (

          <div className="skill-card" key={skill.name}>

            <div
              className="skill-icon"
              style={{ color: skill.color }}
            >
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;