import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            <img src="/logo.svg" alt="" className="logo" />
            <span className="brand-name">Evergreen Health</span>
          </div>
          <p className="muted">
            Patient-centered care, evidence-based practice, and community health.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer-links">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/resources">Resources</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="tel:+11234567890">+1 (123) 456-7890</a></li>
          </ul>
        </nav>
        <div>
          <p className="muted small">
            The information on this site is for educational purposes only and is not a substitute for professional medical advice. If you are experiencing a medical emergency, call your local emergency number.
          </p>
        </div>
      </div>
      <div className="subfooter">
        <div className="container small muted">
          © {year} Evergreen Health. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
