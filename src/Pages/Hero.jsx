import "../Style.css"

export default function Hero(){

    return(
    <section className="hero" id="Hero">
      <div className="hero-content">
  <h1>
    Hi, I'm <span>Pravin</span>
  </h1>
  <h2>
    Python Developer | AI & Data Science Student
    <p><b>Experienced in building full-stack applications, implementing machine learning solutions, and solving complex algorithmic problems.  </b></p>
  </h2>

  <div className="hero-buttons">
  {/* View Resume - Opens in a new tab */}
  <a href="/Pravin_Pradip_Kawthale.pdf" target="_blank" rel="noreferrer">
    <button className="btn-primary">View Resume</button>
  </a>

  {/* Download Resume */}
  <a href="/Pravin_Pradip_Kawthale.pdf" download="Pravin_Pradip_Kawthale.pdf">
    <button className="btn-secondary">Download Resume</button>
  </a>
</div>



  {/* Extra Social + Tech Section */}
<div className="hero-extra">

  {/* Connect Section */}
  <div className="available">
    <p>Connect</p>
    <div className="icons">
      <a 
        href="https://www.linkedin.com/in/pravin-kawthale/" 
        target="_blank" 
        rel="noreferrer"
        title="LinkedIn"
      >
        <i className="fab fa-linkedin"></i>
      </a>

      <a 
        href="https://github.com/pravin-kavthale" 
        target="_blank" 
        rel="noreferrer"
        title="GitHub"
      >
        <i className="fab fa-github"></i>
      </a>

      <a 
        href="mailto:your-email@example.com"
        title="Email"
      >
        <i className="fas fa-envelope"></i>
      </a>
    </div>
    <p className="connect-text">
      Open to internships, collaborations, and backend-focused roles.
    </p>
  </div>

  {/* Currently Building */}
  <div className="working">
    <p>Currently Building</p>
    <div className="icons">
      <i className="fab fa-python" title="Python"></i>
      <i className="fas fa-server" title="Django Backend"></i>
      <i className="fab fa-react" title="React"></i>
      <i className="fas fa-database" title="SQL & Databases"></i>
      <i className="fas fa-brain" title="AI / Machine Learning"></i>
    </div>
    <p className="working-text">
      Developing full-stack applications with Django and React, focusing on SQL-driven backend systems and integrating AI/ML features.
    </p>
  </div>

</div>
</div>


      <div className="hero-image">
  <img 
    src="/pravin.png" 
    alt="Pravin Kawthale Profile" 
    className="profile-photo"
  />
</div>

    </section>
    )
}