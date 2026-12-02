import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const chapters = [
  {
    id: 1,
    label: 'The First Chapter',
    image: '/press/9.png',
    video: '/Homepage/Chapter_1_&_2/chapter_1_video.mp4',
    title: 'The Mehtab Ali Niazi Experience',
    subtitle: 'A Classical Rhapsody',
    date: '13 December 2025 · Qutub Minar',
    link: '/first-chapter',
    cta: 'Explore Chapter One',
  },
  {
    id: 2,
    label: 'The Second Chapter',
    image: '/chapter_one/finalhero.jpg',
    video: '/Homepage/Chapter_1_&_2/chapter_2_video.mp4',
    title: 'Rakesh Chaurasia & Friends',
    subtitle: 'Live the Legacy',
    date: '8 March 2026 · Qutub Minar',
    link: '/second-chapter',
    cta: 'Explore Chapter Two',
  },
  {
    id: 3,
    label: 'The Third Chapter',
    image: '/chapter_3/banner/8.png',
    title: 'Amrita Kaur — From Dusk to Dawn',
    subtitle: 'Live The Legacy',
    date: '11 October 2026 · Purana Qila',
    link: '/third-chapter',
    cta: 'Explore Chapter Three',
  },
  {
    id: 4,
    label: 'The Fourth Chapter',
    image: '/chapter_4/banner-landscape.jpg',
    title: 'Pt. Purbayan Chatterjee',
    subtitle: 'The Grand Sitar Ensemble',
    date: '20 December 2026 · Qutub Minar',
    link: '/fourth-chapter',
    cta: 'Explore Chapter Four',
  },
];

const ChapterShowcase = () => {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });
  const scrollRef = useRef(null);

  const scrollLeft  = () => scrollRef.current?.scrollBy({ left: -360, behavior: 'smooth' });
  const scrollRight = () => scrollRef.current?.scrollBy({ left: 360, behavior: 'smooth' });

  return (
    <section className="chapter-showcase" id="chapters" ref={ref}>
      <div className="chapter-showcase-header">
        <motion.span
          className="chapter-showcase-label"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
        EXPERIENCES
        </motion.span>
        <motion.h2
          className="chapter-showcase-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          The Chapters
        </motion.h2>
      </div>

      <div className="chapter-showcase-scroll-container">
        <button
          className="chapter-showcase-scroll-btn chapter-showcase-scroll-btn-left"
          onClick={scrollLeft}
          aria-label="Scroll to previous chapters"
          type="button"
        >
          ‹
        </button>

        <div className="chapter-showcase-grid" ref={scrollRef}>
          {chapters.map((chapter, i) => (
            <motion.div
              key={chapter.id}
              className="chapter-showcase-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 + i * 0.1 }}
            >
              <Link to={chapter.link} className="chapter-card-link-wrap">
                <div className="chapter-card-image-wrap">
                  {chapter.video ? (
                    <video
                      src={chapter.video}
                      className="chapter-card-image"
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster={chapter.image}
                    />
                  ) : (
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="chapter-card-image"
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="chapter-card-content">
                  <span className="chapter-card-label">{chapter.label}</span>
                  <h3 className="chapter-card-title">{chapter.title}</h3>
                  <p className="chapter-card-subtitle">{chapter.subtitle}</p>
                  <span className="chapter-card-date">{chapter.date}</span>
                  <span className="chapter-card-cta">
                    {chapter.cta} <span className="chapter-cta-arrow">→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <button
          className="chapter-showcase-scroll-btn chapter-showcase-scroll-btn-right"
          onClick={scrollRight}
          aria-label="Scroll to next chapters"
          type="button"
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default ChapterShowcase;
