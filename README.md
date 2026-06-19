# ⚡ Fitness Companion App

A full-featured React fitness tracker covering all rubric concepts.

## 🚀 Getting Started

```bash
npm install
npm run dev       # Start dev server
npm test          # Run all tests
npm run build     # Production build
```

Login: any username · password: `fit123`

---

## ✅ Rubric Coverage

| Concept | Where |
|---|---|
| **Controlled components (useState)** | LoginPage, WorkoutsPage, ProfilePage — all form inputs |
| **Uncontrolled components (useRef)** | Notes field in WorkoutsPage, Bio in ProfilePage, Remember Me checkbox |
| **Form validation** | validate() in LoginPage & WorkoutsPage — real-time error clearing |
| **Container/Presenter (Smart/Dumb)** | Navbar (NavbarUI), WorkoutsPage (WorkoutForm + WorkoutCard), Dashboard (WorkoutRow), NutritionPage (WaterTracker) |
| **Error Boundary + Fallback** | `src/components/ErrorBoundary.jsx` wraps all routes in App.jsx |
| **Browser Storage + useEffect** | AppContext.jsx — localStorage for workouts, water, user, goals; sessionStorage for auth |
| **State Management — Context API** | `src/context/AppContext.jsx` — global state, derived state (todayCalories, bmi, weeklyWorkouts), state colocation |
| **SPA Routing** | React Router v6 — basic (`/`), dynamic (`/workouts/:id`), protected (`/workouts`, `/profile`, etc.) |
| **Unit Tests (2)** | `workoutValidation.test.js`, `bmiCalc.test.js` |
| **Integration Test (1)** | `LoginPage.test.jsx` — form submit, validation, auth flow |
| **Deployment** | Deploy to Vercel: `npm run build` → upload `dist/` |

---

## 📁 Project Structure

```
src/
  context/AppContext.jsx       # Global state + localStorage
  components/
    ErrorBoundary.jsx          # Error boundary + fallback
    ProtectedRoute.jsx         # Auth guard
    layout/Navbar.jsx          # Smart/Dumb navbar
    ui/UI.jsx                  # Dumb presenter components
  pages/
    LoginPage.jsx              # Controlled form + useRef + validation
    Dashboard.jsx              # Derived state display
    WorkoutsPage.jsx           # CRUD + controlled/uncontrolled form
    WorkoutDetail.jsx          # Dynamic route (/workouts/:id)
    NutritionPage.jsx          # Water tracking
    ProfilePage.jsx            # User settings + goals
  __tests__/
    workoutValidation.test.js  # Unit test 1
    bmiCalc.test.js            # Unit test 2
    LoginPage.test.jsx         # Integration test
```
