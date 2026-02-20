"use client";

import { companies } from '@/data/companies';
import Link from 'next/link';

export default function CompaniesPage() {
    return (
        <div className="companies-container">
            <header className="companies-header">
                <h1 className="text-gradient">Company Insights</h1>
                <p>Prepare specifically for your dream company with detailed process insights.</p>
            </header>

            <div className="companies-grid">
                {companies.map(company => (
                    <Link href={`/companies/${company.id}`} key={company.id} className="company-card glass-card">
                        <div className="company-logo">{company.logo}</div>
                        <h3>{company.name}</h3>
                        <p>{company.description}</p>
                        <div className="company-meta">
                            <span>Hiring Process</span>
                            <span>Syllabus</span>
                        </div>
                    </Link>
                ))}
            </div>

            <style jsx>{`
        .companies-container {
          padding: calc(var(--nav-height) + 3rem) 2rem 5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .companies-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        .companies-header h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .companies-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }
        .companies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2.5rem;
        }
        .company-card {
          padding: 2.5rem;
          text-align: center;
          display: block;
        }
        .company-logo {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
        }
        .company-card h3 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
        }
        .company-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
          height: 4.8rem;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }
        .company-meta {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }
        .company-meta span {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--primary-glow);
          background: rgba(99, 102, 241, 0.1);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
        }
      `}</style>
        </div>
    );
}
