

import Header from '../../components/header/Header';
import styles from './Startup.module.css';
import StatsCard from './components/StatsCard';
import TableCard from './components/TableCard';
import DataTable from './components/DataTable';
import Filters from './components/Filters';
import Pagination from './components/Pagination';

export default function Startup({ sidebarCollapsed, isDarkMode, toggleTheme }) {
  const breadcrumb = (
    <div className="em-header-breadcrumb">
      <span className="em-breadcrumb-item">Dashboard</span>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="em-breadcrumb-arrow">
        <path d="M6 12L10 8L6 4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="em-breadcrumb-item em-breadcrumb-item--active">Startups</span>
    </div>
  );

  // State for filters and pagination
  const [stage, setStage] = React.useState("");
  const [status, setStatus] = React.useState("");
  const [search, setSearch] = React.useState("");
  const [page, setPage] = React.useState(1);

  // SVG icons for stats cards
  const iconPending = (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="12" fill="#ff9800"/><path d="M16 9v7l5 3" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
  );
  const iconApproved = (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="12" fill="#22c55e"/><path d="M10 17l4 4 8-8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
  );
  const iconRejected = (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="12" fill="#ff3b3b"/><path d="M12 12l8 8M20 12l-8 8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/></svg>
  );

  return (
    <>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} breadcrumb={breadcrumb} />
      <main className={styles.startupMain + (sidebarCollapsed ? ' ' + styles.collapsed : '')}>
        <section className={styles.headerSection}>
          <div className={styles.title}>Startups Overview</div>
          <div className={styles.subtitle}>Manage and monitor all startups on the platform</div>
        </section>
        <section className={styles.statsRow}>
          <StatsCard icon={iconPending} title="Pending Approval" count={2} badge="Action needed" badgeType="action" description="Awaiting review" />
          <StatsCard icon={iconApproved} title="Approved" count={2} badge="Verified" badgeType="verified" description="Active startups" />
          <StatsCard icon={iconRejected} title="Rejected" count={1} badge="Declined" badgeType="declined" description="Not qualified" />
        </section>
        <section className={styles.dataSection}>
          <TableCard>
            <div className={styles.dataTitle}>Data <span style={{marginLeft:4}}><svg width="16" height="16" fill="none" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#F3F4F6"/><path d="M8 5.333a.833.833 0 1 1 0 1.667.833.833 0 0 1 0-1.667Zm.833 3.334v2.5h-1.666v-2.5h1.666Z" fill="#6B7280"/></svg></span></div>
            <div className={styles.dataSubtitle}>Comprehensive token statistics trading information</div>
            <Filters stage={stage} setStage={setStage} status={status} setStatus={setStatus} search={search} setSearch={setSearch} />
            <DataTable />
            <Pagination page={page} totalPages={20} setPage={setPage} results={5} />
          </TableCard>
        </section>
      </main>
    </>
  );
}