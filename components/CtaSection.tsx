import React from 'react';
import styles from './CtaSection.module.css';

export default function CtaSection() {
  const cards = [
    { id: 1, text: "Find a specialist", subtext: "Browse our directory to find the perfect therapist match for your unique needs." },
    { id: 2, text: "Book an Appointment", subtext: "Pick a convenient time slot and schedule your session instantly online." },
    { id: 3, text: "Start your Healing Journey", subtext: "Begin your personalized therapy to achieve better mental health and wellbeing." }
  ];

  return (
    <section className={styles.ctaSection}>
      <h2 className={styles.heading}>It wont get easier than this to start your journey...</h2>
      <div className={styles.timingBubble}>
        <div className={styles.timingIcon}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div className={styles.timingText}>
          <small>Clinic Timings</small>
          <strong>10:00 AM to 7:00 PM</strong>
        </div>
      </div>
      <div className={styles.cardsContainer}>
        {cards.map((card) => (
          <div key={card.id} className={styles.card}>
            <div className={styles.bgNumber}>{card.id}</div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardText}>{card.text}</h3>
              <p className={styles.cardSubtext}>{card.subtext}</p>
              <button className={styles.learnMoreBtn}>Learn more</button>
            </div>
          </div>
        ))}
      </div>
      <button className={styles.getStartedBtn}>Get started</button>
    </section>
  );
}
