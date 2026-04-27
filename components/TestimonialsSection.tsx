import React from 'react';
import styles from './TestimonialsSection.module.css';

const testimonials = [
  { id: 1, name: 'Robert Fox', role: 'Patient', text: "Dr. Gallardo's approach gave me the clarity and coping mechanisms I needed during a very dark time. The team is incredibly supportive.", initials: 'RF' },
  { id: 2, name: 'Guy Hawkins', role: 'Teacher', text: "I finally feel heard. The therapy sessions here go beyond mere symptom management and truly focus on deep, lasting emotional healing.", initials: 'GH' },
  { id: 3, name: 'Jacob Jones', role: 'Graphic Designer', text: "Booking an appointment was seamless, and the atmosphere in the clinic immediately puts you at ease. Truly life-changing care.", initials: 'JJ' },
  { id: 4, name: 'Kristin Watson', role: 'Mother of Two', text: "My struggles with postpartum anxiety were met with such deep empathy. I am so grateful to the entire psychiatric team.", initials: 'KW' },
  { id: 5, name: 'Cody Fisher', role: 'Software Engineer', text: "Managing severe burnout felt impossible until I started working with this clinic. I've regained my focus and motivation for life.", initials: 'CF' },
  { id: 6, name: 'Albert Flores', role: 'Small Business Owner', text: "The holistic methodologies they use here have helped me balance my professional stress and personal wellbeing remarkably.", initials: 'AF' },
  { id: 7, name: 'Ralph Edwards', role: 'Veteran', text: "After years of dealing with trauma, I've finally found a safe space. The personalized mental health care plans are meticulously designed.", initials: 'RE' },
  { id: 8, name: 'Floyd Miles', role: 'University Student', text: "The support resources and virtual sessions allowed me to seek help even during my most overwhelming and stressful academic weeks.", initials: 'FM' },
];

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFC107" stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

export default function TestimonialsSection() {
  return (
    <section className={styles.container}>
      <div className={styles.backgroundGlow}></div>
      <div className={styles.content}>
        <h2 className={styles.heading}>You're Not Alone, Hear From<br/>Our Community</h2>
        
        <div className={styles.grid}>
          {testimonials.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.header}>
                <div className={styles.avatar}>{item.initials}</div>
                <div className={styles.userInfo}>
                  <h4 className={styles.userName}>{item.name}</h4>
                  <span className={styles.userRole}>{item.role}</span>
                </div>
              </div>
              <p className={styles.text}>{item.text}</p>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon key={star} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
