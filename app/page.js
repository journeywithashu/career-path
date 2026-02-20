"use client";

import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <span className="badge">Revolutionizing Career Prep</span>
          <h1 className="hero-title">
            Your Gateway to <br />
            <span className="text-gradient">Professional Excellence</span>
          </h1>
          <p className="hero-description">
            The ultimate platform to crack your dream job. Master DSA, practice aptitude,
            and stay ahead with real-time job listings from top tech companies.
          </p>
          <div className="hero-actions">
            <button className="btn-primary-large">Explore Jobs</button>
            <button className="btn-secondary-large">Start Preparing</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-card glass-card">
            <div className="card-header">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
            <div className="card-body">
              <div className="line long"></div>
              <div className="line mid"></div>
              <div className="line short"></div>
              <div className="line mid"></div>
            </div>
          </div>
          <div className="visual-orb"></div>
        </div>
      </section>

      <section className="features">
        <div className="feature-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card glass-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .home-container {
          padding-top: var(--nav-height);
          overflow: hidden;
        }
        .hero {
          min-height: 80vh;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          align-items: center;
          gap: 4rem;
          padding: 4rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
        }
        .badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: 100px;
          color: var(--primary-glow);
          font-weight: 600;
          font-size: 0.85rem;
          margin-bottom: 2rem;
          animation: slideDown 0.8s ease-out;
        }
        .hero-title {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          animation: slideUp 0.8s ease-out 0.2s both;
        }
        .hero-description {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2.5rem;
          max-width: 500px;
          animation: slideUp 0.8s ease-out 0.4s both;
        }
        .hero-actions {
          display: flex;
          gap: 1.5rem;
          animation: slideUp 0.8s ease-out 0.6s both;
        }
        .btn-primary-large {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1.1rem;
          box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4);
          transition: var(--transition-smooth);
        }
        .btn-primary-large:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 15px 30px -5px rgba(99, 102, 241, 0.6);
        }
        .btn-secondary-large {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--card-border);
          color: white;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: var(--transition-smooth);
        }
        .btn-secondary-large:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--primary-glow);
          transform: translateY(-3px);
        }

        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: fadeIn 1.5s ease-out 0.5s both;
        }
        .visual-card {
          width: 300px;
          height: 400px;
          padding: 2rem;
          position: relative;
          z-index: 2;
          animation: float 6s ease-in-out infinite;
          transform-style: preserve-3d;
          perspective: 1000px;
        }
        .visual-orb {
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, var(--primary), transparent 70%);
          filter: blur(60px);
          opacity: 0.3;
          z-index: 1;
          animation: pulse 4s ease-in-out infinite;
        }
        .card-header {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2.5rem;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--text-muted);
          animation: glowDot 2s infinite alternate;
        }
        .dot:nth-child(2) { animation-delay: 0.3s; }
        .dot:nth-child(3) { animation-delay: 0.6s; }

        .line {
          height: 12px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 100px;
          margin-bottom: 1.5rem;
          position: relative;
          overflow: hidden;
        }
        .line::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          animation: loading 2s infinite;
        }
        .line.long { width: 100%; }
        .line.mid { width: 70%; }
        .line.short { width: 40%; }

        /* Floating particles */
        .hero-visual::before, .hero-visual::after {
          content: '✨';
          position: absolute;
          font-size: 1.5rem;
          z-index: 3;
          animation: float 4s ease-in-out infinite alternate;
        }
        .hero-visual::before { top: 0; left: 0; animation-delay: 1s; }
        .hero-visual::after { bottom: 20%; right: 0; animation-delay: 2s; }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.2); opacity: 0.5; }
        }
        @keyframes loading {
          100% { left: 100%; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes glowDot {
          from { background: var(--text-muted); box-shadow: none; }
          to { background: var(--primary-glow); box-shadow: 0 0 10px var(--primary-glow); }
        }

        .features {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .feature-card {
          padding: 2.5rem;
          text-align: center;
        }
        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
        }
        .feature-card h3 {
          margin-bottom: 1rem;
          font-size: 1.4rem;
        }
        .feature-card p {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        @media (max-width: 968px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-actions {
            justify-content: center;
          }
          .feature-grid {
            grid-template-columns: 1fr;
          }
          .hero-title {
            font-size: 3rem;
          }
        }
      `}</style>
    </div>
  );
}

const features = [
  {
    title: "Job Portal",
    icon: "💼",
    description: "Access curated job listings from top tech companies and startups worldwide."
  },
  {
    title: "DSA Sheet",
    icon: "🧩",
    description: "Master Data Structures & Algorithms with our curated topic-wise practice sheets."
  },
  {
    title: "Company Prep",
    icon: "🏛️",
    description: "Understand hiring processes, exam patterns, and syllabus for your dream companies."
  }
];
