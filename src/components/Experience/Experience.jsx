import React from 'react';
import './Experience.css';
import { experienceData } from '../../data/experienceData';

const Experience = () => {
    return (
        <section id="experience" className="experience-section">
            <div className="container">
                <h2 className="section-title">Experience</h2>

                <div className="timeline">
                    {experienceData.map((item, index) => (
                        <div key={`exp-${(item.company || item.role).replace(/\s+/g, '-')}-${index}`} className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">{item.period}</div>
                            <div className="timeline-content">
                                <h3>{item.role}</h3>
                                {item.company && <h4>{item.company}</h4>}
                                {item.bullets ? (
                                    <ul className="timeline-list">
                                        {item.bullets.map((bullet, bulletIdx) => (
                                            <li key={bulletIdx}>{bullet}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p>{item.description}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
