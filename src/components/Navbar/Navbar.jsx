import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <div className={styles.brandGroup}>
          <button 
            className={styles.menuToggle} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          
          <a href="/" className={styles.logo}>
            <span className={styles.logoPrimary}>intern</span>
            <span className={styles.logoSecondary}>shala</span>
          </a>
        </div>

        <nav className={`${styles.navLinks} ${mobileMenuOpen ? styles.navLinksActive : ''}`}>
          <div className={`${styles.navItem} ${styles.active}`}>
            <a href="#internships">Internships</a>
            <ChevronDown size={14} className={styles.chevron} />
          </div>
          <div className={styles.navItem}>
            <a href="#courses">Courses</a>
            <span className={styles.offerBadge}>OFFER</span>
            <ChevronDown size={14} className={styles.chevron} />
          </div>
          <div className={styles.navItem}>
            <a href="#jobs">Jobs</a>
            <ChevronDown size={14} className={styles.chevron} />
          </div>
          <span className={styles.divider}></span>
          <div className={styles.authGroup}>
            <button className={styles.loginBtn}>Login / Register</button>
          </div>
        </nav>
      </div>
    </header>
  );
}
