import { useApp } from '../context/AppContext'
import { PageWrapper, SectionTitle, StatCard } from '../components/ui/UI'
import styles from './NutritionPage.module.css'

const WATER_OPTIONS = [1, 2, 3, 4]

// DUMB presenter
function WaterTracker({ todayWater, goal, onAdd }) {
  const glasses = Array.from({ length: goal }, (_, i) => i < todayWater)
  return (
    <div className={styles.waterCard}>
      <p className={styles.waterTitle}>💧 Water Intake Today</p>
      <p className={styles.waterCount}><strong>{todayWater}</strong> / {goal} glasses</p>
      <div className={styles.glassGrid}>
        {glasses.map((filled, i) => (
          <div key={i} className={`${styles.glass} ${filled ? styles.filled : ''}`}>
            {filled ? '💧' : '🫙'}
          </div>
        ))}
      </div>
      <div className={styles.waterBtns}>
        {WATER_OPTIONS.map(n => (
          <button key={n} className={styles.waterBtn} onClick={() => onAdd(n)}>+{n}</button>
        ))}
      </div>
    </div>
  )
}

// DUMB presenter - tips
function NutritionTip({ tip }) {
  return <div className={styles.tip}><span>💡</span><p>{tip}</p></div>
}

const TIPS = [
  'Drink water before each meal to aid digestion.',
  'Aim for 5 servings of fruits and vegetables daily.',
  'Protein helps repair muscles after workouts.',
  'Avoid sugary drinks — stick to water or green tea.',
]

// SMART container
export default function NutritionPage() {
  const { todayWater, todayCalories, addWater, goals } = useApp()
  const pct = Math.round((todayWater / goals.water) * 100)

  return (
    <PageWrapper>
      <SectionTitle>🥗 Nutrition & Hydration</SectionTitle>
      <div className={styles.grid}>
        <WaterTracker todayWater={todayWater} goal={goals.water} onAdd={addWater} />
        <div className={styles.right}>
          <StatCard icon="🔥" label="Calories Burned Today" value={todayCalories} unit="kcal" color="var(--orange)" percent={Math.round((todayCalories / goals.calories) * 100)} />
          <StatCard icon="💧" label="Hydration Goal" value={pct} unit="%" color="var(--accent2)" percent={pct} />
        </div>
      </div>
      <SectionTitle>💡 Nutrition Tips</SectionTitle>
      <div className={styles.tips}>
        {TIPS.map((t, i) => <NutritionTip key={i} tip={t} />)}
      </div>
    </PageWrapper>
  )
}
