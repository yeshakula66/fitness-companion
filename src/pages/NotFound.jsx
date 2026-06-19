import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <span className={styles.icon}>🏋️</span>
      <h1>404</h1>
      <p>This page skipped leg day and ran away.</p>
      <Link to="/" className={styles.btn}>Back to Dashboard</Link>
    </div>
  )
}
