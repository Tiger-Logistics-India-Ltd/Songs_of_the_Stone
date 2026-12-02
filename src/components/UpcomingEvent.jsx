import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { CHAPTER_FOUR } from '../config/event';

/**
 * Upcoming Event Section (Home)
 *
 * Announces the next chapter — The Grand Sitar Ensemble, Pt. Purbayan
 * Chatterjee. The supplied key art already carries the artist name and
 * title, so nothing is overlaid on it; the date, venue and CTAs sit in an
 * editorial band below.
 *
 * Landscape key art on desktop, portrait key art on mobile (the landscape
 * lock-up becomes unreadable below ~700px).
 */
const UpcomingEvent = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="ue-section" id="upcoming" ref={ref}>
      <motion.div
        className="ue-header"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="ue-label">{CHAPTER_FOUR.chapter}</span>
        <h2 className="ue-heading">{CHAPTER_FOUR.title}</h2>
      </motion.div>

      <motion.div
        className="ue-banner-wrap"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.15 }}
      >
        <Link to="/fourth-chapter" className="ue-banner-link" aria-label="About the Event — The Grand Sitar Ensemble, Pt. Purbayan Chatterjee">
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet="/chapter_4/hero-poster.jpg"
            />
            <img
              src="/chapter_4/banner-landscape.jpg"
              alt="Pt. Purbayan Chatterjee — The Grand Sitar Ensemble, Songs of the Stone by Inkpot India"
              className="ue-banner-img"
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </Link>
      </motion.div>

      <motion.div
        className="ue-meta"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <div className="ue-meta-items">
          <div className="ue-meta-item">
            <span className="ue-meta-key">When</span>
            <span className="ue-meta-val">{CHAPTER_FOUR.dateLong}</span>
          </div>
          <div className="ue-meta-item">
            <span className="ue-meta-key">Where</span>
            <span className="ue-meta-val">{CHAPTER_FOUR.venue}</span>
          </div>
        </div>
      </motion.div>

      {/* Description sits under the meta row, with both actions beneath it */}
      <motion.div
        className="ue-description-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <h3 className="ue-description-heading">Description</h3>
        <p className="ue-description">
          Legendary sitar maestro Purbayan Chatterjee leads a grand ensemble of sitar players and
          additional musicians for Chapter 4 of Songs of the Stone, presented as part of the India
          Biennale 2026. Set against the illuminated splendour of the Qutub Minar, the evening
          brings together the richness of Indian classical music, the artistry of the sitar and
          the collective energy of a large-scale ensemble.
        </p>
        <div className="ue-actions">
          <a
            href={CHAPTER_FOUR.ticketUrl}
            className="ue-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Tickets on District <span className="ue-cta-arrow" aria-hidden="true">&rarr;</span>
          </a>
          <Link to={CHAPTER_FOUR.path} className="ue-cta ue-cta-ghost">
            Learn More About the Event <span className="ue-cta-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default UpcomingEvent;
