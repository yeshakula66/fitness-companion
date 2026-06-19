import { describe, it, expect } from 'vitest'

// Unit test: BMI calculation and category
function calcBMI(weight, height) {
  const h = height / 100
  return h > 0 ? parseFloat((weight / (h * h)).toFixed(1)) : 0
}

function getBMICategory(bmi) {
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Normal weight'
  if (bmi < 30) return 'Overweight'
  return 'Obese'
}

function calcTotalCalories(workouts) {
  return workouts.reduce((sum, w) => sum + (w.calories || 0), 0)
}

describe('BMI calculation', () => {
  it('calculates BMI correctly', () => {
    expect(calcBMI(70, 175)).toBe(22.9)
  })

  it('returns 0 for zero height', () => {
    expect(calcBMI(70, 0)).toBe(0)
  })

  it('classifies underweight correctly', () => {
    expect(getBMICategory(17)).toBe('Underweight')
  })

  it('classifies normal weight correctly', () => {
    expect(getBMICategory(22)).toBe('Normal weight')
  })

  it('classifies overweight correctly', () => {
    expect(getBMICategory(27)).toBe('Overweight')
  })
})

describe('Calories derived state', () => {
  it('sums calories from workouts', () => {
    const workouts = [{ calories: 200 }, { calories: 300 }, { calories: 150 }]
    expect(calcTotalCalories(workouts)).toBe(650)
  })

  it('returns 0 for empty workouts', () => {
    expect(calcTotalCalories([])).toBe(0)
  })
})
