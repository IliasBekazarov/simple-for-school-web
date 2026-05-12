import { useState } from 'react';
import Badge from '../components/ui/Badge';
import SectionHeader from '../components/ui/SectionHeader';
import { NEWS, NEWS_CATEGORIES } from '../data/news';
import { ArrowRight } from 'lucide-react';
import styles from './News.module.css';

const BADGE_COLORS = {
  Achievement: '#c8922a',
  Academics:   '#0f2d5e',
  Athletics:   '#16a34a',
  Community:   '#0284c7',
};

export default function News() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? NEWS : NEWS.filter((n) => n.category === active);

  return (
    <>
      <section className={styles.pageHeader}>
        <div className={styles.pageHeaderInner}>
          <span className={styles.eyebrow}>News & Events</span>
          <h1 className={styles.pageTitle}>Stories From Our<br /><em>Community</em></h1>
          <p className={styles.pageSub}>
            Stay up to date with the latest news, achievements, events, and announcements from Westbrook Academy.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Category filter */}
          <div className={styles.filters} role="group" aria-label="Filter news by category">
            {NEWS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={[styles.filterBtn, active === cat ? styles.filterActive : ''].join(' ')}
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* News grid */}
          <div className={styles.newsGrid}>
            {filtered.map((item) => (
              <article key={item.id} className={styles.newsCard}>
                <div className={styles.newsCardImg}>
                  <div
                    className={styles.newsImgInner}
                    style={{ background: `linear-gradient(135deg, ${BADGE_COLORS[item.category] || '#0f2d5e'} 0%, color-mix(in srgb, ${BADGE_COLORS[item.category] || '#0f2d5e'} 60%, #000) 100%)` }}
                  />
                  <div className={styles.newsImgBadge}>
                    <Badge color={BADGE_COLORS[item.category]}>{item.category}</Badge>
                  </div>
                </div>
                <div className={styles.newsCardBody}>
                  <div className={styles.newsMeta}>
                    <time dateTime={item.date}>
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </time>
                    <span>{item.readTime}</span>
                  </div>
                  <h2 className={styles.newsTitle}>{item.title}</h2>
                  <p className={styles.newsExcerpt}>{item.excerpt}</p>
                  <div className={styles.newsFooter}>
                    <span className={styles.newsAuthor}>By {item.author}</span>
                    <a href="#" className={styles.newsReadMore}>
                      Read more <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className={styles.empty}>
              <p>No articles found in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
