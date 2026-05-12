import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import * as Icons from 'lucide-react';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import { PROGRAMS } from '../data/programs';
import styles from './Academics.module.css';

const AP_COURSES = [
  'AP Biology', 'AP Chemistry', 'AP Physics C', 'AP Computer Science A',
  'AP Calculus BC', 'AP Statistics', 'AP English Literature', 'AP US History',
  'AP World History', 'AP Psychology', 'AP Spanish Language', 'AP Art History',
];

export default function Academics() {
  return (
    <>
      <section className={styles.pageHeader}>
        <div className={styles.pageHeaderInner}>
          <span className={styles.eyebrow}>Academic Programmes</span>
          <h1 className={styles.pageTitle}>A Curriculum Built for<br /><em>the Future</em></h1>
          <p className={styles.pageSub}>
            Rigorous, relevant, and inspiring — our academic programmes equip students with the knowledge, skills, and mindset to succeed in university, career, and life.
          </p>
        </div>
      </section>

      {/* Overview strip */}
      <section className={`${styles.overviewStrip} section--sm`}>
        <div className="container">
          <div className={styles.overviewGrid}>
            {[
              { num: '6', label: 'Departments' },
              { num: '12', label: 'AP Courses Offered' },
              { num: '1:14', label: 'Student-to-Teacher Ratio' },
              { num: '98%', label: 'Students Pass AP Exams' },
            ].map((s) => (
              <div key={s.label} className={styles.overviewStat}>
                <span className={styles.overviewNum}>{s.num}</span>
                <span className={styles.overviewLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme cards */}
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Departments" title="Our Six Academic Departments" centered />
          <div className={styles.programGrid}>
            {PROGRAMS.map((p) => {
              const Icon = Icons[p.icon] || Icons.BookOpen;
              return (
                <article key={p.id} className={styles.programCard} style={{ '--prog-color': p.color }}>
                  <div className={styles.programHeader}>
                    <div className={styles.programIcon}><Icon size={22} /></div>
                    <Badge color={p.color}>{p.tag}</Badge>
                  </div>
                  <h3 className={styles.programTitle}>{p.title}</h3>
                  <p className={styles.programDesc}>{p.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AP Courses */}
      <section className="section bg-surface-2">
        <div className="container">
          <SectionHeader
            eyebrow="Advanced Placement"
            title="AP & Honours Courses"
            subtitle="Westbrook offers 12 Advanced Placement courses across all departments, giving students the opportunity to earn college credit while still in high school."
            centered
          />
          <div className={styles.apGrid}>
            {AP_COURSES.map((c) => (
              <div key={c} className={styles.apCourse}>
                <CheckCircle size={16} className={styles.apCheck} />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IB Programme */}
      <section className="section">
        <div className="container">
          <div className={styles.ibGrid}>
            <div>
              <SectionHeader
                eyebrow="International Baccalaureate"
                title="IB Diploma Programme"
                subtitle="Westbrook is an authorised IB World School. The IB Diploma Programme is a rigorous two-year curriculum for students in Grades 11–12, recognised by universities worldwide."
              />
              <ul className={styles.ibPoints}>
                {[
                  'Theory of Knowledge (TOK) seminar',
                  'Extended Essay — 4,000-word independent research',
                  'Creativity, Activity, Service (CAS) hours',
                  'Six subject groups across sciences, humanities, and arts',
                  'Recognised by 4,000+ universities in 155 countries',
                ].map((pt) => (
                  <li key={pt} className={styles.ibPoint}>
                    <CheckCircle size={16} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Button as={Link} to="/admissions" variant="secondary" size="md">
                Apply for IB <ArrowRight size={16} />
              </Button>
            </div>
            <div className={styles.ibVisual}>
              <div className={styles.ibBadge}>
                <span className={styles.ibBadgeNum}>IB</span>
                <span className={styles.ibBadgeLabel}>World School</span>
              </div>
              <p className={styles.ibQuote}>"The IB programme at Westbrook opened doors I never imagined. It prepared me completely for Oxford."</p>
              <span className={styles.ibAttrib}>— Daniel Park, Class of 2022</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
