import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'

const AppContext = createContext(null)

const DEFAULT_GOALS = { calories: 2000, water: 8, workouts: 5 }

export function AppProvider({ children }) {
  // ── Lifted / Global State ──────────────────────────────────────
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fc-user')) || { name: 'Yeshwanth', weight: 70, height: 175 } }
    catch { return { name: 'Yeshwanth', weight: 70, height: 175 } }
  })

  const [workouts, setWorkouts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fc-workouts')) || [] }
    catch { return [] }
  })

  const [waterLog, setWaterLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fc-water')) || [] }
    catch { return [] }
  })

  const [goals, setGoals] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fc-goals')) || DEFAULT_GOALS }
    catch { return DEFAULT_GOALS }
  })

  // ── Browser Storage (useEffect) ─────────────────────────────────
  useEffect(() => { localStorage.setItem('fc-user', JSON.stringify(user)) }, [user])
  useEffect(() => { localStorage.setItem('fc-workouts', JSON.stringify(workouts)) }, [workouts])
  useEffect(() => { localStorage.setItem('fc-water', JSON.stringify(waterLog)) }, [waterLog])
  useEffect(() => { localStorage.setItem('fc-goals', JSON.stringify(goals)) }, [goals])

  // ── Derived State ───────────────────────────────────────────────
  const today = new Date().toDateString()

  const todayWorkouts = useMemo(
    () => workouts.filter(w => new Date(w.date).toDateString() === today),
    [workouts, today]
  )

  const todayCalories = useMemo(
    () => todayWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0),
    [todayWorkouts]
  )

  const todayWater = useMemo(
    () => waterLog.filter(w => new Date(w.date).toDateString() === today).reduce((s, w) => s + w.glasses, 0),
    [waterLog, today]
  )

  const weeklyWorkouts = useMemo(() => {
    const week = Date.now() - 7 * 24 * 60 * 60 * 1000
    return workouts.filter(w => new Date(w.date).getTime() > week).length
  }, [workouts])

  const bmi = useMemo(() => {
    const h = user.height / 100
    return h > 0 ? (user.weight / (h * h)).toFixed(1) : 0
  }, [user])

  // ── Actions ─────────────────────────────────────────────────────
  const addWorkout = useCallback((workout) => {
    setWorkouts(prev => [{ ...workout, id: Date.now(), date: new Date().toISOString() }, ...prev])
  }, [])

  const deleteWorkout = useCallback((id) => {
    setWorkouts(prev => prev.filter(w => w.id !== id))
  }, [])

  const addWater = useCallback((glasses) => {
    setWaterLog(prev => [...prev, { glasses, date: new Date().toISOString(), id: Date.now() }])
  }, [])

  const updateUser = useCallback((data) => {
    setUser(prev => ({ ...prev, ...data }))
  }, [])

  const updateGoals = useCallback((data) => {
    setGoals(prev => ({ ...prev, ...data }))
  }, [])

  const value = {
    user, updateUser,
    workouts, addWorkout, deleteWorkout,
    waterLog, addWater,
    goals, updateGoals,
    // derived
    todayWorkouts, todayCalories, todayWater,
    weeklyWorkouts, bmi,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
