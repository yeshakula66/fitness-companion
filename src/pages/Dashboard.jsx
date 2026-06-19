import { useApp } from '../context/AppContext'
import { StatCard, PageWrapper, SectionTitle, EmptyState } from '../components/ui/UI'
import styles from './Dashboard.module.css'

// DUMB presenter for workout row
function WorkoutRow({ w }) {
  return (
    <div className={styles.workoutRow}>
      <span className={styles.wIcon}>{w.type === 'Cardio' ? '🏃' : w.type === 'Strength' ? '🏋️' : w.type === 'Yoga' ? '🧘' : '⚡'}</span>
      <div className={styles.wInfo}>
        <p className={styles.wName}>{w.name}</p>
        <p className={styles.wMeta}>{w.duration} min · {w.calories} kcal</p>
      </div>
      <span className={styles.wType}>{w.type}</span>
    </div>
  )
}

// SMART container
export default function Dashboard() {
  const { user, todayWorkouts, todayCalories, todayWater, weeklyWorkouts, bmi, goals } = useApp()

  const calPct = Math.round((todayCalories / goals.calories) * 100)
  const waterPct = Math.round((todayWater / goals.water) * 100)
  const workoutPct = Math.round((weeklyWorkouts / goals.workouts) * 100)

  return (
    <PageWrapper>
      <div className={styles.greeting}>
        <h1>Good {getGreeting()}, {user.name}! 👋</h1>
        <p className={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className={styles.statsGrid}>
        <StatCard icon="🔥" label="Calories Burned" value={todayCalories} unit="kcal" color="var(--orange)" percent={calPct} />
        <StatCard icon="💧" label="Water Intake" value={todayWater} unit="glasses" color="var(--accent2)" percent={waterPct} />
        <StatCard icon="💪" label="Weekly Workouts" value={weeklyWorkouts} unit={`/ ${goals.workouts}`} color="var(--green)" percent={workoutPct} />
        <StatCard icon="⚖️" label="BMI" value={bmi} unit="" color="var(--yellow)" />
      </div>

      <SectionTitle>📋 Today's Workouts</SectionTitle>
      {todayWorkouts.length === 0
        ? <EmptyState icon="🏃" message="No workouts logged today. Go crush it!" />
        : <div className={styles.workoutList}>{todayWorkouts.map(w => <WorkoutRow key={w.id} w={w} />)}</div>
      }
    </PageWrapper>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Morning'
  if (h < 17) return 'Afternoon'
  return 'Evening'
}
