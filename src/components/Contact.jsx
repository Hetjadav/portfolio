import "./Contact.css";

const contacts = [
  {
    title: "Email",
    value: "jadavhet38@gmail.com",
    icon: "✉",
    href: "mailto:jadavhet38@gmail.com",
  },
  {
    title: "GitHub",
    value: "github.com/Hetjadav",
    icon: "⌘",
    href: "https://github.com/Hetjadav",
  },
  {
    title: "Location",
    value: "Bharuch, Gujarat, India",
    icon: "⌖",
    href: null,
  },
];

function Contact() {
  return (
    <section className="het-contact" id="contact">
      <div className="het-contact-container">

        {/* HEADER */}

        <div className="het-contact-header">
          <p className="het-contact-label">
            06 / CONTACT
          </p>

          <h2>
            Let's <span>connect.</span>
          </h2>

          <p className="het-contact-description">
            Interested in AI/ML projects, Python development,
            or professional opportunities?
            Feel free to reach out.
          </p>
        </div>

        {/* CONTACT CARDS */}

        <div className="het-contact-grid">

          {contacts.map((contact) => {
            const content = (
              <>
                <div className="het-contact-icon">
                  {contact.icon}
                </div>

                <span className="het-contact-type">
                  {contact.title}
                </span>

                <h3>{contact.value}</h3>

                {contact.href && (
                  <span className="het-contact-arrow">
                    ↗
                  </span>
                )}
              </>
            );

            return contact.href ? (
              <a
                key={contact.title}
                href={contact.href}
                className="het-contact-card"
                target={
                  contact.href.startsWith("https")
                    ? "_blank"
                    : undefined
                }
                rel={
                  contact.href.startsWith("https")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {content}
              </a>
            ) : (
              <div
                key={contact.title}
                className="het-contact-card"
              >
                {content}
              </div>
            );
          })}

        </div>

        {/* RESUME SECTION */}

        <div className="het-resume-box">

          <div className="het-resume-content">
            <h3>Explore my experience</h3>

            <p>
              View or download my resume to learn more about
              my education, projects, and technical experience.
            </p>
          </div>

          <div className="het-resume-actions">

            <a
              href="/Jadav%20Het%20CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="het-resume-view"
            >
              View Resume ↗
            </a>

            <a
              href="/Jadav%20Het%20CV.pdf"
              download="Het_Jadav_Resume.pdf"
              className="het-resume-download"
            >
              Download CV ↓
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;