import React from 'react';
import styles from './InternshipCard.module.css';

export default function InternshipCard({ internship }) {
  const logoUrl = internship.company_logo
    ? `https://internshala.com/cached_uploads/logo/${internship.company_logo}`
    : '';

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleBlock}>
          <h3 className={styles.title}>{internship.profile_name}</h3>
          <div className={styles.companyRow}>
            <p className={styles.company}>{internship.company_name}</p>
            {internship.is_active && <span className={styles.badge}>Actively hiring</span>}
          </div>
        </div>
        <div className={styles.logoWrap}>
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${internship.company_name} logo`}
              className={styles.logo}
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className={styles.logoFallback}>🏢</div>
          )}
        </div>
      </div>

      <div className={styles.metaRow}>
        <div className={styles.metaItem}>
          <span className={styles.metaIcon}>📍</span>
          <span>{internship.location_names.length > 0 ? internship.location_names.join(', ') : 'Location not specified'}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaIcon}>💰</span>
          <span>{internship.stipend?.salary || 'Unpaid'}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaIcon}>📅</span>
          <span>{internship.duration}</span>
        </div>
      </div>

      <div className={styles.descriptionRow}>
        <span className={styles.metaIcon}>📄</span>
        <span className={styles.descriptionText}>
          Role &amp; responsibilities Assist in processing vendor invoices and payment requests Verify invoices...
        </span>
      </div>

      <div className={styles.skillsRow}>
        <span>Accounting</span>
        <span className={styles.dot}></span>
        <span>MS-Excel</span>
        <span className={styles.dot}></span>
        <span>Data entry</span>
        <span className={styles.dot}></span>
        <span>MIS</span>
        <span className={styles.dot}></span>
        <span>Report Generation</span>
      </div>

      <div className={styles.footerRow}>
        <div className={styles.timePill}>Few hours ago</div>
        <div className={styles.applicantPill}>Be an early applicant</div>
      </div>
    </article>
  );
}
