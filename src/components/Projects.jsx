import React from 'react';

// FIX: setRoute must be destructured from props { setRoute }
function Projects({ setRoute }) {
    
    // Handler function that uses the passed setRoute function
    const handleProjectClick = (e, routeId) => {
        e.preventDefault();
        // Check if setRoute is a function before calling it (defensive coding)
        if (typeof setRoute === 'function') {
            setRoute(routeId);
        } else {
            console.error("setRoute prop is missing or not a function in Projects component.");
        }
    };

    return (
        <section id="projects">
            <div className="container card">
                <h2>Projects</h2>
                <div className="project-gallery">
                    
                    {/* Task Management System Project Card */}
                    <div 
                        className="project-card"
                        // FIX: Pass the event and call the handler
                        onClick={(e) => handleProjectClick(e, 'task-management')}
                        role="button"
                        tabIndex="0"
                    >
                        <img src="/images/project1-thumb.png" alt="Project 1 Thumbnail" />
                        <h3>🗂️ Task Management System</h3>
                    </div>

                    {/* Placeholder Project 2 */}
                    <div className="project-card">
                         <img alt="Project 2 Thumbnail (Placeholder)" />
                         <h3>✨ New Project Idea</h3>
                         <h4>Coming Soon</h4>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Projects;
