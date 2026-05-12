import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, BookOpen, Heart } from 'lucide-react';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import styles from './About.module.css';

const TIMELINE = [
  { year: '1981', title: 'Foundation', desc: 'Westbrook Academy opens its doors with 120 students and a founding faculty of 12 dedicated educators.' },
  { year: '1993', title: 'Campus Expansion', desc: 'New science wing and performing arts centre constructed, doubling the school\'s facility footprint.' },
  { year: '2001', title: 'IB Authorisation', desc: 'Westbrook becomes the first school in Springfield to offer the International Baccalaureate Diploma Programme.' },
  { year: '2012', title: 'STEM Centre Opens', desc: 'State-of-the-art STEM Research Centre opens, housing advanced laboratories for biology, chemistry, and engineering.' },
  { year: '2019', title: 'National Recognition', desc: 'Named one of America\'s Top 100 STEM Schools by the National Science Foundation.' },
  { year: '2024', title: 'Digital Innovation', desc: 'Launch of the 1:1 device programme and AI-integrated curriculum across all grade levels.' },
];

const LEADERSHIP = [
  { name: 'Dr. Margaret Chen', role: 'Principal', dept: 'School Leadership', initials: 'MC' },
  { name: 'Mr. Robert Osei',   role: 'Vice Principal – Academics', dept: 'Curriculum & Standards', initials: 'RO' },
  { name: 'Ms. Sarah Kovacs',  role: 'Vice Principal – Student Life', dept: 'Wellbeing & Culture', initials: 'SK' },
  { name: 'Dr. Anthony Reyes', role: 'Dean of Academics', dept: 'Instruction & Assessment', initials: 'AR' },
];

const VALUES = [
  { icon: BookOpen, title: 'Academic Rigour', desc: 'We challenge every student to reach their intellectual potential through ambitious, evidence-based curriculum.' },
  { icon: Heart,    title: 'Character First', desc: "We cultivate integrity, empathy, and resilience as the foundation for every student's personal and academic journey." },
  { icon: Users,    title: 'Inclusive Community', desc: 'We celebrate diversity and create a welcoming environment where every voice is heard and valued.' },
  { icon: Award,    title: 'Pursuit of Excellence', desc: 'We set high expectations and provide the support structure for every student to achieve extraordinary outcomes.' },
];

export default function About() {
  return (
    <>
      {/* Page header */}
      <section className={styles.pageHeader}>
        <div className={styles.pageHeaderInner}>
          <span className={styles.eyebrow}>About Westbrook</span>
          <h1 className={styles.pageTitle}>A Legacy of Learning,<br /><em>A Future of Leaders</em></h1>
          <p className={styles.pageSub}>
            For over four decades, Westbrook Academy has been Springfield's premier institution for transformative education — where curiosity is nurtured, excellence is expected, and every student is known by name.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={`${styles.mission} section`}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <span className={styles.missionLabel}>Our Mission</span>
              <p className={styles.missionText}>
                To provide an exceptional, holistic education that develops intellectually curious, ethically grounded, and globally aware graduates who make meaningful contributions to society.
              </p>
            </div>
            <div className={`${styles.missionCard} ${styles.missionCardAccent}`}>
              <span className={styles.missionLabel}>Our Vision</span>
              <p className={styles.missionText}>
                To be the leading model for transformative K–12 education — recognised nationally for our commitment to innovation, inclusion, and the enduring success of every learner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={`section bg-surface-2`}>
        <div className="container">
          <SectionHeader eyebrow="What We Stand For" title="Our Core Values" centered />
          <div className={styles.valuesGrid}>
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className={styles.valueCard}>
                <div className={styles.valueIcon}><Icon size={26} /></div>
                <h3 className={styles.valueTitle}>{title}</h3>
                <p className={styles.valueDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className={`section`}>
        <div className="container">
          <SectionHeader eyebrow="Our Journey" title="43 Years of Milestones" centered />
          <div className={styles.timeline}>
            {TIMELINE.map((item, i) => (
              <div key={item.year} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.timelineLeft : styles.timelineRight}`}>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <h3 className={styles.timelineTitle}>{item.title}</h3>
                  <p className={styles.timelineDesc}>{item.desc}</p>
                </div>
                <div className={styles.timelineDot} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className={`section bg-surface-2`}>
        <div className="container">
          <SectionHeader eyebrow="School Leadership" title="Meet Our Leadership Team" centered />
          <div className={styles.leaderGrid}>
            {LEADERSHIP.map((l) => (
              <div key={l.name} className={styles.leaderCard}>
                <div className={styles.leaderAvatar}>{l.initials}</div>
                <div className={styles.leaderInfo}>
                  <h3 className={styles.leaderName}>{l.name}</h3>
                  <p className={styles.leaderRole}>{l.role}</p>
                  <span className={styles.leaderDept}>{l.dept}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${styles.aboutCta} section`}>
        <div className="container">
          <div className={styles.aboutCtaInner}>
            <div>
              <h2 className={styles.aboutCtaTitle}>Come See Westbrook for Yourself</h2>
              <p className={styles.aboutCtaSub}>Schedule a campus tour and experience the Westbrook difference in person.</p>
            </div>
            <div className={styles.aboutCtaActions}>
              <Button as={Link} to="/contact" variant="primary" size="lg">Book a Tour <ArrowRight size={16} /></Button>
              <Button as={Link} to="/admissions" variant="outline" size="lg">Apply Now</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
