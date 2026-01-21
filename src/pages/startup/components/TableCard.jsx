import styles from './TableCard.module.css';

export default function TableCard({ children }) {
  return (
    <div className={styles.card}>
      {children}
    </div>
  );
}
