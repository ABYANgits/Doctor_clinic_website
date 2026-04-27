import React from 'react';
import styles from './BookingSection.module.css';

export default function BookingSection() {
  return (
    <section className={styles.bookingSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Seeking professional help is no weakness</h2>
        
        <div className={styles.contentWrapper}>
          <div className={styles.leftCol}>
            <form className={styles.formContainer}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="(555) 123-4567" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="description">Brief description of the problem</label>
                <textarea id="description" rows={4} placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>Book Appointment</button>
            </form>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.mapCard}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7775.349416677672!2d77.71880519999999!3d12.9926455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11d489dbdced%3A0x28c9430a67568023!2sAmaha%20Mental%20Health%20Centre%2C%20Whitefield!5e0!3m2!1sen!2sin!4v1777282343889!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
                className={styles.mapIframe}
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
