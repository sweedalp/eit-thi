import styles from './StatsCard.module.css';

export default function StatsCard({ icon, title, count, badge, badgeType, description, onClick }) {
  return (
    <div className={styles.card} tabIndex={0} role="button" onClick={onClick}>
      <div className={styles.iconWrap}>{icon}</div>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{title}</span>
          <span className={styles.count}>{count}</span>
        </div>
        <div className={styles.descRow}>
          <span className={styles.desc}>{description}</span>
          <span className={styles.badge + ' ' + styles[badgeType]}>{badge}</span>
        </div>
      </div>
    </div>
  );
}
