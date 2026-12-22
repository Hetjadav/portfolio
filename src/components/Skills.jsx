const skillCategories = [
  {
    title: "AI / Machine Learning",
    skills: [
      "Machine Learning",
      "Predictive Modeling",
      "Natural Language Processing",
      "Transformer Models",
      "Deep Learning Foundations",
      "Feature Engineering",
    ],
  },
  {
    title: "Python & Libraries",
    skills: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "Matplotlib",
    ],
  },
  {
    title: "Frameworks & Tools",
    skills: [
      "React.js", 
      "Streamlit",
      "Hugging Face Transformers",
      "Git",
      "GitHub",
      "Pickle",
    ],
  },
  {
    title: "Databases",
    skills: [
      "SQL",
      "PostgreSQL",
      "Supabase",
      "MySQL",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-container">

        <p className="section-label">03 / TECHNICAL SKILLS</p>

        <h2 className="section-heading">
          Technologies I <span>work with.</span>
        </h2>

        <p className="skills-intro">
          A collection of technologies and tools I've used
          while developing machine learning applications
          and Python-based projects.
        </p>

        <div className="skills-grid">

          {skillCategories.map((category, index) => (
            <div className="skill-card" key={index}>

              <h3>{category.title}</h3>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;