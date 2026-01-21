import React from 'react';
import styles from './StatsCard.module.css';

/**
 * StatsCard - Top row card for dashboard stats
 * @param {icon, label, value, change, changeType, bgColor, iconBg} props
 * changeType: 'up' | 'down'
 */
export default function StatsCard({ icon, label, value, change, changeType, bgColor, iconBg }) {
  return (
    <div className={styles.card} tabIndex={0}>
      <div className={styles.iconWrap} style={{ backgroundColor: iconBg }}>
        {icon}
      </div>
      <div className={styles.info}>
        <div className={styles.label}>{label}</div>
        <div className={styles.value}>{value}</div>
        <div className={styles.changeRow}>
          <span className={changeType === 'up' ? styles.up : styles.down}>
            {changeType === 'up' ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 11V3M7 3L3 7M7 3L11 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 3v8M7 11l4-4M7 11L3 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            )}
          </span>
          <span className={styles.percent}>{change}</span>
          <span className={styles.since}>vs last month</span>
        </div>
      </div>
    </div>
  );
}
