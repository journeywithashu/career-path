"use client";

import { prepCategories } from '@/data/prep';
import Link from 'next/link';

export default function PrepDashboard() {
    return (
        <div className="prep-container">
            <header className="prep-header">
                <h1 className="text-gradient">Preparation Hub</h1>
                <p>Everything you need to crack your next technical interview.</p>
            </header>

            <div className="prep-grid">
                {prepCategories.map(cat => (
                    <div key={cat.id} className="prep-card glass-card">
                        <div className="prep-icon">{cat.icon}</div>
                        <h3>{cat.title}</h3>
                        <p>{cat.description}</p>
                        <div className="prep-topics">
                            {cat.topics.map(topic => (
                                <div key={topic.id} className="topic-item">
                                    <span>{topic.title}</span>
                                    {topic.problems && <span className="count">{topic.problems} Qs</span>}
                                    {topic.notes && <span className="count">Notes</span>}
                                </div>
                            ))}
                        </div>
                        <Link href={`/prep/${cat.id}`} className="explore-btn">
                            Start Learning
                        </Link>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .prep-container {
          padding: calc(var(--nav-height) + 3rem) 2rem 5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .prep-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        .prep-header h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .prep-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }
        .prep-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
        }
        .prep-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
        }
        .prep-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }
        .prep-card h3 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
        }
        .prep-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
        }
        .prep-topics {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          margin-bottom: 2.5rem;
        }
        .topic-item {
          display: flex;
          justify-content: space-between;
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 500;
        }
        .count {
          color: var(--primary-glow);
          font-size: 0.85rem;
        }
        .explore-btn {
          margin-top: auto;
          text-align: center;
          padding: 1rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          border-radius: 12px;
          font-weight: 700;
          box-shadow: 0 10px 15px -5px rgba(99, 102, 241, 0.3);
        }
      `}</style>
        </div>
    );
}
