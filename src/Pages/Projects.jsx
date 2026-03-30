export default function Projects() {
  return (
    <>
      <style>{`
        .projects {
          padding: 80px 20px;
          background: #0f172a;
          color: #e2e8f0;
          text-align: center;
        }

        .projects h2 {
          font-size: 36px;
          margin-bottom: 10px;
        }

        .projects span {
          color: #38bdf8;
        }

        .projects p {
          color: #94a3b8;
          margin-bottom: 50px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 28px;
        }

        .project-card {
          background: #1e293b;
          border-radius: 16px;
          padding: 25px;
          text-align: left;
          border: 1px solid rgba(255,255,255,0.05);

          display: flex;
          flex-direction: column;
          justify-content: space-between;

          min-height: 320px; /* increased vertical size */
          transition: all 0.25s ease;
        }

        .project-card:hover {
          transform: translateY(-8px);
          border-color: #38bdf8;
          box-shadow: 0 12px 35px rgba(0,0,0,0.45);
        }

        .project-content h3 {
          margin-bottom: 12px;
          font-size: 20px;
          color: #f1f5f9;
        }

        .project-content p {
          font-size: 14px;
          color: #94a3b8;
          line-height: 1.6;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 18px 0;
        }

        .project-tags span {
          background: rgba(56,189,248,0.15);
          color: #38bdf8;
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 12px;
        }

        .project-links {
          display: flex;
          gap: 12px;
          margin-top: auto;
        }

        .btn-demo,
        .btn-github {
          padding: 8px 18px;
          border-radius: 6px;
          font-size: 14px;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .btn-demo {
          background: #38bdf8;
          color: #0f172a;
        }

        .btn-demo:hover {
          background: #0ea5e9;
        }

        .btn-github {
          border: 1px solid #475569;
          color: #e2e8f0;
        }

        .btn-github:hover {
          background: #e2e8f0;
          color: #0f172a;
        }
      `}</style>

      <section className="projects" id="Projects">
        <h2>Featured <span>Projects</span></h2>
        <p>
          Backend-heavy, data-focused projects showcasing system design, SQL expertise, and real-world engineering.
        </p>

        <div className="projects-grid">

          <div className="project-card">
            <div className="project-content">
              <h3>EventHub</h3>
              <p>
                Scalable event management platform using PostgreSQL with integrated ML-based insights and structured APIs.
              </p>
              <div className="project-tags">
                <span>Django</span><span>React</span><span>PostgreSQL</span><span>ML</span>
              </div>
            </div>
            <div className="project-links">
              <a href="https://eventhub-lt3v.onrender.com" className="btn-demo">View</a>
              <a href="https://github.com/pravin-kavthale/EventHub" className="btn-github">Code</a>
            </div>
          </div>
          
          <div className="project-card">
            <div className="project-content">
              <h3>TaskLedger</h3>
              <p>
                Role-based task management system with Django REST APIs, JWT authentication, and data visualization dashboards.
              </p>
              <div className="project-tags">
                <span>Python</span><span>Django</span><span>React</span><span>SQL</span><span>JWT</span><span>Visualization</span>
              </div>
            </div>
            <div className="project-links">
              <a href="#" className="btn-demo">View</a>
              <a href="https://github.com/pravin-kavthale/TaskLedger-Workforce-Performance-Task-Analytics-Platform" className="btn-github">Code</a>
            </div>
          </div>

          

          <div className="project-card">
            <div className="project-content">
              <h3>Valley 360 Smart Parking</h3>
              <p>
                Smart parking backend system with JWT-based authentication, real-time slot allocation, and efficient database operations.
              </p>
              <div className="project-tags">
                <span>Python</span><span>Django</span><span>SQL</span><span>JWT</span>
              </div>
            </div>
            <div className="project-links">
              <a href="#" className="btn-demo">View</a>
              <a href="https://github.com/pravin-kavthale/Valley-360-Smart-Parking-System" className="btn-github">Code</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-content">
              <h3>SQL Data Warehouse & ETL</h3>
              <p>
                Designed ETL pipelines and data models for structured storage, transformation, and efficient analytical querying.
              </p>
              <div className="project-tags">
                <span>SQL</span><span>ETL</span><span>Data Engineering</span>
              </div>
            </div>
            <div className="project-links">
              <a href="#" className="btn-demo">View</a>
              <a href="https://github.com/pravin-kavthale/Multi-User-Chat-Application" className="btn-github">Code</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-content">
              <h3>Multi-User Chat App</h3>
              <p>
                Socket-based real-time chat application with multi-user handling and session management.
              </p>
              <div className="project-tags">
                <span>Python</span><span>Sockets</span>
              </div>
            </div>
            <div className="project-links">
              <a href="#" className="btn-demo">View</a>
              <a href="https://github.com/pravin-kavthale/SQL-Data-Warehouse-Project" className="btn-github">Code</a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}