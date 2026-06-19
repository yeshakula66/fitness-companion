import { useState, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { PageWrapper, SectionTitle } from '../components/ui/UI'
import styles from './ProfilePage.module.css'

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Name required'
  if (!f.weight || f.weight < 20) e.weight = 'Enter valid weight'
  if (!f.height || f.height < 50) e.height = 'Enter valid height'
  return e
}

// DUMB presenter - profile form
function ProfileForm({ fields, errors, onChange, onSubmit, bioRef, saved }) {
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label>Name *</label>
          <input name="name" value={fields.name} onChange={onChange} className={errors.name ? styles.err : ''} />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label>Weight (kg) *</label>
          <input name="weight" type="number" value={fields.weight} onChange={onChange} className={errors.weight ? styles.err : ''} />
          {errors.weight && <span className={styles.error}>{errors.weight}</span>}
        </div>
        <div className={styles.field}>
          <label>Height (cm) *</label>
          <input name="height" type="number" value={fields.height} onChange={onChange} className={errors.height ? styles.err : ''} />
          {errors.height && <span className={styles.error}>{errors.height}</span>}
        </div>
      </div>
      {/* Uncontrolled */}
      <div className={styles.field}>
        <label>Bio <span className={styles.opt}>(optional — uncontrolled)</span></label>
        <textarea ref={bioRef} defaultValue="" placeholder="Tell us about your fitness journey..." rows={3} />
      </div>
      <button type="submit" className={styles.btn}>Save Profile</button>
      {saved && <div className={styles.success}>✅ Profile saved!</div>}
    </form>
  )
}

// DUMB presenter - goals form
function GoalsForm({ goals, onChange, onSave }) {
  return (
    <div className={styles.goalsCard}>
      <div className={styles.goalRow}>
        <label>🔥 Daily Calorie Goal</label>
        <input type="number" name="calories" value={goals.calories} onChange={onChange} />
      </div>
      <div className={styles.goalRow}>
        <label>💧 Daily Water Goal (glasses)</label>
        <input type="number" name="water" value={goals.water} onChange={onChange} />
      </div>
      <div className={styles.goalRow}>
        <label>💪 Weekly Workout Goal</label>
        <input type="number" name="workouts" value={goals.workouts} onChange={onChange} />
      </div>
      <button className={styles.btn} onClick={onSave}>Save Goals</button>
    </div>
  )
}

// SMART container
export default function ProfilePage() {
  const { user, updateUser, goals, updateGoals, bmi } = useApp()
  const bioRef = useRef(null)
  const [fields, setFields] = useState({ name: user.name, weight: user.weight, height: user.height })
  const [localGoals, setLocalGoals] = useState({ ...goals })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFields(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length) { setErrors(errs); return }
    updateUser({ ...fields, weight: +fields.weight, height: +fields.height })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  function handleGoalsChange(e) {
    const { name, value } = e.target
    setLocalGoals(g => ({ ...g, [name]: +value }))
  }

  function handleGoalsSave() {
    updateGoals(localGoals)
  }

  return (
    <PageWrapper>
      <SectionTitle>👤 My Profile</SectionTitle>
      <div className={styles.bmiCard}>
        <span className={styles.bmiVal}>{bmi}</span>
        <div><p className={styles.bmiLabel}>Your BMI</p><p className={styles.bmiDesc}>{getBMIDesc(bmi)}</p></div>
      </div>
      <ProfileForm fields={fields} errors={errors} onChange={handleChange} onSubmit={handleSubmit} bioRef={bioRef} saved={saved} />
      <SectionTitle>🎯 My Goals</SectionTitle>
      <GoalsForm goals={localGoals} onChange={handleGoalsChange} onSave={handleGoalsSave} />
    </PageWrapper>
  )
}

function getBMIDesc(bmi) {
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Normal weight ✅'
  if (bmi < 30) return 'Overweight'
  return 'Obese'
}
