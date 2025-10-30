import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

// Register GSAP plugins (only core is needed, but good practice to keep useGSAP registered)
gsap.registerPlugin(useGSAP);

function TaskManagementProject({ setRoute }) {
    // Refs for the elements we will animate
    const textPanelRef = useRef(null);
    const imagePanelRef = useRef(null);
    const textContainerRef = useRef(null);
    const imageContainerRef = useRef(null);
    
    // State to track which panel is currently hovered: 'text', 'image', or 'none'
    const [hoveredPanel, setHoveredPanel] = useState('none');

    // GSAP context hook
    useGSAP(() => {
        // Define common animation properties
        const animationProps = {
            duration: 0.5,
            ease: "power2.out",
        };

        if (hoveredPanel === 'text') {
            // Text panel is hovered: Bring text panel forward (higher zIndex, pop)
            
            // 1. Highlight Text Container (Brings it forward, scales up slightly)
            gsap.to(textContainerRef.current, {
                ...animationProps,
                zIndex: 10,
                scale: 1.02,
                y: -10, // Subtle lift
                boxShadow: '0 15px 30px rgba(0, 0, 0, 0.3)',
            });

            // 2. Push Image Container back (lower zIndex, reset scale/position)
            gsap.to(imageContainerRef.current, {
                ...animationProps,
                zIndex: 5,
                scale: 1.0,
                y: 0,
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
            });

        } else if (hoveredPanel === 'image') {
            // Image panel is hovered: Bring image panel forward (higher zIndex, pop)

            // 1. Push Text Container back
            gsap.to(textContainerRef.current, {
                ...animationProps,
                zIndex: 5,
                scale: 1.0,
                y: 0,
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
            });

            // 2. Highlight Image Container (Brings it forward, scales up slightly)
            gsap.to(imageContainerRef.current, {
                ...animationProps,
                zIndex: 10,
                scale: 1.02,
                y: -10, // Subtle lift
                boxShadow: '0 15px 30px rgba(0, 0, 0, 0.3)',
            });
            
        } else {
            // Default state (hoveredPanel === 'none'): Reset both
            
            // Reset Text Panel
            gsap.to(textContainerRef.current, {
                ...animationProps,
                zIndex: 5, // Keep text visually in front by default
                scale: 1.0,
                y: 0,
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
            });

            // Reset Image Panel
            gsap.to(imageContainerRef.current, {
                ...animationProps,
                zIndex: 1, // Keep image visually behind by default
                scale: 1.0,
                y: 0,
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
            });
        }
    }, [hoveredPanel]); // Rerun animation whenever the hoveredPanel state changes

    // Data for the project
    const project = {
        title: "Task Management System",
        githubUrl: "https://github.com/Sum-bit/task-management-system",
        imageUrl: "/images/project1-screenshot.png", 
        description: `The Task Management System was built using the MERN Stack (MongoDB, Express, React, Node.js). It utilizes Redux for state management, offering a robust and scalable architecture. This project showcases my proficiency in building full-stack applications with user authentication, CRUD operations (Create, Read, Update, Delete), and real-time data handling.
        
        The goal was to create an intuitive and responsive tool for personal or small-team task organization. It features a clean, drag-and-drop interface, priority tagging, and secure data storage, demonstrating practical application of modern web development principles and design.
        
        This project highlights my ability to structure complex data models and deliver a seamless user experience, moving beyond basic tutorials to solve real-world productivity challenges.`,
    };


    return (
        <section id="project-detail" className="container">
            <button className="back-button" onClick={() => setRoute('main')}>
                ← Back to Projects
            </button>
            
            <h1><span role="img" aria-label="document icon">📄</span> {project.title}</h1>

            <div className="project-detail-grid">

                {/* --- 1. Project Info Panel (Left Side) --- */}
                <div 
                    ref={textContainerRef} 
                    className="project-info-panel-container"
                    onMouseEnter={() => setHoveredPanel('text')}
                    onMouseLeave={() => setHoveredPanel('none')}
                >
                    <div ref={textPanelRef} className="project-info-panel">
                        <h3>Project Overview</h3>
                        {project.description.split('\n\n').map((paragraph, index) => (
                            <p key={index}>{paragraph.trim()}</p>
                        ))}
                        
                        <a 
                            href={project.githubUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="github-button"
                        >
                            View on GitHub
                        </a>
                    </div>
                </div>

                {/* --- 2. Project Image Panel (Right Side) --- */}
                <div 
                    ref={imageContainerRef} 
                    className="project-image-panel-container" 
                    onMouseEnter={() => setHoveredPanel('image')}
                    onMouseLeave={() => setHoveredPanel('none')}
                >
                    <img 
                        ref={imagePanelRef} 
                        src={project.imageUrl} 
                        alt={`${project.title} Screenshot`} 
                    />
                </div>
            </div>
        </section>
    );
}

export default TaskManagementProject;
