import styles from './Pagination.module.css';

export default function Pagination({ page, totalPages, setPage, results }) {
  return (
    <div className={styles.paginationWrap}>
      <div className={styles.results}>Showing <span>{results}</span> / 1280 Results</div>
      <div className={styles.pagination}>
        <button className={styles.arrow} onClick={() => setPage(page - 1)} disabled={page === 1}>&lt;</button>
        {[1, 2, 3].map(p => (
          <button key={p} className={styles.page + ' ' + (page === p ? styles.active : '')} onClick={() => setPage(p)}>{p}</button>
        ))}
        <span className={styles.ellipsis}>...</span>
        <button className={styles.page} onClick={() => setPage(totalPages)}>{totalPages}</button>
        <button className={styles.arrow} onClick={() => setPage(page + 1)} disabled={page === totalPages}>&gt;</button>
      </div>
    </div>
  );
}
