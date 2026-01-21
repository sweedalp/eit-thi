import styles from './DataTable.module.css';
import { useState } from 'react';
import { ReactComponent as DotsIcon } from '../../../assets/dots.svg';

const statusColors = {
  Approved: styles.statusApproved,
  Pending: styles.statusPending,
  Rejected: styles.statusRejected,
};

const stageColors = {
  'Series A': styles.stageA,
  'Series B': styles.stageB,
  'Seed': styles.stageSeed,
  'Pre-seed': styles.stagePreseed,
};

const rows = [
  {
    company: 'Inspection & Clean',
    founder: 'Ahmed Al-Rashid',
    email: 'ahmed@techventures.com',
    stage: 'Series A',
    onboarding: 85,
    status: 'Approved',
  },
  {
    company: 'Define and Scope',
    founder: 'John Doe',
    email: 'johndoe@greenagri.com',
    stage: 'Seed',
    onboarding: 45,
    status: 'Pending',
  },
  {
    company: 'Quotation',
    founder: 'Fatima Hassan',
    email: 'fatima@healthcare.io',
    stage: 'Series B',
    onboarding: 100,
    status: 'Approved',
  },
  {
    company: 'Contract & Proceed',
    founder: 'Sarah',
    email: 'sarah@edutech.com',
    stage: 'Pre-seed',
    onboarding: 35,
    status: 'Pending',
  },
  {
    company: 'Site Delivery',
    founder: 'Sarah Al-Mansoori',
    email: 'sarah@fintech.ae',
    stage: 'Seed',
    onboarding: 15,
    status: 'Rejected',
  },
];

export default function DataTable() {
  const [hovered, setHovered] = useState(null);
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>COMPANY NAME</th>
            <th>FOUNDER</th>
            <th>EMAIL</th>
            <th>STAGE</th>
            <th>ONBOARDING</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={hovered === i ? styles.rowHover : ''} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
              <td>{row.company}</td>
              <td className={styles.founder}>{row.founder}</td>
              <td>{row.email}</td>
              <td><span className={styles.stage + ' ' + stageColors[row.stage]}>{row.stage}</span></td>
              <td>
                <div className={styles.progressWrap}>
                  <div className={styles.progressBar} style={{width: row.onboarding + '%'}}></div>
                  <span className={styles.progressText}>{row.onboarding}%</span>
                </div>
              </td>
              <td><span className={styles.status + ' ' + statusColors[row.status]}>{row.status}</span></td>
              <td><button className={styles.actionBtn}><DotsIcon /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
