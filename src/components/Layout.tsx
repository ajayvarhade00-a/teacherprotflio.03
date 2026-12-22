import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#10233F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#10233F] focus:text-[#FAF9F6] focus:px-4 focus:py-2 focus:text-sm focus:rounded-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" key={location.pathname} className="flex-1 page-enter">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
