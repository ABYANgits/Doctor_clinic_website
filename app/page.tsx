import Image from "next/image";
import styles from "./Hero.module.css";
import MedServices from "../components/MedServices";
import DoctorsSection from "../components/DoctorsSection";
import CtaSection from "../components/CtaSection";
import TestimonialsSection from "../components/TestimonialsSection";
import BookingSection from "../components/BookingSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.heroSection}>
          <div className={styles.heroBackground}></div>
          <header className={styles.header}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>
              </div>
              Dr. Felix Gallardo
            </div>
            
            {/* Desktop Navigation */}
            <nav className={styles.nav}>
              <a href="#" className={styles.active}>Home</a>
              <a href="#">About</a>
              <a href="#">Services</a>
              <a href="#">Doctors</a>
              <a href="#">Appointments</a>
              <a href="#">Resources</a>
              <a href="#">Contact</a>
            </nav>
            
            <button className={styles.headerBtn}>Book Appointment</button>

            {/* Mobile Nav Button */}
            <button className={styles.mobileMenuBtn}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
            </button>
          </header>

          <main className={styles.mainContent}>
            <div className={styles.leftCol}>
              <div className={styles.badge}>#1 Best Medical Center in the World</div>
              
              <h1 className={styles.headline}>We bring professional mental health support.</h1>
              
              <p className={styles.subhead}>
                Delivering comprehensive mental health support through our innovative platform that seamlessly connects your teams.
              </p>
              
              <div className={styles.actionGroup}>
                <button className={styles.btnOutline}>Get Started Now</button>
                <button className={styles.btnPrimary}>Book Appointment</button>
              </div>

              <div className={styles.timingBubble}>
                <div className={styles.timingIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div className={styles.timingText}>
                  <small>Clinic Timings</small>
                  <strong>10:00 AM to 7:00 PM</strong>
                </div>
              </div>              <div className={styles.howWeWork}>
                <div className={styles.playIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <span>How We Work</span>
              </div>
            </div>

            <div className={styles.rightCol}>
              <div className={styles.socials}>
                <a href="#">in</a>
                <a href="#">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="#">X</a>
              </div>

              <a href="tel:+13025550107" className={styles.phoneCard}>
                <div className={styles.phoneIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div className={styles.phoneText}>
                  <small>24 hour service</small>
                  <strong>(302) 555-0107</strong>
                </div>
              </a>

              <div className={styles.doctorImgContainer}>
                <Image 
                  src="/Doc_bgremoved.png" 
                  alt="Doctor" 
                  width={600} 
                  height={800} 
                  className={styles.doctorImg} 
                  priority 
                />
              </div>


            </div>
          </main>
          
          {/* WhatsApp Floating Button */}
          <a 
            href="https://wa.me/15551234567?text=Hello%20Dr.%20Gallardo,%20I%20would%20like%20to%20book%20an%20appointment!" 
            className={styles.whatsappFloat}
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <svg viewBox="0 0 24 24" fill="white" width="30" height="30">
              <path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.12.553 4.184 1.602 6L.518 24l6.125-1.606A11.96 11.96 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031S18.679 0 12.031 0zm-1.854 21.085c-1.802 0-3.568-.485-5.115-1.402l-.367-.217-3.801.996.996-3.801-.217-.367c-.917-1.547-1.402-3.313-1.402-5.115 0-5.513 4.487-10 10-10 5.513 0 10 4.487 10 10 0 5.513-4.487 10-10 10zm5.494-7.511c-.301-.151-1.782-.879-2.057-.98-.276-.1-.477-.151-.678.151-.201.301-.778.98-.954 1.18-.176.201-.352.226-.653.076-1.429-.714-2.454-1.282-3.411-2.946-.201-.352-.025-.528.125-.678.125-.125.301-.352.452-.528.151-.176.201-.301.301-.528.1-.201.05-.377-.025-.528-.076-.151-.678-1.633-.929-2.235-.251-.602-.502-.502-.678-.502-.176 0-.377 0-.578 0-.201 0-.528.076-.803.377-.276.301-1.054 1.03-1.054 2.511 0 1.482 1.079 2.913 1.229 3.114.151.201 2.122 3.238 5.14 4.544 1.957.848 2.656.904 3.158.753.502-.151 1.782-.728 2.033-1.431.251-.703.251-1.306.176-1.431-.076-.125-.276-.201-.578-.352z"/>
            </svg>
          </a>
        </div>
        <MedServices />
        <DoctorsSection />
        <CtaSection />
        <TestimonialsSection />
        <BookingSection />
        <Footer />
      </div>
    </div>
  );
}
