import React from 'react';

function Skills() {
    return (
        <section id="skills">
            <div className="container card">
                
                {/* 🚀 New Flexbox container for horizontal alignment */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: '50px' }}>
                    
                    {/* The Heading (Fixed to the left of the lists) */}
                    <div className="skills-heading-container" style={{ marginRight: '50px' }}>
                        <h2>Skills</h2>
                    </div>

                    {/* The two separate list columns */}
                    <div className="skills-list-wrapper" style={{ display: 'flex', gap: '50px', flexWrap: 'wrap' }}>
                        
                        {/* List 1 */}
                        <ul>
                            <li>Python, Java, JavaScript, C, C++</li>
                            <li>HTML, CSS, React</li>
                            <li>Linux & Shell scripting</li>
                            <li>Python scripting & debugging</li>
                        </ul>
                        
                        {/* List 2 */}
                        <ul>
                            <li>Problem-solving & DSA fundamentals</li>
                            <li>Teamwork & Leadership</li>
                            <li>Discipline & Resilience</li>
                        </ul>
                        
                    </div>
                </div>
                
            </div>
        </section>
    );
}

export default Skills;
