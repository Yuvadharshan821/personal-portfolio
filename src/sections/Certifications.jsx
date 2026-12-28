import React from "react";
import {
  FaCertificate,
  FaGoogle,
  FaLaptopCode,
  FaMicrochip,
  FaBrain,
} from "react-icons/fa";

const certifications = [
  {
    id: 1,
    title: "Artificial Intelligence & Machine Learning",
    organization: "Google for Developers",
    duration: "10 Weeks",
    icon: FaGoogle,
    color: "#4285f4",
  },
  {
    id: 2,
    title: "Introduction to Data Science",
    organization: "Infosys Springboard",
    duration: "8 Weeks",
    icon: FaBrain,
    color: "#a855f7",
  },
  {
    id: 3,
    title: "Java Full Stack Development",
    organization: "SkillDzire",
    duration: "3 Months",
    icon: FaLaptopCode,
    color: "#3b82f6",
  },
  {
    id: 4,
    title: "Introduction to Internet of Things",
    organization: "NPTEL",
    duration: "Silver Certificate | 75%",
    icon: FaMicrochip,
    color: "#f59e0b",
  },
  {
  id: 5,
  title: "Generative AI & Large Language Models (LLMs)",
  organization: "SkillDzire",
  duration: "16 Weeks | In Progress",
  icon: FaBrain,
  color: "#22c55e",
}
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="certifications-section"
    >
      <div className="certifications-container">
        <div className="section-heading">
          <span className="section-subtitle">
            My Achievements
          </span>
          <h2>Certifications</h2>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert) => {
            const Icon = cert.icon;

            return (
              <div
                className="certification-card"
                key={cert.id}
              >
                <div
                  className="certification-icon"
                  style={{ color: cert.color }}
                >
                  <Icon />
                </div>

                <h3>{cert.title}</h3>

                <p className="certification-organization">
                  {cert.organization}
                </p>

                <div className="certification-duration">
                  <FaCertificate />
                  <span>{cert.duration}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;