import "../Style.css"
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Pravin Kawthale. All Rights Reserved.</p>
        <div className="footer-links">
          <a href="#Projects">Projects</a>
          <a href="#Skills">Skills</a>
          <a href="#Contact">Contact</a>
        </div>
        <div className="footer-socials">
          <a href="https://github.com/pravin-kavthale" target="_blank" rel="noreferrer">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/pravin-kawthale/" target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://www.instagram.com/pravin.__.k/" target="_blank" rel="noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="mailto:pravinkawthale2204@gmail.com">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
        <p className="created-by">Created by ❤️ Pravin</p>
      </div>
    </footer>
  );
}
