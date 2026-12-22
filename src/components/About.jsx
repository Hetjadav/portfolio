function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-container">

        <p className="section-label">01 / ABOUT ME</p>

        <h2 className="section-heading">
          Turning ideas into
          <span> intelligent solutions.</span>
        </h2>

        <div className="about-grid">

          <div className="about-description">
            <p>
              Hello! I'm <strong>Het Jadav</strong>, a Computer
              Science and Engineering undergraduate from
              Bharuch, Gujarat, India.
            </p>

            <p>
              My interests lie in Artificial Intelligence,
              Machine Learning, Natural Language Processing,
              and Python development.
            </p>

            <p>
              I enjoy building practical applications that
              combine machine learning models with interactive
              web interfaces.
            </p>

            <p>
              I've worked with Transformer-based document
              summarization, predictive modeling, data
              preprocessing, and Streamlit applications.
            </p>
          </div>

          <div className="about-info">

            <div className="info-card">
              <span>Location</span>
              <h3>Bharuch, Gujarat</h3>
            </div>

            <div className="info-card">
              <span>Primary Focus</span>
              <h3>AI / Machine Learning</h3>
            </div>

            <div className="info-card">
              <span>Development</span>
              <h3>Python & Streamlit</h3>
            </div>

            <div className="info-card">
              <span>Graduation</span>
              <h3>Expected 2027</h3>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;