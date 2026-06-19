import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { PageWrapper, SectionTitle, EmptyState, Badge } from '../components/ui/UI'
import styles from './WorkoutsPage.module.css'

const TYPES = ['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other']
const TYPE_ICONS = { Cardio: '🏃', Strength: '🏋️', Yoga: '🧘', HIIT: '⚡', Other: '🎯' }

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Workout name required'
  if (!f.duration || f.duration < 1) e.duration = 'Enter valid duration'
  if (!f.calories || f.calories < 1) e.calories = 'Enter calories burned'
  return e
}

// DUMB presenter - form
function WorkoutForm({ fields, errors, onChange, onSubmit, notesRef, onCancel }) {
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label>Workout Name *</label>
          <input name="name" value={fields.name} onChange={onChange} placeholder="e.g. Morning Run" className={errors.name ? styles.err : ''} />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>
        <div className={styles.field}>
          <label>Type</label>
          <select name="type" value={fields.type} onChange={onChange}>
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label>Duration (min) *</label>
          <input name="duration" type="number" min="1" value={fields.duration} onChange={onChange} className={errors.duration ? styles.err : ''} />
          {errors.duration && <span className={styles.error}>{errors.duration}</span>}
        </div>
        <div className={styles.field}>
          <label>Calories Burned *</label>
          <input name="calories" type="number" min="1" value={fields.calories} onChange={onChange} className={errors.calories ? styles.err : ''} />
          {errors.calories && <span className={styles.error}>{errors.calories}</span>}
        </div>
      </div>
      {/* Uncontrolled via useRef */}
      <div className={styles.field}>
        <label>Notes <span className={styles.opt}>(optional — uncontrolled)</span></label>
        <textarea ref={notesRef} placeholder="How did it feel?" rows={2} defaultValue="" />
      </div>
      <div className={styles.formBtns}>
        <button type="submit" className={styles.btnAdd}>Add Workout</button>
        <button type="button" className={styles.btnCancel} onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

// DUMB presenter - card
function WorkoutCard({ w, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.cardIcon}>{TYPE_ICONS[w.type] || '🎯'}</span>
        <div className={styles.cardInfo}>
          <p className={styles.cardName}>{w.name}</p>
          <p className={styles.cardDate}>{new Date(w.date).toLocaleDateString()}</p>
        </div>
        <Badge label={w.type} color="var(--accent)" />
      </div>
      <div className={styles.cardStats}>
        <span>⏱ {w.duration} min</span>
        <span>🔥 {w.calories} kcal</span>
        {w.notes && <span>📝 {w.notes}</span>}
      </div>
      <div className={styles.cardActions}>
        <Link to={`/workouts/${w.id}`} className={styles.viewBtn}>View Details →</Link>
        <button className={styles.deleteBtn} onClick={() => onDelete(w.id)}>Delete</button>
      </div>
    </div>
  )
}

// SMART container
export default function WorkoutsPage() {
  const { workouts, addWorkout, deleteWorkout } = useApp()
  const notesRef = useRef(null)
  const [showForm, setShowForm] = useState(false)
  const [fields, setFields] = useState({ name: '', type: 'Cardio', duration: '', calories: '' })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setFields(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length) { setErrors(errs); return }
    addWorkout({ ...fields, duration: +fields.duration, calories: +fields.calories, notes: notesRef.current?.value || '' })
    setFields({ name: '', type: 'Cardio', duration: '', calories: '' })
    if (notesRef.current) notesRef.current.value = ''
    setShowForm(false)
    setErrors({})
  }

  return (
    <PageWrapper>
      <div className={styles.header}>
        <SectionTitle>💪 Workouts</SectionTitle>
        <button className={styles.addBtn} onClick={() => setShowForm(s => !s)}>
          {showForm ? '✕ Cancel' : '+ Log Workout'}
        </button>
      </div>

      {showForm && (
        <div className={styles.formWrap}>
          <WorkoutForm fields={fields} errors={errors} onChange={handleChange} onSubmit={handleSubmit} notesRef={notesRef} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {workouts.length === 0
        ? <EmptyState icon="🏋️" message="No workouts yet. Log your first one!" />
        : <div className={styles.grid}>{workouts.map(w => <WorkoutCard key={w.id} w={w} onDelete={deleteWorkout} />)}</div>
      }
    </PageWrapper>
  )
}
