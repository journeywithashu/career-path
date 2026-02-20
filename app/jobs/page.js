"use client";

import { useState } from 'react';
import { jobs } from '@/data/jobs';
import Link from 'next/link';

export default function JobsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('All');

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedType === 'All' || job.type === selectedType;
        return matchesSearch && matchesType;
    });

    return (
        <div className="jobs-container">
            <header className="jobs-header">
                <h1 className="text-gradient">Available Opportunities</h1>
                <p>Find your next career move from our curated list of top tech jobs.</p>

                <div className="search-bar glass">
                    <input
                        type="text"
                        placeholder="Search by role or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="filters">
                        {['All', 'Full-time', 'Contract', 'Remote'].map(type => (
                            <button
                                key={type}
                                className={selectedType === type ? 'active' : ''}
                                onClick={() => setSelectedType(type)}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <div className="jobs-grid">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => (
                        <div key={job.id} className="job-card glass-card">
                            <div className="job-card-header">
                                <span className="job-logo">{job.logo}</span>
                                <span className="job-posted">{job.posted}</span>
                            </div>
                            <h3>{job.title}</h3>
                            <p className="company-name">{job.company}</p>
                            <div className="job-details">
                                <span>📍 {job.location}</span>
                                <span>💰 {job.salary}</span>
                            </div>
                            <div className="job-tags">
                                {job.tags.map(tag => (
                                    <span key={tag} className="tag">{tag}</span>
                                ))}
                            </div>
                            <Link href={`/jobs/${job.id}`} className="view-btn">
                                View Details
                            </Link>
                        </div>
                    ))
                ) : (
                    <div className="no-results">
                        <p>No jobs found matching your criteria.</p>
                    </div>
                )}
            </div>

            <style jsx>{`
        .jobs-container {
          padding: calc(var(--nav-height) + 3rem) 2rem 5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .jobs-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .jobs-header h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .jobs-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }
        .search-bar {
          margin: 3rem auto 0;
          max-width: 800px;
          padding: 1.5rem;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .search-bar input {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--card-border);
          padding: 1rem 1.5rem;
          border-radius: 12px;
          color: white;
          font-size: 1rem;
          outline: none;
          transition: var(--transition-smooth);
        }
        .search-bar input:focus {
          border-color: var(--primary-glow);
          background: rgba(255, 255, 255, 0.1);
        }
        .filters {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .filters button {
          padding: 0.5rem 1.2rem;
          border-radius: 100px;
          border: 1px solid var(--card-border);
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
          transition: var(--transition-smooth);
        }
        .filters button.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
        .filters button:hover:not(.active) {
          border-color: var(--primary-glow);
          color: var(--text-primary);
        }

        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }
        .job-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
        }
        .job-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .job-logo {
          font-size: 2rem;
          background: rgba(255, 255, 255, 0.05);
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
        }
        .job-posted {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .job-card h3 {
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
        }
        .company-name {
          color: var(--primary-glow);
          font-weight: 600;
          margin-bottom: 1.5rem;
        }
        .job-details {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        .job-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }
        .tag {
          padding: 0.3rem 0.8rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 6px;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .view-btn {
          margin-top: auto;
          text-align: center;
          padding: 0.8rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--card-border);
          border-radius: 10px;
          font-weight: 600;
          transition: var(--transition-smooth);
        }
        .view-btn:hover {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
          transform: translateY(-2px);
        }
        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 5rem;
          color: var(--text-muted);
        }
      `}</style>
        </div>
    );
}
