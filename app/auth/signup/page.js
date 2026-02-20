"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock signup logic
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        window.dispatchEvent(new Event('storage')); // Notify Navbar
        router.push('/');
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass-card">
                <h1 className="text-gradient">Create Account</h1>
                <p className="auth-subtitle">Join thousands of job seekers today</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary-form">Sign Up</button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link href="/auth/signin">Sign In</Link>
                </p>
            </div>

            <style jsx>{`
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: radial-gradient(circle at center, rgba(99, 102, 241, 0.1), transparent);
        }
        .auth-card {
          width: 100%;
          max-width: 450px;
          padding: 3rem;
          text-align: center;
          animation: slideUp 0.8s ease-out;
        }
        .auth-subtitle {
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
        }
        .auth-form {
          text-align: left;
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .form-group input {
          width: 100%;
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--card-border);
          border-radius: 10px;
          color: white;
          outline: none;
          transition: var(--transition-smooth);
        }
        .form-group input:focus {
          border-color: var(--primary-glow);
          background: rgba(255, 255, 255, 0.1);
        }
        .btn-primary-form {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1rem;
          margin-top: 1rem;
          box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4);
          transition: var(--transition-smooth);
        }
        .btn-primary-form:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 25px -5px rgba(99, 102, 241, 0.6);
        }
        .auth-footer {
          margin-top: 2rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
        .auth-footer a {
          color: var(--primary-glow);
          font-weight: 600;
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}
