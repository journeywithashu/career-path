"use client";

import { useState, useEffect } from 'react';
import { dsaSheet } from '@/data/dsa';

export default function DSASheetPage() {
    const [completed, setCompleted] = useState({});

    useEffect(() => {
        const saved = localStorage.getItem('dsa-progress');
        if (saved) setCompleted(JSON.parse(saved));
    }, []);

    const toggleComplete = (id) => {
        const newCompleted = { ...completed, [id]: !completed[id] };
        setCompleted(newCompleted);
        localStorage.setItem('dsa-progress', JSON.stringify(newCompleted));
    };

    const totalProblems = dsaSheet.reduce((acc, topic) => acc + topic.problems.length, 0);
    const completedCount = Object.values(completed).filter(Boolean).length;
    const progressPercent = Math.round((completedCount / totalProblems) * 100);

    return (
        <div className="dsa-container">
            <header className="dsa-header">
                <h1 className="text-gradient">Ultimate DSA Sheet</h1>
                <p>Master Data Structures and Algorithms with this curated list of essential problems.</p>

                <div className="progress-section glass">
                    <div className="progress-info">
                        <span>Overall Progress</span>
                        <span>{completedCount} / {totalProblems} Completed ({progressPercent}%)</span>
                    </div>
                    <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                    </div>
                </div>
            </header>

            <div className="dsa-topics">
                {dsaSheet.map((topic, i) => (
                    <div key={i} className="topic-group glass-card">
                        <h2>{topic.topic}</h2>
                        <div className="problem-list">
                            {topic.problems.map(prob => (
                                <div key={prob.id} className={`problem-item ${completed[prob.id] ? 'completed' : ''}`}>
                                    <div className="prob-info">
                                        <input
                                            type="checkbox"
                                            checked={!!completed[prob.id]}
                                            onChange={() => toggleComplete(prob.id)}
                                        />
                                        <span className="prob-title">{prob.title}</span>
                                        <span className={`difficulty ${prob.difficulty.toLowerCase()}`}>
                                            {prob.difficulty}
                                        </span>
                                    </div>
                                    <a href={prob.link} target="_blank" rel="noopener noreferrer" className="practice-link">
                                        Practice ↗
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .dsa-container {
          padding: calc(var(--nav-height) + 3rem) 2rem 5rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .dsa-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .dsa-header h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .progress-section {
          margin: 3rem auto 0;
          max-width: 600px;
          padding: 2rem;
          border-radius: 20px;
        }
        .progress-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          font-weight: 600;
          font-size: 0.95rem;
        }
        .progress-bar-bg {
          height: 12px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 100px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          transition: width 0.5s ease-out;
          box-shadow: 0 0 15px var(--primary-glow);
        }

        .dsa-topics {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        .topic-group {
          padding: 2.5rem;
        }
        .topic-group h2 {
          margin-bottom: 2rem;
          font-size: 1.8rem;
          border-left: 5px solid var(--primary);
          padding-left: 1.5rem;
        }
        .problem-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .problem-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--card-border);
          border-radius: 12px;
          transition: var(--transition-smooth);
        }
        .problem-item:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--primary-glow);
        }
        .problem-item.completed {
          opacity: 0.7;
          background: rgba(99, 102, 241, 0.05);
        }
        .prob-info {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .prob-info input {
          width: 20px;
          height: 20px;
          cursor: pointer;
          accent-color: var(--primary);
        }
        .prob-title {
          font-size: 1.1rem;
          font-weight: 500;
        }
        .difficulty {
          font-size: 0.75rem;
          padding: 0.3rem 0.7rem;
          border-radius: 6px;
          text-transform: uppercase;
          font-weight: 700;
        }
        .difficulty.easy { color: #10b981; background: rgba(16, 185, 129, 0.1); }
        .difficulty.medium { color: #f59e0b; background: rgba(245, 158, 11, 0.1); }
        .difficulty.hard { color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        
        .practice-link {
          color: var(--primary-glow);
          font-weight: 600;
          font-size: 0.95rem;
        }
        .practice-link:hover {
          text-decoration: underline;
        }
      `}</style>
        </div>
    );
}
