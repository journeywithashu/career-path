"use client";

import { use } from 'react';
import { companies } from '@/data/companies';
import Link from 'next/link';

export default function CompanyDetailPage({ params }) {
    const { id } = use(params);
    const company = companies.find(c => c.id === id);

    if (!company) {
        return <h1>Company Not Found</h1>;
    }

    return (
        <div className="company-detail-container">
            <Link href="/companies" className="back-link">← Back to Companies</Link>

            <header className="detail-header">
                <span className="detail-logo">{company.logo}</span>
                <div>
                    <h1 className="text-gradient">{company.name}</h1>
                    <p>{company.description}</p>
                </div>
            </header>

            <div className="detail-sections">
                <section className="glass-card">
                    <h2>Hiring Process</h2>
                    <div className="process-list">
                        {company.process.map((step, i) => (
                            <div key={i} className="process-item">
                                <div className="step-num">{i + 1}</div>
                                <div className="step-content">
                                    <h4>{step.step}</h4>
                                    <p>{step.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="glass-card">
                    <h2>Exam Syllabus</h2>
                    <div className="tag-cloud">
                        {company.syllabus.map(item => (
                            <span key={item} className="tag">{item}</span>
                        ))}
                    </div>
                </section>

                <section className="glass-card">
                    <h2>Eligibility Criteria</h2>
                    <p className="eligibility-text">{company.eligibility}</p>
                </section>
            </div>

            <style jsx>{`
        .company-detail-container {
          padding: calc(var(--nav-height) + 3rem) 2rem 5rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .back-link {
          display: inline-block;
          margin-bottom: 2rem;
          color: var(--text-secondary);
        }
        .detail-header {
          display: flex;
          gap: 2.5rem;
          align-items: center;
          margin-bottom: 4rem;
        }
        .detail-logo {
          font-size: 4rem;
          background: rgba(255, 255, 255, 0.05);
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 25px;
        }
        .detail-header h1 {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }
        .detail-header p {
          color: var(--text-secondary);
          font-size: 1.2rem;
          max-width: 600px;
        }

        .detail-sections {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        .detail-sections section {
          padding: 3rem;
        }
        .detail-sections h2 {
          font-size: 2rem;
          margin-bottom: 2.5rem;
          color: var(--text-primary);
        }

        .process-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .process-item {
          display: flex;
          gap: 1.5rem;
        }
        .step-num {
          width: 40px;
          height: 40px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          flex-shrink: 0;
        }
        .step-content h4 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .step-content p {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .tag-cloud {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .tag {
          padding: 0.8rem 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 100px;
          font-weight: 600;
          color: var(--primary-glow);
          border: 1px solid var(--card-border);
        }

        .eligibility-text {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.8;
        }

        @media (max-width: 768px) {
          .detail-header {
            flex-direction: column;
            text-align: center;
          }
          .detail-sections section {
            padding: 2rem;
          }
        }
      `}</style>
        </div>
    );
}
