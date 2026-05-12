import { Link } from 'react-router-dom';
import { ArrowRight, Play, Star, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import { STATS } from '../data/stats';
import { PROGRAMS } from '../data/programs';
import { NEWS } from '../data/news';
import { TESTIMONIALS } from '../data/testimonials';
import styles from './Home.module.css';

/* ── Hero ──────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className={styles.hero} aria-label="Welcome to Westbrook Academy">
      <div className={styles.heroOverlay} />
      <div className={styles.heroContent}>
        <div className={styles.heroInner}>
          <span className={styles.heroBadge}>
            <Star size={12} fill="currentColor" /> Ranked #1 School in Springfield — 2025
          </span>
          <h1 className={styles.heroTitle}>
            Where Excellence<br />
            <em>Meets Opportunity</em>
          </h1>
          <p className={styles.heroSub}>
            Westbrook Academy provides a world-class education for Grades 6–12,
            preparing students to lead, create, and contribute to a complex global society.
          </p>
          <div className={styles.heroActions}>
            <Button as={Link} to="/admissions" variant="primary" size="lg">
              Apply for 2026–27 <ArrowRight size={18} />
            </Button>
            <Button as={Link} to="/about" variant="outline-white" size="lg">
              Explore Our School
            </Button>
          </div>
          <div className={styles.heroTrust}>
            <div className={styles.heroAvatars}>
              {['AJ', 'DP', 'IR', 'MK'].map((i) => (
                <div key={i} className={styles.heroAvatar}>{i}</div>
              ))}
            </div>
            <p className={styles.heroTrustText}>
              Trusted by <strong>1,850+</strong> families across Springfield
            </p>
          </div>
        </div>
      </div>

      {/* Decorative gradient blobs */}
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />
    </section>
  );
}

/* ── Stats bar ──────────────────────────────────────────────── */
function StatsBar() {
  return (
    <section className={styles.statsBar} aria-label="School statistics">
      <div className={styles.statsInner}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Programs ────────────────────────────────────────────────── */
function Programs() {
  return (
    <section className={`${styles.programs} section`} id="programs">
      <div className="container">
        <SectionHeader
          eyebrow="Academic Excellence"
          title="Programmes That Inspire"
          subtitle="From cutting-edge STEM labs to world-class arts facilities, our curriculum is designed to nurture every student's unique potential."
          centered
        />
        <div className={styles.programsGrid}>
          {PROGRAMS.map((p) => {
            const Icon = Icons[p.icon] || Icons.BookOpen;
            return (
              <article key={p.id} className={styles.programCard} style={{ '--prog-color': p.color }}>
                <div className={styles.programIconWrap}>
                  <Icon size={24} />
                </div>
                <div>
                  <Badge color={p.color}>{p.tag}</Badge>
                  <h3 className={styles.programTitle}>{p.title}</h3>
                  <p className={styles.programDesc}>{p.description}</p>
                </div>
                <Link to="/academics" className={styles.programLink} aria-label={`Learn more about ${p.title}`}>
                  Learn more <ChevronRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
        <div className={styles.programsCta}>
          <Button as={Link} to="/academics" variant="secondary" size="lg">
            View All Programmes <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ── About strip ─────────────────────────────────────────────── */
function AboutStrip() {
  return (
    <section className={`${styles.about} section`}>
      <div className="container">
        <div className={styles.aboutGrid}>
          <div className={styles.aboutVisual}>
            <div className={styles.aboutImgPlaceholder}>
              <div className={styles.aboutImgInner}>
                <span className={styles.aboutImgLabel}>Since 1981</span>
              </div>
            </div>
            <div className={styles.aboutFloatCard}>
              <span className={styles.aboutFloatNum}>97%</span>
              <span className={styles.aboutFloatText}>College Acceptance Rate</span>
            </div>
          </div>
          <div className={styles.aboutContent}>
            <SectionHeader
              eyebrow="Our Story"
              title="Four Decades of Transforming Lives"
              subtitle="Founded in 1981, Westbrook Academy began as a small community school with a bold vision: that every student, regardless of background, deserves an education that challenges, inspires, and empowers."
            />
            <ul className={styles.aboutPoints}>
              {[
                'International Baccalaureate & AP Diploma pathways',
                'Award-winning fine arts and music conservatory',
                'State-of-the-art STEM research laboratories',
                'Expert faculty with an average of 14 years of experience',
              ].map((pt) => (
                <li key={pt} className={styles.aboutPoint}>
                  <span className={styles.aboutCheck}>✓</span>
                  {pt}
                </li>
              ))}
            </ul>
            <div className={styles.aboutActions}>
              <Button as={Link} to="/about" variant="secondary" size="md">
                Our Story <ArrowRight size={16} />
              </Button>
              <Button as={Link} to="/admissions" variant="outline" size="md">
                Admissions Info
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ────────────────────────────────────────────── */
function Testimonials() {
  return (
    <section className={`${styles.testimonials} section bg-primary`}>
      <div className="container">
        <SectionHeader
          eyebrow="Alumni Voices"
          title="What Our Graduates Say"
          centered
          light
        />
        <div className={styles.testimonialsGrid}>
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.id} className={styles.testimonialCard}>
              <div className={styles.testimonialStars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className={styles.testimonialQuote}>&ldquo;{t.quote}&rdquo;</p>
              <footer className={styles.testimonialFooter}>
                <div className={styles.testimonialAvatar}>{t.initials}</div>
                <div>
                  <cite className={styles.testimonialName}>{t.name}</cite>
                  <span className={styles.testimonialRole}>{t.role}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── News preview ────────────────────────────────────────────── */
function NewsPreview() {
  const recent = NEWS.slice(0, 3);
  return (
    <section className={`${styles.newsPreview} section bg-surface-2`}>
      <div className="container">
        <div className={styles.newsHeader}>
          <SectionHeader
            eyebrow="Latest News"
            title="From Our Community"
          />
          <Button as={Link} to="/news" variant="outline" size="sm">
            All News <ArrowRight size={15} />
          </Button>
        </div>
        <div className={styles.newsGrid}>
          {recent.map((item, i) => (
            <article key={item.id} className={`${styles.newsCard} ${i === 0 ? styles.newsCardFeatured : ''}`}>
              <div className={styles.newsCardImg} aria-hidden="true">
                <div className={styles.newsImgInner} />
                <Badge color={
                  item.category === 'Achievement' ? '#c8922a' :
                  item.category === 'Academics'   ? '#0f2d5e' :
                  item.category === 'Athletics'   ? '#16a34a' : '#0284c7'
                }>{item.category}</Badge>
              </div>
              <div className={styles.newsCardBody}>
                <div className={styles.newsMeta}>
                  <time dateTime={item.date} className={styles.newsDate}>
                    {new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </time>
                  <span className={styles.newsReadTime}>{item.readTime}</span>
                </div>
                <h3 className={styles.newsTitle}>{item.title}</h3>
                <p className={styles.newsExcerpt}>{item.excerpt}</p>
                <Link to="/news" className={styles.newsReadMore}>
                  Read more <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA banner ──────────────────────────────────────────────── */
function CtaBanner() {
  return (
    <section className={styles.ctaBanner} aria-label="Admissions call to action">
      <div className={styles.ctaInner}>
        <h2 className={styles.ctaTitle}>
          Ready to Join the <em>Westbrook Family?</em>
        </h2>
        <p className={styles.ctaSub}>
          Applications for the 2026–27 academic year are now open. Limited spaces available — apply early.
        </p>
        <div className={styles.ctaActions}>
          <Button as={Link} to="/admissions" variant="primary" size="lg">
            Start Your Application <ArrowRight size={18} />
          </Button>
          <Button as={Link} to="/contact" variant="outline-white" size="lg">
            Book a School Tour
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Programs />
      <AboutStrip />
      <Testimonials />
      <NewsPreview />
      <CtaBanner />
    </>
  );
}
