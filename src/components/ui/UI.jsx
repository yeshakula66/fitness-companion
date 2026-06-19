import styles from './UI.module.css'

// DUMB presenter components

export function StatCard({ icon, label, value, unit, color, percent }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statIcon} style={{ background: color + '22', color }}>{icon}</div>
      <div className={styles.statInfo}>
        <p className={styles.statLabel}>{label}</p>
        <p className={styles.statValue}>{value}<span className={styles.statUnit}>{unit}</span></p>
      </div>
      {percent !== undefined && (
        <div className={styles.statBar}>
          <div className={styles.statFill} style={{ width: `${Math.min(percent, 100)}%`, background: color }} />
        </div>
      )}
    </div>
  )
}

export function Badge({ label, color = 'var(--accent)' }) {
  return <span className={styles.badge} style={{ background: color + '22', color }}>{label}</span>
}

export function EmptyState({ icon, message }) {
  return (
    <div className={styles.empty}>
      <span className={styles.emptyIcon}>{icon}</span>
      <p>{message}</p>
    </div>
  )
}

export function PageWrapper({ children }) {
  return <div className={styles.page}><div className={styles.container}>{children}</div></div>
}

export function SectionTitle({ children }) {
  return <h2 className={styles.sectionTitle}>{children}</h2>
}
