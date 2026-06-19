import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import LoginPage from '../pages/LoginPage'
import { AppProvider } from '../context/AppContext'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return { ...actual, useNavigate: () => mockNavigate }
})

function renderLogin() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <LoginPage />
      </AppProvider>
    </MemoryRouter>
  )
}

describe('LoginPage integration', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
    sessionStorage.clear()
    localStorage.clear()
  })

  it('renders login form', () => {
    renderLogin()
    expect(screen.getByText('FitCompanion')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('yeshwanth')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('fit123')).toBeInTheDocument()
  })

  it('shows validation errors for empty submit', async () => {
    renderLogin()
    fireEvent.click(screen.getByText('Login →'))
    await waitFor(() => {
      expect(screen.getByText('Username is required')).toBeInTheDocument()
      expect(screen.getByText('Password is required')).toBeInTheDocument()
    })
  })

  it('shows error for wrong password', async () => {
    renderLogin()
    fireEvent.change(screen.getByPlaceholderText('yeshwanth'), { target: { value: 'yeshwanth' } })
    fireEvent.change(screen.getByPlaceholderText('fit123'), { target: { value: 'wrongpass' } })
    fireEvent.click(screen.getByText('Login →'))
    await waitFor(() => {
      expect(screen.getByText(/Incorrect password/i)).toBeInTheDocument()
    })
  })

  it('navigates to dashboard on correct password', async () => {
    renderLogin()
    fireEvent.change(screen.getByPlaceholderText('yeshwanth'), { target: { value: 'yeshwanth' } })
    fireEvent.change(screen.getByPlaceholderText('fit123'), { target: { value: 'fit123' } })
    fireEvent.click(screen.getByText('Login →'))
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/')
    })
  })
})
