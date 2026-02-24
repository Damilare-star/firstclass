import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setScrolled(window.scrollY > heroHeight - 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;
  const isHomePage = location.pathname === '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled || !isHomePage ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <svg className={`w-10 h-10 transition-all group-hover:scale-110 ${
              scrolled || !isHomePage ? 'text-primary' : 'text-white drop-shadow-lg'
            }`} fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l8 4V17c0 4.52-3.13 8.75-8 9.92-4.87-1.17-8-5.4-8-9.92V8.18l8-4zM11 8v6h2V8h-2zm0 8v2h2v-2h-2z"/>
            </svg>
            <div className="flex flex-col">
              <span className={`text-xl font-bold transition-colors ${
                scrolled || !isHomePage ? 'text-gray-900' : 'text-white drop-shadow-lg'
              }`}>Royal Kiana</span>
              <span className={`text-xs -mt-1 transition-colors ${
                scrolled || !isHomePage ? 'text-gray-600' : 'text-white/90 drop-shadow'
              }`}>Luxury Suites</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${
                isActive('/') 
                  ? 'text-primary font-bold' 
                  : scrolled || !isHomePage
                    ? 'text-gray-900 hover:text-primary'
                    : 'text-white hover:text-accent drop-shadow'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/offers" 
              className={`font-medium transition-colors ${
                isActive('/offers') 
                  ? 'text-primary font-bold' 
                  : scrolled || !isHomePage
                    ? 'text-gray-900 hover:text-primary'
                    : 'text-white hover:text-accent drop-shadow'
              }`}
            >
              Offers
            </Link>
            <Link 
              to="/amenities" 
              className={`font-medium transition-colors ${
                isActive('/amenities') 
                  ? 'text-primary font-bold' 
                  : scrolled || !isHomePage
                    ? 'text-gray-900 hover:text-primary'
                    : 'text-white hover:text-accent drop-shadow'
              }`}
            >
              Amenities
            </Link>
            <Link 
              to="/suites" 
              className={`font-medium transition-colors ${
                isActive('/suites') 
                  ? 'text-primary font-bold' 
                  : scrolled || !isHomePage
                    ? 'text-gray-900 hover:text-primary'
                    : 'text-white hover:text-accent drop-shadow'
              }`}
            >
              Suites
            </Link>
            <Link 
              to="/contact" 
              className={`font-medium transition-colors ${
                isActive('/contact') 
                  ? 'text-primary font-bold' 
                  : scrolled || !isHomePage
                    ? 'text-gray-900 hover:text-primary'
                    : 'text-white hover:text-accent drop-shadow'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <Link 
              to="/signin"
              className={`font-semibold transition-colors ${
                scrolled || !isHomePage
                  ? 'text-gray-900 hover:text-primary'
                  : 'text-white hover:text-accent drop-shadow'
              }`}
            >
              Sign In
            </Link>
            <Link 
              to="/signup"
              className="bg-gray-900 text-white px-5 py-2 rounded-xl font-semibold hover:bg-gray-800 transition-all hover:scale-105"
            >
              Sign Up
            </Link>
            <Link 
              to="/dashboard"
              className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-800 transition-all hover:scale-105"
            >
              Dashboard
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
              scrolled || !isHomePage
                ? 'hover:bg-gray-100'
                : 'hover:bg-white/10'
            }`}
          >
            <svg className={`w-6 h-6 transition-colors ${
              scrolled || !isHomePage ? 'text-gray-900' : 'text-white drop-shadow'
            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 bg-white/95 backdrop-blur-lg rounded-xl mt-2 shadow-lg">
            <div className="flex flex-col space-y-4 px-4">
              <Link 
                to="/" 
                onClick={() => setIsOpen(false)}
                className={`font-medium transition-colors ${
                  isActive('/') 
                    ? 'text-primary font-bold' 
                    : 'text-gray-900 hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/offers" 
                onClick={() => setIsOpen(false)}
                className={`font-medium transition-colors ${
                  isActive('/offers') 
                    ? 'text-primary font-bold' 
                    : 'text-gray-900 hover:text-primary'
                }`}
              >
                Offers
              </Link>
              <Link 
                to="/amenities" 
                onClick={() => setIsOpen(false)}
                className={`font-medium transition-colors ${
                  isActive('/amenities') 
                    ? 'text-primary font-bold' 
                    : 'text-gray-900 hover:text-primary'
                }`}
              >
                Amenities
              </Link>
              <Link 
                to="/suites" 
                onClick={() => setIsOpen(false)}
                className={`font-medium transition-colors ${
                  isActive('/suites') 
                    ? 'text-primary font-bold' 
                    : 'text-gray-900 hover:text-primary'
                }`}
              >
                Suites
              </Link>
              <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)}
                className={`font-medium transition-colors ${
                  isActive('/contact') 
                    ? 'text-primary font-bold' 
                    : 'text-gray-900 hover:text-primary'
                }`}
              >
                Contact
              </Link>
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <Link 
                  to="/signin"
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-900 font-semibold hover:text-primary transition-colors"
                >
                  Sign In
                </Link>
                <Link 
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="block bg-gray-900 text-white px-5 py-2 rounded-xl font-semibold hover:bg-gray-800 transition-all text-center"
                >
                  Sign Up
                </Link>
                <Link 
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block bg-gray-900 text-white px-6 py-2.5 rounded-xl font-semibold text-center hover:bg-gray-800"
                >
                  Dashboard
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
