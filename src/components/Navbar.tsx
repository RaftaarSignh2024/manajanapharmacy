import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/#about' },
    { name: 'Courses', href: '/#courses' },
    { name: 'Infrastructure', href: '/#infrastructure' },
    { name: 'Admissions', href: '/#admissions' },
    { name: 'Placements', href: '/#placements' },
    { name: 'Contact', href: '/contact', isRoute: true },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'}`} style={{ zIndex: 1000 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: 900,
          fontSize: '1.75rem',
          letterSpacing: '-0.02em',
          color: isScrolled ? 'var(--primary)' : (location.pathname !== '/' ? 'var(--primary)' : 'white'),
          fontFamily: 'Outfit, sans-serif',
          marginRight: '2rem'
        }}>
          MANAJANA <span style={{
            color: isScrolled ? 'var(--secondary)' : (location.pathname !== '/' ? 'var(--secondary)' : '#a7f3d0'),
            fontWeight: 400,
            opacity: 0.9
          }}>PHARMACY</span>
        </Link>

        <ul style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="nav-list">
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.isRoute ? (
                <Link
                  to={link.href}
                  className="nav-link"
                  style={{
                    fontWeight: 700,
                    color: isScrolled ? 'var(--foreground)' : (location.pathname !== '/' ? 'var(--foreground)' : 'white'),
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  href={link.href}
                  className="nav-link"
                  style={{
                    fontWeight: 700,
                    color: isScrolled ? 'var(--foreground)' : (location.pathname !== '/' ? 'var(--foreground)' : 'white'),
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}
                >
                  {link.name}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ cursor: 'pointer', background: 'transparent', border: 'none', color: isScrolled ? 'var(--primary)' : (location.pathname !== '/' ? 'var(--primary)' : 'white') }}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="glass" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 1001,
          background: 'white'
        }}>
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link key={link.name} to={link.href} onClick={() => setIsMobileMenuOpen(false)} style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.25rem' }}>
                {link.name}
              </Link>
            ) : (
              <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.25rem' }}>
                {link.name}
              </a>
            )
          ))}
        </div>
      )}

      <style>{`
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 3px;
          bottom: -8px;
          left: 0;
          background-color: var(--secondary);
          transition: width 0.3s ease;
          border-radius: var(--radius-full);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        
        @media (min-width: 769px) {
          .mobile-toggle {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .nav-list {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
