import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <h2>Shankar.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#internship">Internship</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="hero">

        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Shankar Prasad Dutta</span>
          </h1>

          <h2>Computer Science Engineering Student</h2>

          <p>
            I am a B.Tech CSE student at Dhemaji Engineering College,
            passionate about software development, Artificial
            Intelligence and building practical projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View My Projects
            </a>

            <a href="#contact" className="btn secondary">
              Contact Me
            </a>

            <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                >
                View Resume
                
            </a>
          </div>
        </div>

        <div className="hero-card">
          <h2>Developer</h2>
          <p>Learning • Building • Growing</p>
          <h1>&lt;/&gt;</h1>
        </div>

      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am pursuing B.Tech in Computer Science and Engineering
          at Dhemaji Engineering College. I enjoy programming,
          problem-solving and exploring emerging technologies.
          My goal is to develop useful software applications
          and continuously improve my technical skills.
        </p>
      </section>

      {/* Education Section */}
<section id="education" className="section">
  <h2>My Education</h2>

  <div className="project-grid">

    <div className="project-card">
      <h3>Dhemaji Engineering College</h3>
      <p>B.Tech in Computer Science and Engineering</p>
      <p>5th Semester | 2024 - Present</p>
    </div>

    <div className="project-card">
      <h3>Ghilamara Higher Secondary School</h3>
      <p>Higher Secondary Education</p>
      <p>2023</p>
    </div>

    <div className="project-card">
      <h3>Sankardev Shisu Niketan</h3>
      <p>HSLC</p>
      <p>2021</p>
    </div>

  </div>
</section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>Technical Skills</h2>

        <div className="skills-grid">
          {['C', 'C++', 'Python', 'Java', 'JavaScript', 'MySQL',
            'HTML', 'CSS', 'React'].map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
          ))}
        </div>
      </section>

      {/* Internship Section */}
<section id="internship" className="section">
  <h2>Internship Experience</h2>

  <div className="project-grid">

    <div className="project-card">
      <h3>IIT Guwahati</h3>

      <span>Summer Internship 2026</span>

      <p>
        Worked on Machine Translation System for the
        Legal Domain.
      </p>

      <p>
        Learned Natural Language Processing (NLP),
        Transformers and Hugging Face libraries.
      </p>

      <p>
        Worked on parallel corpus mining from PDF
        documents for English-Assamese translation.
      </p>
    </div>

  </div>
</section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="project-grid">

          <div className="project-card">
            <h3>Smart Hostel Complaint Management System</h3>
            <p>
              A web-based platform for students to submit
              complaints and track their resolution status.
            </p>
            <span>2026</span>
          </div>

          <div className="project-card">
            <h3>Attendance Management System</h3>
            <p>
              A C++ application using file handling to manage
              student records, attendance and reports.
            </p>
            <span>2025</span>
          </div>

          <div className="project-card">
            <h3>Machine Translation System</h3>
            <p>
              English-Assamese parallel corpus processing
              and Machine Translation project.
            </p>
            <span>IIT Guwahati Internship 2026</span>
          </div>

        </div>
      </section>

      {/* Contact Section */}
<section id="contact" className="section">
  <h2>Contact Me</h2>

  <p>
    Interested in working together? Let's connect!
  </p>

  <div className="contact-links">

    <a
      href="mailto:shankarprasad3777@gmail.com"
      className="btn"
    >
      Email Me
    </a>

    <a
      href="https://github.com/shankarprasad-pixel"
      target="_blank"
      rel="noopener noreferrer"
      className="btn secondary"
    >
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/shankar-prasad-dutta-a0068032b"
      target="_blank"
      rel="noopener noreferrer"
      className="btn secondary"
    >
      LinkedIn
     </a>

  </div>
</section>

  </div>
      
  )
}

export default App
