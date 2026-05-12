import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

// Social icons as simple SVG paths (lucide-react v0.4+ removed brand icons)
const FacebookIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const TwitterIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const InstagramIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const YoutubeIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="#fff" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
);
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  'Quick Links': [
    { label: 'About Us',    href: '/about' },
    { label: 'Academics',   href: '/academics' },
    { label: 'Admissions',  href: '/admissions' },
    { label: 'News & Events', href: '/news' },
    { label: 'Contact',     href: '/contact' },
  ],
  'Academics': [
    { label: 'STEM & Technology',     href: '/academics' },
    { label: 'Arts & Humanities',     href: '/academics' },
    { label: 'World Languages',       href: '/academics' },
    { label: 'Athletics & Wellness',  href: '/academics' },
    { label: 'AP & Honours Courses',  href: '/academics' },
  ],
  'Families': [
    { label: 'Parent Portal',   href: '#' },
    { label: 'School Calendar', href: '#' },
    { label: 'Lunch Menu',      href: '#' },
    { label: 'Bus Routes',      href: '#' },
    { label: 'Counselling',     href: '#' },
  ],
};

const SOCIALS = [
  { icon: FacebookIcon,  label: 'Facebook',  href: '#' },
  { icon: TwitterIcon,   label: 'X/Twitter', href: '#' },
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: YoutubeIcon,   label: 'YouTube',   href: '#' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Newsletter band */}
      <div className={styles.newsletter}>
        <div className={styles.newsletterInner}>
          <div>
            <h3 className={styles.newsletterTitle}>Stay Connected</h3>
            <p className={styles.newsletterSub}>Get the latest news, events, and announcements delivered to your inbox.</p>
          </div>
          <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              className={styles.newsletterInput}
              required
            />
            <button type="submit" className={styles.newsletterBtn}>
              Subscribe <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className={styles.main}>
        <div className={styles.mainInner}>
          {/* Brand column */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoMark}><span className={styles.logoW}>W</span></div>
              <div>
                <div className={styles.logoName}>Westbrook</div>
                <div className={styles.logoTagline}>Academy</div>
              </div>
            </Link>
            <p className={styles.tagline}>
              Inspiring excellence, character, and a lifelong love of learning since 1981.
            </p>
            <ul className={styles.contact}>
              <li>
                <MapPin size={15} />
                <span>450 Westbrook Drive, Springfield, IL 62704</span>
              </li>
              <li>
                <Phone size={15} />
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </li>
              <li>
                <Mail size={15} />
                <a href="mailto:info@westbrookacademy.edu">info@westbrookacademy.edu</a>
              </li>
            </ul>
            <div className={styles.socials}>
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} aria-label={label} className={styles.socialLink}>
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading} className={styles.linkCol}>
              <h4 className={styles.colHeading}>{heading}</h4>
              <ul className={styles.linkList}>
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className={styles.footerLink}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            © {year} Westbrook Academy. All rights reserved.
          </p>
          <nav className={styles.legalNav} aria-label="Legal">
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <a href="#" className={styles.legalLink}>Terms of Use</a>
            <a href="#" className={styles.legalLink}>Accessibility</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
