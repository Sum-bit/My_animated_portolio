import React, { useState } from 'react';

// Animation Component (Ribbons was here, now removed)
// import Ribbons from './components/Ribbons'; 
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Project Detail Page
import TaskManagementProject from './components/TaskManagementProject'; 

function App() {
  // CRITICAL FIX: Initialize state to manage the current view
  const [route, setRoute] = useState('main'); // Default route is 'main'

  // Function to render the correct component based on the current route
  const renderContent = () => {
    switch (route) {
      case 'task-management':
        // Render the interactive project detail page
        return <TaskManagementProject setRoute={setRoute} />;
      
      case 'main':
      default:
        // Render the main portfolio index view
        return (
          <>
            <Header /> 
            
            <main>
              {/* CRITICAL FIX: Passing the setRoute function down to Projects */}
              <About />
              <Skills />
              <Projects setRoute={setRoute} />
              <Certificates />
              <Contact />
            </main>
            
            <Footer />
          </>
        );
    }
  };

  return (
    // The portfolio-container is now the top-level element, no animation wrapper
    <div className="portfolio-container">
      {/* Renders either the main content or the project detail */}
      {renderContent()}
    </div>
  );
}

export default App;
