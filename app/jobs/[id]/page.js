"use client";

import { use } from 'react';
import { jobs } from '@/data/jobs';
import Link from 'next/link';

export default function JobDetailPage({ params }) {
    const { id } = use(params);
    const job = jobs.find(j => j.id === parseInt(id));

    if (!job) {
        return (
            <div className="error-container">
                <h1>Job Not Found</h1>
                <Link href="/jobs">Back to Jobs</Link>
            </div>
        );
    }

    return (
        <div className="job-detail-container">
            <Link href="/jobs" className="back-link">← Back to Listings</Link>

            <div className="job-detail-content glass-card">
                <header className="detail-header">
                    <div className="header-info">
                        <span className="detail-logo">{job.logo}</span>
                        <div>
                            <h1>{job.title}</h1>
                            <p className="company-info">{job.company} • {job.location}</p>
                        </div>
                    </div>
                    <button className="apply-btn">Apply Now</button>
                </header>

                <div className="detail-grid">
                    <div className="main-info">
                        <section>
                            <h2>Description</h2>
                            <p>{job.description}</p>
                        </section>

                        <section>
                            <h2>Perks & Benefits</h2>
                            <ul className="perks-list">
                                {job.perks.map(perk => (
                                    <li key={perk}>✨ {perk}</li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    <aside className="side-info">
                        <div className="info-box glass">
                            <h3>Job Overview</h3>
                            <div className="info-item">
                                <span className="label">Salary Range</span>
                                <span className="value">{job.salary}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Job Type</span>
                                <span className="value">{job.type}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Date Posted</span>
                                <span className="value">{job.posted}</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <style jsx>{`
        .job-detail-container {
          padding: calc(var(--nav-height) + 3rem) 2rem 5rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .back-link {
          display: inline-block;
          margin-bottom: 2rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .back-link:hover {
          color: var(--primary-glow);
        }
        .job-detail-content {
          padding: 3rem;
        }
        .detail-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 4rem;
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 2.5rem;
        }
        .header-info {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .detail-logo {
          font-size: 3rem;
          background: rgba(255, 255, 255, 0.05);
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
        }
        .detail-header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .company-info {
          font-size: 1.1rem;
          color: var(--text-secondary);
        }
        .apply-btn {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          padding: 1rem 2.5rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.1rem;
          box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
        }
        .main-info h2 {
          font-size: 1.6rem;
          margin-bottom: 1.5rem;
          margin-top: 3rem;
        }
        .main-info h2:first-child {
          margin-top: 0;
        }
        .main-info p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1.1rem;
        }
        .perks-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .perks-list li {
          background: rgba(255, 255, 255, 0.03);
          padding: 1rem;
          border-radius: 10px;
          font-weight: 500;
        }

        .side-info .info-box {
          padding: 2rem;
          border-radius: 20px;
        }
        .info-box h3 {
          margin-bottom: 2rem;
          font-size: 1.3rem;
        }
        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .info-item:last-child {
          margin-bottom: 0;
        }
        .info-item .label {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .info-item .value {
          font-weight: 600;
          font-size: 1.05rem;
          color: var(--text-primary);
        }

        @media (max-width: 868px) {
          .detail-header {
            flex-direction: column;
            gap: 2rem;
          }
          .detail-grid {
            grid-template-columns: 1fr;
          }
          .apply-btn {
            width: 100%;
          }
        }
      `}</style>
        </div>
    );
}
