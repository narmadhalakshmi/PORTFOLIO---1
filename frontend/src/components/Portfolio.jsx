import React from 'react';
import ContactForm from './ContactForm';
import './Portfolio.css';

const Portfolio = () => {
    return (
        <div className="portfolio-container">
            <div className="portfolio-content">
                {/* Left Side - Portfolio Information */}
                <div className="portfolio-info">
                    <div className="profile-section">
                        <div className="profile-avatar">
                            <div className="avatar-circle">M</div>
                            <div className="status-indicator"></div>
                        </div>
                        <h1 className="name">Monika</h1>
                        <p className="tagline">Computer Science Student</p>
                    </div>

                    <div className="info-cards">
                        <div className="info-card">
                            <div className="card-icon">🎓</div>
                            <div className="card-content">
                                <h3>Education</h3>
                                <p>3rd Year B.Tech</p>
                                <p className="highlight">KLU University</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="card-icon">💻</div>
                            <div className="card-content">
                                <h3>Focus Areas</h3>
                                <p>Full Stack Development</p>
                                <p className="highlight">React | Spring Boot | MySQL</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="card-icon">🚀</div>
                            <div className="card-content">
                                <h3>Current Status</h3>
                                <p>Building Modern Web Apps</p>
                                <p className="highlight">Open to Opportunities</p>
                            </div>
                        </div>
                    </div>

                    <div className="skills-section">
                        <h3 className="section-title">Tech Stack</h3>
                        <div className="skills-grid">
                            <span className="skill-tag">React</span>
                            <span className="skill-tag">Java</span>
                            <span className="skill-tag">Spring Boot</span>
                            <span className="skill-tag">MySQL</span>
                            <span className="skill-tag">Docker</span>
                            <span className="skill-tag">REST APIs</span>
                            <span className="skill-tag">JavaScript</span>
                            <span className="skill-tag">CSS3</span>
                        </div>
                    </div>
                </div>

                {/* Right Side - Contact Form */}
                <div className="contact-section">
                    <ContactForm />
                </div>
            </div>

            {/* Decorative elements */}
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>
            <div className="floating-shape shape-3"></div>
        </div>
    );
};

export default Portfolio;
