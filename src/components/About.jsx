import React from 'react';

function About() {
    return (
        <section id="about">
            <div className="container card">
                
                {/* 1. H2 is outside FadeContent and will be centered by CSS */}
                <h2>About Me</h2>
                
                {/* 2. FadeContent wraps ONLY the paragraphs (the info) */}
                    <p>
                        I am a driven B.Tech Computer Science student at D.Y. Patil University, with a strong foundation in a variety of programming languages including Python, Java, JavaScript, C, and C++. My academic journey is focused on exploring the intersections of AI, product development, and web technologies.
                    </p>
                    <p>
                        I have hands-on, verifiable experience in Python scripting and Linux system administration, gained through my internship with Sciverse Solutions Pvt. Ltd. During this time, I was responsible for developing, testing, and debugging Python scripts, as well as writing and deploying shell scripts for task automation. I also performed crucial system administration tasks like user management and performance monitoring to ensure optimal operation.
                    </p>
                    <p>
                        In addition to my technical skills, I am a natural leader, comfortable working in both solo and team environments. My background as a district-level football player taught me the discipline, resilience, and strategic thinking required to succeed under pressure qualities I now apply to my projects and studies.
                    </p>
                    <p>
                        I am actively seeking a paid, remote internship in the tech industry that offers flexible hours and the chance to contribute to impactful projects. I am eager to apply my skills, learn from experienced professionals, and gain real-world experience.
                    </p>

            </div>
        </section>
    );
}

export default About;
