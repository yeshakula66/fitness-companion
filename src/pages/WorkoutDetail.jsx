import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { PageWrapper } from '../components/ui/UI'
import styles from './WorkoutDetail.module.css'

const TYPE_ICONS = { Cardio: '🏃', Strength: '🏋️', Yoga: '🧘', HIIT: '⚡', Other: '🎯' }

export default function WorkoutDetail() {
  const { id } = useParams()
  const { workouts, deleteWorkout } = useApp()
  const navigate = useNavigate()

  const workout = workouts.find(w => String(w.id) === String(id))

  if (!workout) {
    return (
      <PageWrapper>
        <div className={styles.notFound}>
          <p>Workout not found.</p>
          <button onClick={() => navigate('/workouts')}>← Back to Workouts</button>
        </div>
      </PageWrapper>
    )
  }

  function handleDelete() {
    deleteWorkout(workout.id)
    navigate('/workouts')
  }

  return (
    <PageWrapper>
      <button className={styles.back} onClick={() => navigate('/workouts')}>← Back</button>
      <div className={styles.card}>
        <div className={styles.top}>
          <span className={styles.icon}>{TYPE_ICONS[workout.type] || '🎯'}</span>
          <div>
            <h1 className={styles.name}>{workout.name}</h1>
            <p className={styles.date}>{new Date(workout.date).toLocaleString()}</p>
          </div>
          <span className={styles.type}>{workout.type}</span>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}><span>⏱</span><p>Duration</p><strong>{workout.duration} min</strong></div>
          <div className={styles.stat}><span>🔥</span><p>Calories</p><strong>{workout.calories} kcal</strong></div>
          <div className={styles.stat}><span>📅</span><p>Date</p><strong>{new Date(workout.date).toLocaleDateString()}</strong></div>
        </div>
        {workout.notes && (
          <div className={styles.notes}>
            <p className={styles.notesLabel}>📝 Notes</p>
            <p>{workout.notes}</p>
          </div>
        )}
        <button className={styles.deleteBtn} onClick={handleDelete}>🗑 Delete Workout</button>
      </div>
    </PageWrapper>
  )
}
