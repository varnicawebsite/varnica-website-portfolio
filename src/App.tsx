import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Projects />
      <About />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Varnica Bajaj</span>
              <p className="text-gray-400 mt-1">Website Designer & Developer</p>
            </div>
            <div className="text-gray-400">
              <div className="text-sm">© 2025 Varnica Bajaj. All rights reserved.</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;