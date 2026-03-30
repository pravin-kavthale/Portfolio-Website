import "../Style.css"

export default function Skills() {
  return (
    <section className="skills" id="Skills">
      <h2>
        Technical <span>Skills</span>
      </h2>
      <p>
        Focused on backend development, database systems, and data-driven application design.
      </p>

      <div className="skills-grid">

        {/* Core Stack */}
        <div className="skill-card">
          <h3>Core Stack</h3>
          <div className="skill-tags">
            <span>Python</span>
            <span>Django</span>
            <span>React.js</span>
            <span>SQL</span>
          </div>
        </div>

        {/* Backend Development */}
        <div className="skill-card">
          <h3>Backend Development</h3>
          <div className="skill-tags">
            <span>Django REST Framework</span>
            <span>REST APIs</span>
            <span>JWT Authentication</span>
            <span>System Design (Basic)</span>
          </div>
        </div>

        {/* Database & Data Engineering */}
        <div className="skill-card">
          <h3>Database & Data Engineering</h3>
          <div className="skill-tags">
            <span>SQL (Advanced)</span>
            <span>Database Design</span>
            <span>Data Modeling</span>
            <span>ETL Pipelines (Basics)</span>
            <span>Data Cleaning & Transformation</span>
          </div>
        </div>

        {/* AI & Machine Learning */}
        <div className="skill-card">
          <h3>AI & Machine Learning</h3>
          <div className="skill-tags">
            <span>Machine Learning</span>
            <span>Data Analysis</span>
            <span>Model Building</span>
          </div>
        </div>

        {/* Frontend */}
        <div className="skill-card">
          <h3>Frontend</h3>
          <div className="skill-tags">
            <span>React.js</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Bootstrap</span>
          </div>
        </div>

        {/* Tools */}
        <div className="skill-card">
          <h3>Tools</h3>
          <div className="skill-tags">
            <span>Git</span>
            <span>GitHub</span>
            <span>Postman</span>
            <span>Figma</span>
            <span>VS Code</span>
          </div>
        </div>

      </div>
    </section>
  );
}