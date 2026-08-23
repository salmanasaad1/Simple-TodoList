import { render, screen } from '@testing-library/react'
import { describe, expect, it, beforeEach, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('renders without crashing when stored tasks are null', () => {
    localStorage.setItem('tasks', 'null')

    render(<App />)

    expect(screen.getByText(/0 \/ 0 Complete/i)).toBeInTheDocument()
  })
})
