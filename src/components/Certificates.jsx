// src/components/Certificates.jsx
import React from 'react';

function Certificates() {
    return (
        <section id="certificate">
            <div className="container card">
                <h2>Certificate</h2>
                <a href="/images/certificate-full.jpg" target="_blank" className="certificate-thumb">
                    <img src="/images/certificate-thumb.jpg" alt="Internship Certificate" />
                </a>
            </div>
        </section>
    );
}

export default Certificates;