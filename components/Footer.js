"use client";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-info">
                    <h3 className="text-gradient">CareerPath</h3>
                    <p>Your journey to success begins here. Master DSA, crack interviews, and find your dream job.</p>
                </div>
                <div className="footer-links">
                    <div>
                        <h4>Resources</h4>
                        <ul>
                            <li>Jobs</li>
                            <li>Preparation</li>
                            <li>DSA Sheet</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Company</h4>
                        <ul>
                            <li>About</li>
                            <li>Contact</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} CareerPath. All rights reserved.</p>
            </div>
            <style jsx>{`
        .footer {
          margin-top: 5rem;
          padding: 4rem 2rem 2rem;
          background: rgba(0, 0, 0, 0.3);
          border-top: 1px solid var(--card-border);
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
        }
        .footer-info p {
          color: var(--text-secondary);
          margin-top: 1rem;
          max-width: 400px;
          line-height: 1.6;
        }
        .footer-links {
          display: flex;
          gap: 4rem;
        }
        .footer-links h4 {
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }
        .footer-links ul {
          list-style: none;
        }
        .footer-links li {
          color: var(--text-secondary);
          margin-bottom: 0.8rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .footer-links li:hover {
          color: var(--primary-glow);
        }
        .footer-bottom {
          max-width: 1200px;
          margin: 3rem auto 0;
          padding-top: 2rem;
          border-top: 1px solid var(--card-border);
          text-align: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }
      `}</style>
        </footer>
    );
}
