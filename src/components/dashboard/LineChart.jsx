import React from 'react';
import { LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import styles from './LineChart.module.css';

export default function LineChart({ data, height = 180, color = '#6366f1', activeIndex, onPillClick, pills, pillActive }) {
  return (
    <div className={styles.chartWrap}>
      <ResponsiveContainer width="100%" height={height}>
        <ReLineChart data={data} margin={{ top: 24, right: 24, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
          <XAxis dataKey="name" tick={{ fill: 'var(--text-tertiary)', fontSize: 14 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 14 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="value" stroke={color} strokeWidth={3} dot={{ r: 5, fill: color }} activeDot={{ r: 7, fill: color }} />
        </ReLineChart>
      </ResponsiveContainer>
      {pills && (
        <div className={styles.pills}>
          {pills.map((pill, idx) => (
            <button
              key={pill}
              className={pillActive === idx ? styles.pillActive : styles.pill}
              onClick={() => onPillClick && onPillClick(idx)}
              type="button"
            >
              {pill}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className={styles.tooltip}>
        <div className={styles.tooltipValue}>${payload[0].value}K <span className={styles.tooltipChange}>+12%</span></div>
        <div className={styles.tooltipLabel}>{label}</div>
      </div>
    );
  }
  return null;
}
