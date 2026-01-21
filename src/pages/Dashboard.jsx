
import React, { useState } from 'react';
import Header from '../components/header/Header';
import StatsCard from '../components/dashboard/StatsCard';
import LineChart from '../components/dashboard/LineChart';
import DonutChart from '../components/dashboard/DonutChart';
import MarketTable from '../components/dashboard/MarketTable';
import styles from './Dashboard.module.css';

// SVG ICONS
const icons = {
  startups: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#22c55e"/><path d="M14 7v14M7 14h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/></svg>
  ),
  investors: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#3b82f6"/><circle cx="14" cy="11" r="4" fill="#fff"/><rect x="8" y="17" width="12" height="4" rx="2" fill="#fff"/></svg>
  ),
  tokenized: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#f59e0b"/><circle cx="14" cy="14" r="6" stroke="#fff" strokeWidth="2.5"/><circle cx="14" cy="14" r="2" fill="#fff"/></svg>
  ),
  zakat: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#a78bfa"/><path d="M14 7v14M7 14h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/><circle cx="14" cy="14" r="6" stroke="#fff" strokeWidth="2.5"/></svg>
  ),
};

export default function Dashboard({ sidebarCollapsed, isDarkMode, toggleTheme }) {
  // Chart data
  const fundingData = [
    { name: 'Jan', value: 50 },
    { name: 'Feb', value: 80 },
    { name: 'Mar', value: 140 },
    { name: 'Apr', value: 100 },
    { name: 'May', value: 110 },
    { name: 'Jun', value: 90 },
    { name: 'Jul', value: 120 },
    { name: 'Aug', value: 100 },
    { name: 'Sep', value: 180 },
  ];
  const donutData = [
    { name: 'Tokenized', value: 50 },
    { name: 'Not Tokenized', value: 50 },
  ];
  const donutLegend = [
    { label: 'Startup Tokenized' },
    { label: 'Not Tokenized' },
  ];
  const [pillActive, setPillActive] = useState(6); // Jul
  // Table data
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState([
    { value: 'Lable', options: ['Lable'] },
    { value: 'Lable', options: ['Lable'] },
    { value: 'Lable', options: ['Lable'] },
  ]);
  const [page, setPage] = useState(1);
  const tableData = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#fde68a"/><path d="M14 7v14M7 14h14" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/></svg>
      ),
      iconBg: '#fef3c7',
      name: 'Aurivox',
      symbol: 'AVX',
      price: 200000,
      changePct: -1.32,
      changeUsd: -0.057,
      marketcap: 213.8,
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#a5b4fc"/><path d="M14 7v14M7 14h14" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round"/></svg>
      ),
      iconBg: '#e0e7ff',
      name: 'Eminar',
      symbol: 'EMN',
      price: 200000,
      changePct: 1.32,
      changeUsd: 0.146,
      marketcap: 245.8,
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#bbf7d0"/><path d="M14 7v14M7 14h14" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/></svg>
      ),
      iconBg: '#bbf7d0',
      name: 'Xenara',
      symbol: 'XNR',
      price: 200000,
      changePct: 1.32,
      changeUsd: 0.45,
      marketcap: 245.8,
    },
  ];
  // Handlers
  const handleFilter = (idx, value) => {
    setFilters(f => f.map((filt, i) => i === idx ? { ...filt, value } : filt));
  };
  const handleSearch = value => setSearch(value);
  const handlePage = p => setPage(p);

  return (
    <>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <main className={styles.dashboardMain + (sidebarCollapsed ? ' ' + styles.collapsed : '')}>
        <section className={styles.titleSection}>
          <h1 className={styles.title}>Dashboard</h1>
          <div className={styles.subtitle}>Overview of your startup acquisition marketplace</div>
        </section>
        <section className={styles.statsRow}>
          <StatsCard icon={icons.startups} label="Total Startups" value="87" change="+12%" changeType="up" iconBg="#22c55e" />
          <StatsCard icon={icons.investors} label="Active Investors" value="1,258" change="+12%" changeType="up" iconBg="#3b82f6" />
          <StatsCard icon={icons.tokenized} label="Tokenized Startups" value="34" change="+12%" changeType="up" iconBg="#f59e0b" />
          <StatsCard icon={icons.zakat} label="Zakat Pending" value="$42.5k" change="-12%" changeType="down" iconBg="#a78bfa" />
        </section>
        <section className={styles.heroRow}>
          <div className={styles.heroBanner}>
            <div className={styles.heroText}>
              <h2>Securely Invest your money</h2>
              <div className={styles.heroSubtitle}>You can start your journey here</div>
              <div className={styles.heroDate}>20th October, 2025</div>
              <button className={styles.heroBtn}>+ Create your fund</button>
            </div>
            <div className={styles.heroImg} />
          </div>
          <div className={styles.rightCards}>
            <div className={styles.investmentCard}>
              <div className={styles.investmentTitle}>Total Investment <span className={styles.infoIcon}>i</span></div>
              <div className={styles.investmentAmount}>$94,127</div>
              <LineChart data={fundingData} height={90} color="#fbbf24" />
              <div className={styles.monthSelector}>
                {['Jan','Feb','Mar','Apr','May','Jun','Jul'].map((m, i) => (
                  <span key={m} className={i === 5 ? styles.monthActive : styles.month}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className={styles.middleRow}>
          <div className={styles.fundingTrend}>
            <div className={styles.sectionTitle}>Monthly Funding Trend ($K) <span className={styles.infoIcon}>i</span></div>
            <LineChart data={fundingData} pills={[...fundingData.map(d => d.name)]} pillActive={pillActive} onPillClick={setPillActive} />
          </div>
          <div className={styles.tokenizationStatus}>
            <div className={styles.sectionTitle}>Tokenization Status <span className={styles.infoIcon}>Monthly</span></div>
            <DonutChart value={50} data={donutData} legend={donutLegend} />
          </div>
        </section>
        <section className={styles.marketOverview}>
          <div className={styles.sectionTitle}>Market Overview</div>
          <div className={styles.sectionSubtitle}>Comprehensive token statistics trading information</div>
          <MarketTable
            data={tableData}
            filters={filters}
            onFilter={handleFilter}
            onSearch={handleSearch}
            search={search}
            page={page}
            onPage={handlePage}
            totalPages={20}
          />
        </section>
      </main>
    </>
  );
}

