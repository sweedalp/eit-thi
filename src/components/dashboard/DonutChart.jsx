import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import styles from './DonutChart.module.css';

const COLORS = ['#22c55e', '#a78bfa'];

export default function DonutChart({ value, data, legend }) {
  return (
    <div className={styles.donutWrap}>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={70}
            outerRadius={90}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            stroke="none"
          >
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className={styles.centerLabel}>{value}%</div>
      <div className={styles.legend}>
        {legend.map((item, idx) => (
          <div className={styles.legendItem} key={item.label}>
            <span className={styles.legendDot} style={{ background: COLORS[idx % COLORS.length] }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
