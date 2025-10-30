// src/components/Contact.jsx
import React from 'react';

function Contact() {
    // Note: The SVG paths must be fully self-closed in JSX (<path ... />)
    return (
        <section id="contact">
            <div className="container card">
                <h2>Contact Me</h2>
                <div className="social-links">
                    <a href="https://www.linkedin.com/in/sumedh-akula-8b74552b2/" target="_blank" className="social-icon" rel="noopener noreferrer">
                        {/* LinkedIn SVG */}
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="#0077B5" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 0H5C2.25 0 0 2.25 0 5V19C0 21.75 2.25 24 5 24H19C21.75 24 24 21.75 24 19V5C24 2.25 21.75 0 19 0ZM7.5 20.25H4.5V9H7.5V20.25ZM6 7.5C4.9 7.5 4 6.6 4 5.5C4 4.4 4.9 3.5 6 3.5C7.1 3.5 8 4.4 8 5.5C8 6.6 7.1 7.5 6 7.5ZM20 20.25H17V14.5C17 13.12 16.88 11.25 15 11.25C13.12 11.25 12.88 12.88 12.88 14.38V20.25H9.88V9H12.75V10.38H12.78C13.19 9.62 14.38 8.75 16 8.75C19 8.75 20 10.88 20 13.88V20.25Z" />
                        </svg>
                    </a>

                    <a href="https://www.instagram.com/sumedh_2596_/" target="_blank" className="social-icon" rel="noopener noreferrer">
                        {/* Instagram SVG */}
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="#E4405F" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2.163C6.514 2.163 2.163 6.514 2.163 12S6.514 21.837 12 21.837 21.837 17.486 21.837 12 17.486 2.163 12 2.163ZM12 19.838c-4.347 0-7.837-3.49-7.837-7.838 0-4.347 3.49-7.837 7.837-7.837 4.348 0 7.838 3.49 7.838 7.837 0 4.348-3.49 7.838-7.838 7.838ZM17.338 7.338c-.735 0-1.338-.603-1.338-1.338 0-.736.603-1.339 1.338-1.339.735 0 1.338.603 1.338 1.339 0 .735-.603 1.338-1.338 1.338ZM12 7.838a4.162 4.162 0 100 8.324 4.162 4.162 0 000-8.324ZM12 14.676a2.676 2.676 0 110-5.352 2.676 2.676 0 010 5.352Z" />
                        </svg>
                    </a>

                    <a href="https://github.com/Sum-bit" target="_blank" className="social-icon" rel="noopener noreferrer">
                        {/* GitHub SVG */}
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="#333" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 .297C5.37.297 0 5.667 0 12.297c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.76-1.604-2.665-.303-5.466-1.332-5.466-5.932 0-1.31.468-2.38 1.235-3.22-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 016 0c2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.241 2.873.118 3.176.77.84 1.234 1.91 1.234 3.22 0 4.61-2.804 5.625-5.475 5.922.43.37.815 1.102.815 2.222 0 1.606-.015 2.898-.015 3.293 0 .32.218.694.825.576C20.565 22.092 24 17.592 24 12.297 24 5.667 18.627.297 12 .297z" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Contact;