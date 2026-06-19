import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../components/ProtectedRoute'
import styles from './LoginPage.module.css'

// Validate controlled fields
function validate(fields) {
  const errors = {}
  if (!fields.username.trim()) errors.username = 'Username is required'
  if (!fields.password.trim()) errors.password = 'Password is required'
  else if (fields.password.length < 3) errors.password = 'Password too short'
  return errors
}

// DUMB presenter
function LoginForm({ fields, errors, onChange, onSubmit, rememberRef }) {
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.field}>
        <label>Username</label>
        <input name="username" type="text" value={fields.username} onChange={onChange}
          placeholder="yeshwanth" className={errors.username ? styles.err : ''} />
        {errors.username && <span className={styles.error}>{errors.username}</span>}
      </div>
      <div className={styles.field}>
        <label>Password</label>
        <input name="password" type="password" value={fields.password} onChange={onChange}
          placeholder="fit123" className={errors.password ? styles.err : ''} />
        {errors.password && <span className={styles.error}>{errors.password}</span>}
      </div>
      {/* Uncontrolled via useRef */}
      <div className={styles.checkRow}>
        <input type="checkbox" id="remember" ref={rememberRef} defaultChecked={false} />
        <label htmlFor="remember">Remember me</label>
      </div>
      <button type="submit" className={styles.btn}>Login →</button>
      <p className={styles.hint}>Demo: any username · password: <code>fit123</code></p>
    </form>
  )
}

// SMART container
export default function LoginPage() {
  const navigate = useNavigate()
  const rememberRef = useRef(null)
  const [fields, setFields] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setFields(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }))
    setAuthError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length) { setErrors(errs); return }
    const ok = loginUser(fields.password)
    if (ok) {
      if (rememberRef.current?.checked) localStorage.setItem('fc-remember', fields.username)
      navigate('/')
    } else {
      setAuthError('Incorrect password. Try: fit123')
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.logo}>⚡</span>
          <h1>FitCompanion</h1>
          <p>Your personal fitness tracker</p>
        </div>
        {authError && <div className={styles.authError}>{authError}</div>}
        <LoginForm fields={fields} errors={errors} onChange={handleChange} onSubmit={handleSubmit} rememberRef={rememberRef} />
      </div>
    </div>
  )
}
