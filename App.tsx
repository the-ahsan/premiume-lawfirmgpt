import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/pages/HomePage';
import { ServicesPage } from './components/pages/ServicesPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { BlogPage } from './components/pages/BlogPage';
import { ClientPortal } from './components/ClientPortal';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

type Page = 'home' | 'services' | 'about' | 'contact' | 'blog' | 'client-portal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    // Simple routing based on URL hash or pathname
    const handleRouteChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      
      if (path === '/services' || hash === '#services') {
        setCurrentPage('services');
      } else if (path === '/about' || hash === '#about') {
        setCurrentPage('about');
      } else if (path === '/contact' || hash === '#contact') {
        setCurrentPage('contact');
      } else if (path === '/blog' || hash === '#blog') {
        setCurrentPage('blog');
      } else if (path === '/client-portal' || hash === '#client-portal') {
        setCurrentPage('client-portal');
      } else {
        setCurrentPage('home');
      }
    };

    handleRouteChange();
    
    // Listen for navigation events
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    
    // Custom event for programmatic navigation
    window.addEventListener('navigate', handleRouteChange as EventListener);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('navigate', handleRouteChange as EventListener);
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'blog':
        return <BlogPage />;
      case 'client-portal':
        return (
          <div className="min-h-screen bg-navy-deep pt-20">
            <ClientPortal />
          </div>
        );
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-navy-deep">
      <Navigation currentPage={currentPage} />
      
      <main>
        {renderPage()}
      </main>
      
      {currentPage !== 'client-portal' && <Footer />}
      
      <Toaster 
        theme="dark" 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(11, 30, 58, 0.95)',
            border: '1px solid rgba(198, 166, 100, 0.3)',
            color: 'white',
          },
        }}
      />
    </div>
  );
}