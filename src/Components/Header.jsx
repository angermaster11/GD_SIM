// src/components/Header.jsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { path: '/', label: 'Home', sectionId: null },
    { path: '/features', label: 'Features', sectionId: 'features' },
    { path: '/about', label: 'About', sectionId: 'about' },
    { path: '/contact', label: 'Contact', sectionId: 'contact' },
  ];

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const handleNavClick = (path, sectionId) => {
    setIsMenuOpen(false);
    
    if (location.pathname === '/' && sectionId) {
      // If we're on home page, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL without page reload
        window.history.pushState(null, '', `#${sectionId}`);
      }
    } else if (path === '/') {
      // If clicking home from another page
      navigate(path);
      // Scroll to top after navigation
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else {
      // Navigate to other pages
      navigate(path);
    }
  };

  const handleCTAClick = () => {
    if (location.pathname === '/') {
      // Scroll to contact section on home page
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', '#contact');
      }
    } else {
      // Navigate to contact page
      navigate('/contact');
    }
  };

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2"
            onClick={() => {
              setIsMenuOpen(false);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">GD</span>
            </div>
            <span className="text-xl font-bold text-text-primary">Simulator</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path, link.sectionId)}
                className={`font-medium transition-colors duration-200 ${
                  isActiveLink(link.path)
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-secondary hover:text-primary'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => handleNavClick('/login')}
              className="text-text-primary font-medium hover:text-primary transition-colors"
            >
              Login
            </button>
            <button
              onClick={()=> handleNavClick('/signup')}
              className="bg-primary text-white px-6 py-2 rounded-lg font-medium bg-green-600 transition-colors"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <span className={`block h-0.5 w-6 bg-text-primary transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-text-primary transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-text-primary transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path, link.sectionId)}
                  className={`font-medium px-2 py-1 transition-colors text-left ${
                    isActiveLink(link.path)
                      ? 'text-primary bg-green-50 rounded'
                      : 'text-text-secondary hover:text-primary'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => handleNavClick('/login')}
                  className="flex-1 text-center text-text-primary font-medium py-2 border border-gray-300 rounded-lg hover:border-primary transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={handleCTAClick}
                  className="flex-1 text-center bg-primary text-white py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
                >
                  Get Started
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;