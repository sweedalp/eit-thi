import styles from './Filters.module.css';

export default function Filters({ stage, setStage, status, setStatus, search, setSearch }) {
  return (
    <div className={styles.filters}>
      <select className={styles.select} value={stage} onChange={e => setStage(e.target.value)}>
        <option value="">Stage</option>
        <option value="Series A">Series A</option>
        <option value="Series B">Series B</option>
        <option value="Seed">Seed</option>
        <option value="Pre-seed">Pre-seed</option>
      </select>
      <select className={styles.select} value={status} onChange={e => setStatus(e.target.value)}>
        <option value="">Status</option>
        <option value="Approved">Approved</option>
        <option value="Pending">Pending</option>
        <option value="Rejected">Rejected</option>
      </select>
      <input className={styles.search} type="text" placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} />
    </div>
  );
}
