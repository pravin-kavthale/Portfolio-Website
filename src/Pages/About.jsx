import "../Style.css";


export default function About() {
  return (
    <section className="about" id="About">
      <h2>About <span>Me</span></h2>
      <p className="about-intro">
        I’m Pravin Kawthale, an AI & Data Science student at Savitri Bai Phule Pune University,
        with a focus on building scalable web applications and data-driven solutions. I work across the full stack and have a strong interest in applying machine learning and backend systems to solve real-world problems.
      </p>

      <div className="about-row">
        {/* Education */}
        <div className="about-card">
          <div className="about-icon">🎓</div>
          <h3>Education</h3>
          <div className="edu-item">
    <h3>B.Tech in AI & Data Science</h3>
    <p>Savitribai Phule Pune University | 2023 – 2026</p>
    <p><strong>CGPA:</strong> 8.9</p>
        </div>

        <div className="edu-item">
          <h3>Diploma in Computer Engineering</h3>
          <p>Government Polytechnic, Pune | 2020 – 2023</p>
          <p><strong>Percentage:</strong> 79.80%</p>
        </div>

        <div className="edu-item">
          <h3>Shyamlal Memorial High School, Udgir</h3>
          <p>2014 – 2020</p>
          <p><strong>Percentage:</strong> 95.80%</p>
        </div>
        </div>

        {/* Internship */}
        <div className="about-card">
          <div className="about-icon">💼</div>
          <h3>Internship</h3>
          <p>
            <strong>Full-Stack Intern</strong> – TechReady IT Solutions (2025)<br /><br />
            Built and optimized frontend components for a Library Management System using HTML, CSS, and JavaScript. Developed interactive features such as search and dynamic data display, improving usability and reducing manual effort in managing records.
          </p>
        </div>

        {/* Achievements */}
        <div className="about-card">
          <div className="about-icon">🏆</div>
          <h3>Achievements</h3>
          <p>
            Participated in <strong>Decodex 2026 Hackathon (NLDSynapse)</strong>, gaining hands-on experience in problem-solving, teamwork, and rapid prototyping under competitive conditions.
          </p>
              
          <p>
            Completed an <strong>Advanced AI & Green Skills course</strong>, focusing on sustainable technologies and applied AI concepts.
          </p>
        </div>
      </div>
    </section>
  );
}
