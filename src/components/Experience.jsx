import { useState } from "react";

const experiences = [
  {
    role: "AI/ML Engineering Intern",
    company: "Sparks to Ideas",
    location: "Bharuch, India",
    year: "2026",

    description:
      "Worked on machine learning applications, data preprocessing, predictive modeling, and Streamlit deployment.",

    responsibilities: [
      "Developed and deployed Screentime Multimedia using Python and Streamlit.",
      "Performed data cleaning and feature engineering using NumPy and Pandas.",
      "Created visualizations using Matplotlib.",
      "Built Scikit-learn prediction workflows and persisted models using Pickle.",
    ],

    technologies: [
      "Python",
      "Scikit-learn",
      "Streamlit",
      "Pandas",
      "NumPy",
    ],
  },

  {
    role: "WordPress Developer Intern",
    company: "Rainbow Services",
    location: "Bharuch, India",
    year: "2023",

    description:
      "Developed and deployed a business website using WordPress.",

    responsibilities: [
      "Developed the HR Studio business web portal.",
      "Configured database-to-interface asset integrations.",
      "Improved the presentation of client services.",
    ],

    technologies: [
      "WordPress",
      "Web Development",
    ],
  },

  {
    role: "Web Development Intern",
    company: "Techomax Solution",
    location: "Bharuch, India",
    year: "2022",

    description:
      "Developed responsive web interfaces using HTML and CSS.",

    responsibilities: [
      "Created a responsive portfolio website.",
      "Developed reusable front-end structures.",
      "Worked with HTML and CSS frameworks.",
    ],

    technologies: [
      "HTML",
      "CSS",
      "Responsive Design",
    ],
  },
];

function Experience() {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section className="experience-section" id="experience">
      <div className="section-container">

        <p className="section-label">
          04 / EXPERIENCE
        </p>

        <h2 className="section-heading">
          My professional <span>journey.</span>
        </h2>

        <p className="experience-intro">
          Hover over a card or tap it to explore my
          internship experience.
        </p>

        <div className="experience-timeline">

          {experiences.map((experience, index) => (
            <article
              key={index}
              className={`experience-card expandable-card ${
                expandedCard === index ? "expanded" : ""
              }`}
              onMouseEnter={() => setExpandedCard(index)}
              onMouseLeave={() => setExpandedCard(null)}
            >

              <div className="timeline-dot"></div>

              <button
                type="button"
                className="experience-toggle"
                onClick={() => toggleCard(index)}
                aria-expanded={expandedCard === index}
              >

                <div className="experience-summary">

                  <span className="experience-year">
                    {experience.year}
                  </span>

                  <h3>{experience.role}</h3>

                  <p className="experience-company">
                    {experience.company}
                  </p>

                  <span className="expand-icon">
                    {expandedCard === index ? "−" : "+"}
                  </span>

                </div>

              </button>

              <div className="experience-details">

                <div className="experience-details-inner">

                  <p className="experience-location">
                    {experience.location}
                  </p>

                  <p className="experience-description">
                    {experience.description}
                  </p>

                  <ul className="experience-list">
                    {experience.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="experience-technologies">
                    {experience.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}



export default Experience;