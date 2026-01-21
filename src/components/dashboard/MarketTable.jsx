import React from 'react';
import styles from './MarketTable.module.css';

export default function MarketTable({ data, filters, onFilter, onSearch, search, page, onPage, totalPages }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableHeader}>
        <div className={styles.filters}>
          {filters.map((f, idx) => (
            <select key={idx} className={styles.filter} value={f.value} onChange={e => onFilter(idx, e.target.value)}>
              {f.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          ))}
        </div>
        <input
          className={styles.search}
          type="text"
          placeholder="Search"
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
      </div>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Change(%)</th>
              <th>Change($)</th>
              <th>Marketcap</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={row.symbol} className={styles.row} tabIndex={0}>
                <td className={styles.nameCell}>
                  <span className={styles.iconWrap} style={{ background: row.iconBg }}>{row.icon}</span>
                  <span className={styles.nameText}>{row.name}</span>
                  <span className={styles.symbol}>{row.symbol}</span>
                </td>
                <td>${row.price.toLocaleString()}</td>
                <td className={row.changePct > 0 ? styles.up : styles.down}>{row.changePct > 0 ? '+' : ''}{row.changePct}%</td>
                <td className={row.changeUsd > 0 ? styles.up : styles.down}>{row.changeUsd > 0 ? '+' : ''}${row.changeUsd}</td>
                <td>${row.marketcap}M</td>
                <td>
                  <button className={styles.tradeBtn}>Trade</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.pagination}>
        <span>Showing <b>03</b> / 1280 Results</span>
        <div className={styles.pages}>
          <button onClick={() => onPage(page - 1)} disabled={page === 1}>&lt;</button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={page === i + 1 ? styles.activePage : ''}
              onClick={() => onPage(i + 1)}
            >{i + 1}</button>
          ))}
          <span>...</span>
          <button onClick={() => onPage(totalPages)}>{totalPages}</button>
        </div>
      </div>
    </div>
  );
}
