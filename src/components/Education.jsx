const education = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institute: "Shri S'ad Vidya Mandal Institute of Technology",
    university: "Gujarat Technological University",
    year: "Expected 2027",
    grade: "CGPA: 7.63 / 10",
  },
  {
    degree: "Diploma in Computer Engineering",
    institute: "K.J. Polytechnic, Bharuch",
    university: "Gujarat",
    year: "2024",
    grade: "CGPA: 7.98 / 10",
  },
  {
    degree: "Secondary School Certificate",
    institute: "Gujarat Board",
    university: "Bharuch, Gujarat",
    year: "2021",
    grade: "80.6%",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="section-container">

        <p className="section-label">02 / EDUCATION</p>

        <h2 className="section-heading">
          My academic <span>journey.</span>
        </h2>

        <div className="education-grid">

          {education.map((item, index) => (
            <div className="education-card" key={index}>

              <span className="education-year">
                {item.year}
              </span>

              <h3>{item.degree}</h3>

              <p className="education-institute">
                {item.institute}
              </p>

              <p className="education-university">
                {item.university}
              </p>

              <div className="education-grade">
                {item.grade}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;