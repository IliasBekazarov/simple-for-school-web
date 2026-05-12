import { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import Button from '../ui/Button';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change / resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const closeMobile = () => setMenuOpen(false);

  return (
    <>
      {/* Top bar */}
      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.topbarLeft}>
            <a href="tel:+15551234567" className={styles.topbarLink}>
              <Phone size={13} /> +1 (555) 123-4567
            </a>
            <a href="mailto:info@westbrookacademy.edu" className={styles.topbarLink}>
              <Mail size={13} /> info@westbrookacademy.edu
            </a>
          </div>
          <div className={styles.topbarRight}>
            <a href="#" className={styles.topbarLink}>Parent Portal</a>
            <span className={styles.topbarDivider} />
            <a href="#" className={styles.topbarLink}>Staff Login</a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header
        ref={navRef}
        className={[styles.navbar, scrolled ? styles.scrolled : '', menuOpen ? styles.menuOpen : ''].join(' ')}
        role="banner"
      >
        <div className={styles.inner}>
          {/* Logo */}
          <Link to="/" className={styles.logo} onClick={closeMobile} aria-label="Westbrook Academy home">
            <div className={styles.logoMark}>
              <span className={styles.logoW}>W</span>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>Westbrook</span>
              <span className={styles.logoTagline}>Academy</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className={styles.desktopNav} aria-label="Main navigation">
            <ul className={styles.navList}>
              {NAV_LINKS.map((link) => (
                <li key={link.href} className={styles.navItem}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      [styles.navLink, isActive ? styles.navLinkActive : ''].join(' ')
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA */}
          <div className={styles.cta}>
            <Button as={Link} to="/admissions" variant="primary" size="sm">
              Apply Now
            </Button>
          </div>

          {/* Hamburger */}
          <button
            className={styles.hamburger}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={[styles.mobileMenu, menuOpen ? styles.mobileMenuOpen : ''].join(' ')} aria-hidden={!menuOpen}>
          <nav aria-label="Mobile navigation">
            <ul className={styles.mobileNavList}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      [styles.mobileNavLink, isActive ? styles.mobileNavLinkActive : ''].join(' ')
                    }
                    onClick={closeMobile}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className={styles.mobileCta}>
                <Button as={Link} to="/admissions" variant="primary" size="md" onClick={closeMobile} style={{ width: '100%' }}>
                  Apply Now
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Spacer so content isn't hidden under fixed navbar */}
      <div className={styles.navSpacer} />
    </>
  );
}
