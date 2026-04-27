import React from 'react';
import Image from 'next/image';
import styles from './DoctorsSection.module.css';

const doctors = [
  {
    name: "Dr. Sarah Jenkins",
    specialty: "Clinical Psychologist",
    image: "/doctor_1.png",
    bio: "Specializes in anxiety disorders and cognitive behavioral therapy with over 12 years of clinical experience."
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Couples Therapist",
    image: "/doctor_2.png",
    bio: "Focuses on relationship counseling and family dynamics, helping couples build stronger, lasting connections."
  },
  {
    name: "Dr. Robert Carter",
    specialty: "Psychiatrist",
    image: "/doctor_3.png",
    bio: "Dedicated to adult and elderly mental health, providing compassionate ongoing care, assessment, and medication management."
  }
];

export default function DoctorsSection() {
  return (
    <section className={styles.doctorsSection}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          Doctors who listen, <span className={styles.highlight}>Experts you can trust</span>
        </h2>
      </div>

      <div className={styles.grid}>
        {doctors.map((doc, idx) => (
          <div key={idx} className={styles.card}>
            <div className={styles.imageWrapper}>
              <Image 
                src={doc.image} 
                alt={doc.name} 
                fill
                className={styles.image}
              />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.name}>{doc.name}</h3>
              <h4 className={styles.specialty}>{doc.specialty}</h4>
              <p className={styles.bio}>{doc.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
