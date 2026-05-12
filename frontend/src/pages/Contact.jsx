import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import styles from './Contact.module.css';

const INFO_CARDS = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['450 Westbrook Drive', 'Springfield, IL 62704'],
    action: { label: 'Get Directions', href: 'https://maps.google.com' },
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+1 (555) 123-4567', 'Mon–Fri, 8 AM – 4:30 PM'],
    action: { label: 'Call Now', href: 'tel:+15551234567' },
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@westbrookacademy.edu', 'admissions@westbrookacademy.edu'],
    action: { label: 'Send Email', href: 'mailto:info@westbrookacademy.edu' },
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Monday – Friday', '8:00 AM – 4:30 PM'],
    action: null,
  },
];

function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className={styles.successState}>
        <div className={styles.successIcon}><Send size={32} /></div>
        <h3 className={styles.successTitle}>Message Sent!</h3>
        <p className={styles.successText}>Thank you for reaching out. A member of our team will respond within one business day.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formRow}>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="firstName">First Name *</label>
          <input id="firstName" name="firstName" type="text" required className={styles.input} placeholder="Jane" />
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="lastName">Last Name *</label>
          <input id="lastName" name="lastName" type="text" required className={styles.input} placeholder="Smith" />
        </div>
      </div>
      <div className={styles.formRow}>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="email">Email Address *</label>
          <input id="email" name="email" type="email" required className={styles.input} placeholder="jane@example.com" />
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="phone">Phone Number</label>
          <input id="phone" name="phone" type="tel" className={styles.input} placeholder="+1 (555) 000-0000" />
        </div>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label} htmlFor="subject">Subject *</label>
        <select id="subject" name="subject" required className={styles.select}>
          <option value="">Select a topic...</option>
          <option>Admissions Enquiry</option>
          <option>Academic Programmes</option>
          <option>Book a School Tour</option>
          <option>Current Student / Parent Support</option>
          <option>Media & Press</option>
          <option>Other</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label} htmlFor="message">Message *</label>
        <textarea
          id="message" name="message" required rows={5}
          className={styles.textarea}
          placeholder="How can we help you? Please be as specific as possible..."
        />
      </div>
      <button type="submit" className={styles.submitBtn}>
        Send Message <Send size={16} />
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <section className={styles.pageHeader}>
        <div className={styles.pageHeaderInner}>
          <span className={styles.eyebrow}>Contact Us</span>
          <h1 className={styles.pageTitle}>We&apos;d Love to<br /><em>Hear From You</em></h1>
          <p className={styles.pageSub}>
            Whether you have a question about admissions, want to arrange a school tour, or simply want to learn more — our team is here to help.
          </p>
        </div>
      </section>

      {/* Info cards */}
      <section className={`${styles.infoSection} section--sm`}>
        <div className="container">
          <div className={styles.infoGrid}>
            {INFO_CARDS.map(({ icon: Icon, title, lines, action }) => (
              <div key={title} className={styles.infoCard}>
                <div className={styles.infoIcon}><Icon size={22} /></div>
                <h3 className={styles.infoTitle}>{title}</h3>
                {lines.map((l) => <p key={l} className={styles.infoLine}>{l}</p>)}
                {action && (
                  <a href={action.href} className={styles.infoAction} target={action.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    {action.label} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section">
        <div className="container">
          <div className={styles.formLayout}>
            <div className={styles.formSection}>
              <SectionHeader eyebrow="Get in Touch" title="Send Us a Message" />
              <ContactForm />
            </div>
            <div className={styles.mapSection}>
              <div className={styles.mapPlaceholder}>
                <div className={styles.mapPin}><MapPin size={32} /></div>
                <p className={styles.mapLabel}>450 Westbrook Drive<br />Springfield, IL 62704</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  Open in Google Maps →
                </a>
              </div>
              <div className={styles.officeHoursCard}>
                <h3 className={styles.officeHoursTitle}>Office Hours</h3>
                <table className={styles.hoursTable}>
                  <tbody>
                    {[
                      ['Monday – Friday', '8:00 AM – 4:30 PM'],
                      ['Saturday',        '9:00 AM – 12:00 PM (Admin only)'],
                      ['Sunday',          'Closed'],
                    ].map(([day, time]) => (
                      <tr key={day}>
                        <td className={styles.hoursDay}>{day}</td>
                        <td className={styles.hoursTime}>{time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
