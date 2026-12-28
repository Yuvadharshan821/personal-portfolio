import React from "react";
import {
  FaGraduationCap,
  FaUniversity,
  FaSchool,
  FaMapMarkerAlt,
} from "react-icons/fa";

const education = [
  {
    id: 1,
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Mother Theresa Institute of Engineering and Technology",
    score: "82%",
    icon: FaGraduationCap,
  },
  {
    id: 2,
    degree: "Intermediate",
    institution: "Sunku Usha Gowthami Junior Memorial College",
    score: "71%",
    icon: FaUniversity,
  },
  {
    id: 3,
    degree: "Secondary School Certificate (SSC)",
    institution: "Z.P. High School",
    score: "95%",
    icon: FaSchool,
  },
];

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <div className="section-heading">
          <span className="section-subtitle">My Academic Journey</span>
          <h2>Education</h2>
        </div>

        <div className="education-timeline">
          {education.map((item) => {
            const Icon = item.icon;

            return (
              <div className="education-item" key={item.id}>
                <div className="education-icon">
                  <Icon />
                </div>

                <div className="education-card">
                  <h3>{item.degree}</h3>

                  <div className="education-institution">
                    <FaUniversity />
                    <span>{item.institution}</span>
                  </div>

                  <div className="education-score">
                    🎯 Score: {item.score}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;