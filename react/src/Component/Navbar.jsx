import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Mock user data - replace with your actual auth state
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find Services', path: '/services' },
    { name: 'Bookings', path: '/bookings' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-xs'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* LOGO SECTION */}
          <div className="flex items-center gap-8 flex-1">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:bg-amber-600 transition-colors">
                <span className="text-white font-black text-xl tracking-tighter">S</span>
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">
                Serve<span className="text-amber-500">Hub</span>
              </span>
            </Link>

            {/* DESKTOP NAV LINKS */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded-xl text-sm font-bold tracking-tight transition-all relative ${
                      isActive
                        ? 'text-amber-600 bg-amber-50/60'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* DESKTOP RIGHT ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/services"
              className="px-4 py-2.5 bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-950 rounded-xl text-sm font-bold tracking-wide transition-all shadow-xs hover:shadow-md hover:shadow-amber-500/10 cursor-pointer"
            >
              Book a Service
            </Link>

            {!user &&(
            <Link
              to="/login"
              className="px-4 py-2.5 bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-950 rounded-xl text-sm font-bold tracking-wide transition-all shadow-xs hover:shadow-md hover:shadow-amber-500/10 cursor-pointer"
            >
              Login
            </Link>
            )}

            {/* PROFILE ICON / IMAGE LINK */}
            {user && (
              <Link
                to="/profile"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-500/30 hover:bg-amber-50/30 transition-all group overflow-hidden"
                aria-label="View Profile"
              >
                {user.image ? (
                  <img
                    src={`http://127.0.0.1:8000${user.image}`}
                    alt={user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <svg
                    className="w-5 h-5 text-slate-500 group-hover:text-amber-600 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                )}
              </Link>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-50 focus:outline-none cursor-pointer"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-100 transition-all duration-200 origin-top ${
          isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1.5 shadow-xl shadow-slate-100/40">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-bold ${
                  isActive
                    ? 'text-amber-600 bg-amber-50/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-3">
            {/* MOBILE PROFILE LINK */}

            {user && (
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 text-base font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
              >
                {user?.image ? (
                  <img
                    src={`http://127.0.0.1:8000${user.image}`}
                    alt={user?.username}
                    className="w-6 h-6 rounded-md object-cover"
                  />
                ) : (
                  <svg
                    className="w-5 h-5 text-slate-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                )}

                View Profile
              </Link>
            )}

            <Link
              to="/services"
              onClick={() => setIsOpen(false)}
              className="w-full py-3 text-center bg-slate-900 text-white rounded-xl text-base font-bold tracking-wide shadow-sm"
            >
              Book a Service
            </Link>

            {!user && (
            <Link
              to="/login"
              className="w-full py-3 text-center bg-slate-900 text-white rounded-xl text-base font-bold tracking-wide shadow-sm"
            >
              Login
            </Link>
            )}

          </div>

          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;