import React from 'react';
import './Skills.css';
import { skillsData } from '../../data/skillsData';

const Skills = () => {
    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">Technical Proficiency</h2>

                <div className="skills-grid">
                    {skillsData.map((group, index) => (
                        <div key={`skill-group-${group.category.replace(/\s+/g, '-')}-${index}`} className="skill-card">
                            <h3 className="skill-category">{group.category}</h3>
                            <div className="skill-tags">
                                {group.items.map((skill, idx) => (
                                    <span key={`skill-${skill.replace(/\s+/g, '-')}-${idx}`} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
