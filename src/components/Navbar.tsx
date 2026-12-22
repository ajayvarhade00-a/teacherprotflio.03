import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { teacherData } from '../data/teacherData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const primaryLinks = teacherData.navigation.filter((item) => item.path !== '/contact');
  const contactLink = teacherData.navigation.find((item) => item.path === '/contact');

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-sm border-[#DED8CA]'
          : 'bg-[#FAF9F6] border-[#E4DFD4]'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[72px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          className="font-serif text-[21px] sm:text-[23px] font-semibold tracking-tight text-[#10233F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6421]"
        >
          {teacherData.profile.fullName}
        </Link>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#34445B]"
        >
          {primaryLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6421] ${
                  isActive
                    ? 'text-[#10233F] font-semibold'
                    : 'text-[#4B5A70] hover:text-[#10233F]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#8A6421] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, hamburger on tablet/mobile */}
        <div className="flex items-center gap-3 shrink-0">
          {contactLink && (
            <Link
              to={contactLink.path}
              className={`hidden lg:inline-flex items-center justify-center px-5 py-2 text-[13px] font-medium tracking-[0.01em] rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6421] ${
                location.pathname === contactLink.path
                  ? 'bg-[#8A6421] text-[#FAF9F6]'
                  : 'bg-[#10233F] text-[#FAF9F6] hover:bg-[#1D3557]'
              }`}
            >
              {contactLink.label}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex lg:hidden items-center justify-center h-11 w-11 -mr-2 text-[#10233F] hover:bg-[#F3F0EA] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6421]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E4DFD4] bg-[#FAF9F6] px-5 sm:px-8 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#ECE7DC]">
            {teacherData.navigation.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center justify-between py-2.5 text-[15px] transition-colors ${
                      isActive
                        ? 'text-[#10233F] font-semibold'
                        : 'text-[#34445B] hover:text-[#10233F]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-[12px] font-medium text-[#8A6421]">
                          Current
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
