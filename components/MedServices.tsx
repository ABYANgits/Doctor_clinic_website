import React from 'react';
import styles from './MedServices.module.css';

const services = [
  {
    num: "001",
    title: "Individual Therapy",
    sub: "Personalized care for your mental well-being",
    desc: "Work one-on-one with licensed therapists to address anxiety, depression, stress, or personal challenges — all in a safe, confidential space."
  },
  {
    num: "002",
    title: "Couples & Family Counseling",
    sub: "Stronger relationships through guided conversations",
    desc: "Navigate relationship struggles, parenting challenges, or family conflicts with structured, supportive sessions."
  },
  {
    num: "003",
    title: "Corporate Wellness Programs",
    sub: "Mental health solutions for modern teams",
    desc: "We design and deliver therapy access, workshops, and emotional resilience programs tailored to your company's workforce."
  },
  {
    num: "004",
    title: "Psychiatric Evaluation",
    sub: "Professional diagnosis and treatment plans",
    desc: "Our certified psychiatrists provide assessments, prescribe medication (if needed), and offer ongoing supervision and care."
  },
  {
    num: "005",
    title: "Online Therapy (Telehealth)",
    sub: "Support that fits your schedule",
    desc: "Book virtual appointments with your preferred therapist — from anywhere, on any device. Flexible, private, and secure."
  },
  {
    num: "006",
    title: "Stress & Burnout Management",
    sub: "Reclaim energy and emotional balance",
    desc: "Specialized programs for high-pressure lifestyles — ideal for professionals, students, and caregivers facing burnout."
  }
];

export default function MedServices() {
  return (
    <section className={styles.medServices}>
      {/* The fade transition bridging the Hero layout with this white section */}
      <div className={styles.fadeTransition}></div>
      
      <div className={styles.header}>
        <h2 className={styles.title}>Medical Services You<br/>Can Rely On</h2>
        <p className={styles.description}>
          Comprehensive healthcare solutions designed to keep you and your family healthy at every stage of life.
        </p>
      </div>

      <div className={styles.grid}>
        {services.map((service, idx) => (
          <div key={idx} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.starIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#0b0f19"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>
              </div>
              <span className={styles.cardNumber}>{service.num}</span>
            </div>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <h4 className={styles.cardSub}>{service.sub}</h4>
            <p className={styles.cardDesc}>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
