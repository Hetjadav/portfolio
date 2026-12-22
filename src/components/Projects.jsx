const projects = [
  {
    number: "01",
    title: "AI Document Summarizer",
    category: "Natural Language Processing",
    year: "2025",

    description:
      "An AI-powered document summarization application using a pretrained T5-Base Transformer model. Supports PDF, DOCX, TXT, and pasted text, with PostgreSQL-backed user management.",

    technologies: [
      "Python",
      "Streamlit",
      "T5-Base",
      "PyTorch",
      "Hugging Face",
      "PostgreSQL",
    ],

    features: [
      "Abstractive document summarization",
      "Transformer-based inference",
      "Multiple document formats",
      "PostgreSQL-backed trial limits",
    ],

    live:
      "https://ai-document-summarizer-3r6jidaz9gjwowp9x3qwzj.streamlit.app/",
  },

  {
    number: "02",
    title: "Screentime Multimedia",
    category: "Machine Learning",
    year: "2026",

    description:
      "An interactive machine learning application for analyzing user behavioral datasets, visualizing screen-time trends, and generating predictions using Scikit-learn models.",

    technologies: [
      "Python",
      "Streamlit",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Pickle",
    ],

    features: [
      "Data cleaning and preprocessing",
      "Behavioral data analysis",
      "Interactive visualizations",
      "Real-time model predictions",
    ],

    live: "https://smmapp.streamlit.app/",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-container">

        <p className="section-label">05 / PROJECTS</p>

        <h2 className="section-heading">
          Things I've <span>built.</span>
        </h2>

        <p className="projects-intro">
          A selection of practical applications combining
          machine learning, natural language processing,
          and modern web technologies.
        </p>

        <div className="projects-grid">

          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-year">
                  {project.year}
                </span>
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <h4>Key Features</h4>

              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-btn"
                >
                  View Live Project ↗
                </a>
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;