"use client";

import { use } from 'react';
import { prepCategories, topicContent } from '@/data/prep';
import Link from 'next/link';

export default function CategoryPage({ params }) {
    const { category } = use(params);
    const catData = prepCategories.find(c => c.id === category);

    if (!catData) {
        return <h1>Category Not Found</h1>;
    }

    return (
        <div className="category-container">
            <Link href="/prep" className="back-link">← Back to Dashboard</Link>

            <header className="category-header">
                <span className="cat-icon">{catData.icon}</span>
                <div>
                    <h1>{catData.title}</h1>
                    <p>{catData.description}</p>
                </div>
            </header>

            <div className="topics-grid">
                {catData.topics.map(topic => {
                    const content = topicContent[topic.id];
                    return (
                        <div key={topic.id} className="topic-detail-card glass-card">
                            <h3>{topic.title}</h3>
                            {content ? (
                                <div className="content-preview">
                                    {content.notes && (
                                        <div className="section">
                                            <h4>Notes</h4>
                                            <p>{content.notes}</p>
                                        </div>
                                    )}
                                    {content.questions && (
                                        <div className="section">
                                            <h4>Practice Questions</h4>
                                            <ul className="question-list">
                                                {content.questions.map((q, i) => (
                                                    <li key={i}>
                                                        <strong>Q: {q.q}</strong>
                                                        <p>Ans: {q.a}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <p className="placeholder">Content coming soon...</p>
                            )}
                        </div>
                    );
                })}
            </div>

            <style jsx>{`
        .category-container {
          padding: calc(var(--nav-height) + 3rem) 2rem 5rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .back-link {
          display: inline-block;
          margin-bottom: 2rem;
          color: var(--text-secondary);
        }
        .category-header {
          display: flex;
          gap: 2rem;
          align-items: center;
          margin-bottom: 4rem;
        }
        .cat-icon {
          font-size: 3.5rem;
          background: rgba(255, 255, 255, 0.05);
          width: 90px;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
        }
        .category-header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .category-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }
        
        .topics-grid {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .topic-detail-card {
          padding: 2.5rem;
        }
        .topic-detail-card h3 {
          font-size: 1.6rem;
          margin-bottom: 2rem;
          color: var(--primary-glow);
        }
        .section {
          margin-bottom: 2rem;
        }
        .section h4 {
          margin-bottom: 1rem;
          color: var(--text-primary);
        }
        .section p {
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .question-list {
          list-style: none;
        }
        .question-list li {
          margin-bottom: 1.5rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
        }
        .question-list strong {
          display: block;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }
        .placeholder {
          color: var(--text-muted);
          font-style: italic;
        }
      `}</style>
        </div>
    );
}
