import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ContactSection from '../components/ContactSection';
import { CHAPTER_FOUR } from '../config/event';

/**
 * Fourth Chapter Event Page — The Grand Sitar Ensemble, Pt. Purbayan Chatterjee
 *
 * This is an upcoming event (20 Dec 2026), so unlike the recap-style First/
 * Second/Third Chapter pages, this one keeps the ticket CTAs and a
 * "Register Your Interest" contact form.
 *
 * Sections:
 * 1. Hero video (shared with the home page, same as the other chapters)
 * 2. Opening text
 * 2b. Edge-to-edge landscape image
 * 3. Event — details left, key art right, with ticket CTAs
 * 4. Terms and Conditions (event-specific)
 * 5. Reserve an Experience form
 */

/* Event-specific terms — distinct from the site-wide Terms & Conditions page */
const eventTerms = [
  'Please carry a valid ID proof along with you.',
  'All ticket purchases are final and non-refundable. If an event is cancelled, you will receive a full refund. If an event is rescheduled, you may choose to retain your ticket for the rescheduled date or opt for a refund.',
  'Security procedures, including frisking, remain the right of the management.',
  'No dangerous or potentially hazardous objects including but not limited to weapons, knives, guns, fireworks, helmets, lazer devices, bottles and musical instruments will be allowed in the venue, and may be ejected with or without the owner from the venue.',
  'The sponsors / performers / organizers are not responsible for any injury or damage occurring due to the event. Any claims regarding the same would be settled in courts in Mumbai.',
  'People in an inebriated state may not be allowed entry.',
  'Organizers hold the right to deny late entry to the event.',
  'Venue rules apply.',
];

const FourthChapter = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ========== HERO VIDEO ==========
  const videoRef = useRef(null);

  // Parallax drift on the hero video
  useEffect(() => {
    const handleScroll = () => {
      if (videoRef.current) {
        videoRef.current.style.transform = `translateY(${window.scrollY * 0.5}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Force autoplay (mobile browsers need every one of these)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.setAttribute('playsinline', 'playsinline');
    video.setAttribute('webkit-playsinline', 'webkit-playsinline');
    video.setAttribute('muted', 'muted');
    video.volume = 0;
    video.load();

    let cancelled = false;
    const forcePlay = async () => {
      if (cancelled) return;
      try {
        video.muted = true;
        video.volume = 0;
        await video.play();
      } catch {
        setTimeout(forcePlay, 50);
      }
    };
    forcePlay();

    const playOnReady = () => { if (video.paused) forcePlay(); };
    video.addEventListener('loadeddata', playOnReady);
    video.addEventListener('canplay', playOnReady);

    return () => {
      cancelled = true;
      video.removeEventListener('loadeddata', playOnReady);
      video.removeEventListener('canplay', playOnReady);
    };
  }, []);

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.2, delay: 0.4, ease: 'easeOut' } },
  };

  const { ref: aboutRef, inView: aboutInView } = useInView({ threshold: 0.1, triggerOnce: true });

  const [termsOpen, setTermsOpen] = useState(false);

  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fourth-chapter-page">
      {/* ========== 1. HERO VIDEO ========== */}
      <section id="fc4-home" className="hero-featured">
        <video
          ref={videoRef}
          src="/Hero_Banner_Video/homapage.mp4"
          className="hero-featured-img"
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          webkit-playsinline="true"
          x5-playsinline="true"
          x5-video-player-type="h5"
          x5-video-player-fullscreen="false"
          x-webkit-airplay="true"
        />
        <div className="hero-text-overlay">
          <h1 className="hero-chapter-text">THE FOURTH CHAPTER</h1>
          <p className="hero-date-text">20 DEC 2026</p>
          <a
            href={CHAPTER_FOUR.ticketUrl}
            className="hero-ticket-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book tickets for ${CHAPTER_FOUR.title}, ${CHAPTER_FOUR.dateLong}`}
          >
            <span className="button-text">Book Tickets on District</span>
            <span className="button-arrow">→</span>
          </a>
        </div>
      </section>

      {/* ========== 2. OPENING TEXT ========== */}
      <section className="featured-category-section">
        <div className="featured-heading">
          <h3 className="featured-subtitle">IN DIALOGUE WITH TIME</h3>
          <h2 className="featured-title">Art. Architecture. Performance.</h2>
          <p className="featured-description">Songs of the Stone is Inkpot's journey into art, heritage, and the spaces between.</p>
        </div>
      </section>

      {/* ========== 2b. EDGE-TO-EDGE LANDSCAPE IMAGE ==========
          Breaks the hard white-to-linen seam between the opening text and
          the event section below (same role this section plays on
          Third Chapter). */}
      <section className="sc-landscape-section">
        <motion.div
          className="sc-landscape-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <img
            src="/chapter_4/banner-landscape.jpg"
            alt="The Grand Sitar Ensemble, led by Pt. Purbayan Chatterjee — Qutub Minar"
            className="sc-landscape-image sc-no-crop"
            loading="lazy"
          />
        </motion.div>
      </section>

      {/* ========== 3. EVENT — details left, key art right ========== */}
      <section id="fc4-events" className="events" ref={aboutRef}>
        <div className="container">
          <motion.div
            className="events-content"
            initial="hidden"
            animate={aboutInView ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.2 } },
            }}
          >
            <div className="events-grid">
              <div className="event-details">
                <div className="event-category">{CHAPTER_FOUR.chapter}</div>

                <h2 className="event-title">Pt. Purbayan Chatterjee</h2>

                <h3 className="event-subtitle">The Grand Sitar Ensemble</h3>

                <div className="event-date-time">
                  <span className="event-date">
                    20<sup>th</sup> December 2026
                  </span>
                  <div className="event-location">
                    <span className="event-location-text">Qutub Minar, New Delhi</span>
                  </div>
                </div>

                <p className="event-description">
                  Witness an extraordinary musical experience as legendary sitar maestro Purbayan
                  Chatterjee leads a grand ensemble of sitar players and additional musicians at
                  the iconic Qutub Minar. Bringing together the richness of Indian classical
                  music, the intricate artistry of the sitar and the collective energy of a
                  large-scale ensemble, the performance promises an evening of remarkable musical
                  depth and brilliance.
                </p>
                <p className="event-description">
                  As night descends, Qutub Minar comes alive in its illuminated splendour, with
                  its towering architecture and intricate stonework providing a magnificent
                  backdrop to the performance. Presented by Inkpot India's Songs of the Stone as
                  part of the India Biennale 2026, the evening brings together music, heritage
                  and architecture in a celebration that promises to be truly unforgettable.
                </p>
              </div>

              <motion.div className="event-video-container" variants={imageVariants}>
                <img
                  className="event-video"
                  src="/chapter_4/hero-poster.jpg"
                  alt="The Grand Sitar Ensemble — Pt. Purbayan Chatterjee, Event Poster"
                  loading="lazy"
                />
              </motion.div>

              <div className="event-cta-section">
                <div className="event-cta">
                  <a
                    href={CHAPTER_FOUR.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="event-btn"
                    aria-label={`Book tickets for ${CHAPTER_FOUR.title}`}
                  >
                    Book Tickets on District
                  </a>
                  <a href="#contact" className="event-btn event-btn-ghost" onClick={scrollToContact}>
                    Register Your Interest
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== 4. TERMS AND CONDITIONS ========== */}
      <section className="tc-terms">
        <div className="tc-terms-inner">
          <button
            type="button"
            className={`tc-terms-toggle${termsOpen ? ' tc-terms-open' : ''}`}
            onClick={() => setTermsOpen((open) => !open)}
            aria-expanded={termsOpen}
            aria-controls="tc-terms-panel"
          >
            <span className="tc-terms-heading">Terms and Conditions</span>
            <svg className="tc-terms-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            id="tc-terms-panel"
            className="tc-terms-panel"
            hidden={!termsOpen}
          >
            <ul className="tc-terms-list">
              {eventTerms.map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ========== 5. RESERVE AN EXPERIENCE ========== */}
      <ContactSection
        tag="Reserve Your Place"
        heading="Register Your Interest"
        submitLabel="Submit"
        eventName={CHAPTER_FOUR.title}
        image="/Contact_us_form/contact_us_form.jpeg"
        description={
          <>
            One evening, one ensemble &mdash; the sitar at the Qutub Minar on 20 December.
            Seating is limited and intimate by design.
            <br /><br />
            Share your details below and our team will get in touch to guide you through the next steps.
          </>
        }
      />
    </div>
  );
};

export default FourthChapter;
