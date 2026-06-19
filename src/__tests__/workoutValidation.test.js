import { describe, it, expect } from 'vitest'

// Unit test: form validation logic
function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Workout name required'
  if (!f.duration || f.duration < 1) e.duration = 'Enter valid duration'
  if (!f.calories || f.calories < 1) e.calories = 'Enter calories burned'
  return e
}

describe('Workout form validation', () => {
  it('returns errors for empty fields', () => {
    const errors = validate({ name: '', duration: '', calories: '' })
    expect(errors.name).toBe('Workout name required')
    expect(errors.duration).toBe('Enter valid duration')
    expect(errors.calories).toBe('Enter calories burned')
  })

  it('returns no errors for valid input', () => {
    const errors = validate({ name: 'Morning Run', duration: 30, calories: 250 })
    expect(Object.keys(errors).length).toBe(0)
  })

  it('returns error for zero duration', () => {
    const errors = validate({ name: 'Run', duration: 0, calories: 100 })
    expect(errors.duration).toBeDefined()
  })

  it('allows workout with name and valid stats', () => {
    const errors = validate({ name: 'Yoga Session', duration: 45, calories: 150 })
    expect(errors).toEqual({})
  })
})
