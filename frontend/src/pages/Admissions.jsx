import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import styles from './Admissions.module.css';

const STEPS = [
  { num: '01', title: 'Explore', desc: 'Attend an Open Day or schedule a private tour to experience Westbrook firsthand. Speak with teachers, current students, and our admissions team.' },
  { num: '02', title: 'Apply Online', desc: 'Complete the online application form. You will need to provide academic records from the past two years and a personal statement.' },
  { num: '03', title: 'Assessment Day', desc: 'Shortlisted applicants are invited to an Assessment Day, including written tasks, a group activity, and an interview with senior staff.' },
  { num: '04', title: 'Decision & Offer', desc: 'Families receive a decision within two weeks of Assessment Day. Accepted students receive a formal offer letter and enrolment package.' },
  { num: '05', title: 'Enrol', desc: 'Confirm enrolment by submitting the signed acceptance and deposit. Our team will guide you through the orientation and transition process.' },
];

const FAQS = [
  { q: 'What grades does Westbrook Academy admit?', a: 'We welcome applications for entry into Grades 6 through 11. Entry into Grade 12 is considered on an exceptional basis only.' },
  { q: 'Is there a tuition fee?', a: 'Westbrook is a tuition-free public charter school. All qualified applicants who are residents of Springfield Unified School District are eligible to apply.' },
  { q: 'What is the application deadline?', a: 'The priority deadline for 2026–27 is December 15, 2025. Applications received after this date are reviewed on a rolling, space-available basis.' },
  { q: 'Does Westbrook offer financial aid or scholarships?', a: 'Yes. We offer the Founders Scholarship for high-achieving, financially demonstrated students. Applications open alongside the main admissions cycle.' },
  { q: 'Can international students apply?', a: 'Yes. International students are eligible to apply and we offer dedicated English Language Support (ELS) for non-native speakers.' },
  { q: 'What documents are required?', a: 'You will need: official academic transcripts (last 2 years), a personal statement (500–700 words), one teacher recommendation, and proof of residency.' },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqOpen : ''}`}>
      <button
        className={styles.faqQuestion}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {q}
        <ChevronDown size={20} className={styles.faqIcon} />
      </button>
      <div className={styles.faqAnswer} aria-hidden={!open}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Admissions() {
  return (
    <>
      <section className={styles.pageHeader}>
        <div className={styles.pageHeaderInner}>
          <span className={styles.eyebrow}>Admissions 2026–27</span>
          <h1 className={styles.pageTitle}>Begin Your<br /><em>Westbrook Journey</em></h1>
          <p className={styles.pageSub}>
            We are now accepting applications for the 2026–27 academic year. Our transparent, merit-based process is designed to identify students who will thrive in our community.
          </p>
          <div className={styles.heroActions}>
            <Button as={Link} to="#apply" variant="primary" size="lg">Apply Now <ArrowRight size={18} /></Button>
            <Button as={Link} to="/contact" variant="outline-white" size="lg">Book an Open Day</Button>
          </div>
        </div>
      </section>

      {/* Deadline banner */}
      <div className={styles.deadlineBanner}>
        <div className={styles.deadlineInner}>
          <span className={styles.deadlineLabel}>Priority Application Deadline</span>
          <span className={styles.deadlineDate}>December 15, 2025</span>
          <span className={styles.deadlineNote}>Rolling admissions continue until all places are filled.</span>
        </div>
      </div>

      {/* Steps */}
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="How to Apply" title="Our Admissions Process" centered />
          <div className={styles.steps}>
            {STEPS.map((s, i) => (
              <div key={s.num} className={styles.step}>
                <div className={styles.stepNum}>{s.num}</div>
                {i < STEPS.length - 1 && <div className={styles.stepLine} aria-hidden="true" />}
                <div className={styles.stepContent}>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="section bg-surface-2">
        <div className="container">
          <SectionHeader eyebrow="What We Look For" title="Admissions Requirements" centered />
          <div className={styles.reqGrid}>
            {[
              { title: 'Academic Record', desc: 'Consistent performance across core subjects over the last two years. We look for strong marks in Math, English, and Sciences.' },
              { title: 'Personal Statement', desc: 'A 500–700 word essay reflecting on your ambitions, interests, and why Westbrook is the right fit for you.' },
              { title: 'Teacher Recommendation', desc: 'One recommendation from a current or recent subject teacher who can speak to your academic potential and character.' },
              { title: 'Assessment Day', desc: 'Shortlisted applicants attend an on-campus Assessment Day including written exercises, group tasks, and a panel interview.' },
            ].map((r) => (
              <div key={r.title} className={styles.reqCard}>
                <h3 className={styles.reqTitle}>{r.title}</h3>
                <p className={styles.reqDesc}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <SectionHeader eyebrow="Common Questions" title="Frequently Asked Questions" centered />
          <div className={styles.faqList}>
            {FAQS.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${styles.admCta} section`}>
        <div className="container">
          <div className={styles.admCtaInner} id="apply">
            <SectionHeader
              eyebrow="Ready to Apply?"
              title="Start Your Application Today"
              subtitle="Our online application takes approximately 30 minutes. Have your academic transcripts and personal statement ready before you begin."
              light
              centered
            />
            <div className={styles.admCtaActions}>
              <Button as="a" href="#" variant="primary" size="lg">Open Application Portal <ArrowRight size={18} /></Button>
              <Button as={Link} to="/contact" variant="outline-white" size="lg">Contact Admissions</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
