'use client';

import { useEffect, useState } from 'react';

export default function InteractiveElements() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    // Handle scroll for header background
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    
    // Simple validation
    if (!name || !email || !message) {
      showNotification('Mohon lengkapi semua field', 'error');
      return;
    }
    
    // Simulate form submission
    showNotification('Pesan Anda telah terkirim! Terima kasih.', 'success');
    
    // Reset form
    form.reset();
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    
    // Close mobile menu if open
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Update navigation with scroll effect */}
      <style jsx global>{`
        nav {
          transition: all 0.3s ease;
        }
        nav.scrolled {
          background-color: white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
      `}</style>
      
      <script dangerouslySetInnerHTML={{
        __html: `
          // Update nav class when scrolled state changes
          if (typeof window !== 'undefined') {
            const nav = document.querySelector('nav');
            if (${scrolled}) {
              nav.classList.add('scrolled');
            } else {
              nav.classList.remove('scrolled');
            }
          }
        `
      }} />

      {/* Mobile Menu Button */}
      <button
        className="md:hidden"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg rounded-lg p-4 mt-4 absolute right-6 z-50">
          <a
            href="#home"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
            onClick={(e) => handleSmoothScroll(e, 'home')}
          >
            Beranda
          </a>
          <a
            href="#about"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
            onClick={(e) => handleSmoothScroll(e, 'about')}
          >
            Tentang
          </a>
          <a
            href="#projects"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
            onClick={(e) => handleSmoothScroll(e, 'projects')}
          >
            Proyek
          </a>
          <a
            href="#contact"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
            onClick={(e) => handleSmoothScroll(e, 'contact')}
          >
            Kontak
          </a>
        </div>
      )}

      {/* Update navigation links with smooth scroll */}
      <script dangerouslySetInnerHTML={{
        __html: `
          // Update all navigation links to use smooth scroll
          document.addEventListener('DOMContentLoaded', function() {
            const navLinks = document.querySelectorAll('a[href^="#"]');
            navLinks.forEach(link => {
              if (!link.onclick) {
                link.addEventListener('click', function(e) {
                  e.preventDefault();
                  const targetId = this.getAttribute('href').substring(1);
                  const targetElement = document.getElementById(targetId);
                  
                  if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                      top: offsetTop,
                      behavior: 'smooth'
                    });
                  }
                });
              }
            });
          });
        `
      }} />

      {/* Update form with submit handler */}
      <script dangerouslySetInnerHTML={{
        __html: `
          // Update form with submit handler
          document.addEventListener('DOMContentLoaded', function() {
            const contactForm = document.querySelector('form');
            if (contactForm && !contactForm.onsubmit) {
              contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                if (!name || !email || !message) {
                  alert('Mohon lengkapi semua field');
                  return;
                }
                
                alert('Pesan Anda telah terkirim! Terima kasih.');
                contactForm.reset();
              });
            }
          });
        `
      }} />

      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
          notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`}>
          {notification.message}
        </div>
      )}
    </>
  );
}