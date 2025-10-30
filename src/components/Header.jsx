// src/components/Header.jsx
import React from 'react';
import SplitText from './SplitText'; // Import the animation

function Header() {
    return (
        <header id="top">
            <nav>
                <ul>
                    <li><a href="#about">About Me</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#certificate">Certificate</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
            <div className="landing-content">
                {/* 🚀 ANIMATED HERO TITLE */}
                <SplitText
                    text="Sumedh Naidu Akula"
                    tag="h1" 
                    className="text-animated-hero" // Use a class defined in your style.css for sizing
                    delay={50}
                    duration={0.8}
                    splitType="chars"
                    from={{ opacity: 0, y: 30 }}
                    to={{ opacity: 1, y: 0 }}
                />
                <p className="tagline">CSE Student | Learning Web Dev & DSA</p>
                <p className="intro">Passionate about coding and solving real-world problems.</p>
            </div>
        </header>
    );
}

export default Header;