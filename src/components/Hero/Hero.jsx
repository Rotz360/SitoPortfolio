import React from 'react';
import './Hero.css';

import profileImg from '../../assets/portfolio/DSC03952.png';

// Inserisci qui l'URL embed di YouTube quando il video di presentazione sarà pronto
const DEMO_REEL_URL = '';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-inner">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h2 className="subtitle">Andrea Rottini</h2>
                        <h1 className="title">Technical<br />Artist</h1>
                        <p className="description">
                            Technical Artist with 3+ years of experience developing real-time workflows and technical solutions for a stylized MMO in Unreal&nbsp;Engine&nbsp;5.<br /><br />
                            After spending 3 years as a 3D generalist working in the entertainment industry, I specialized as a technical artist creating Shader and artist-oriented tools creation, Houdini procedural workflows and rendering performance analysis and optimization.<br /><br />
                            I have strong skills in communication and creative problem-solving, enabling me to approach challenges with innovative thinking.<br /><br />
                            My technical toolkit is constantly expanding, my mindset brings me to never walk away from a challenge, researching and implementing new workflows to overcome any hurdle and keep the project moving forward.
                        </p>
                        <div className="cta-group">
                            <a href="#portfolio" className="btn btn-primary">View Portfolio</a>
                            <a href="/Andrea_Rottini_CV.pdf" download="CV Andrea Rottini ENG.pdf" className="btn btn-secondary">Download CV</a>
                            <a href="#contact" className="btn btn-secondary">Contact</a>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img src={profileImg} alt="Andrea Rottini" />
                    </div>
                </div>

                <div className="container hero-demo-reel">
                    <div className="video-container">
                        {DEMO_REEL_URL ? (
                            <iframe
                                src={DEMO_REEL_URL}
                                title="Demo Reel"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen>
                            </iframe>
                        ) : (
                            <div className="video-placeholder">
                                <div className="video-placeholder-icon" aria-hidden="true">&#9654;</div>
                                <span className="video-placeholder-label">Demo Reel</span>
                                <span className="video-placeholder-sub">Coming Soon</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
