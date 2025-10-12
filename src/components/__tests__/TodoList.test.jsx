import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import TodoList from '../TodoList'

describe('TodoList Component', () => {
  it('should render todos correctly', () => {
    const todos = [
      { id: 1, title: 'Buy milk', completed: false },
      { id: 2, title: 'Walk dog', completed: true }
    ]

    render(<TodoList todos={todos} onTodosUpdate={vi.fn()} />)

    expect(screen.getByText('Buy milk')).toBeInTheDocument()
    expect(screen.getByText('Walk dog')).toBeInTheDocument()
  })

  it('should show todo count', () => {
    const todos = [
      { id: 1, title: 'Test todo', completed: false }
    ]

    render(<TodoList todos={todos} onTodosUpdate={vi.fn()} />)

    expect(screen.getByText(/showing 1 of 1/i)).toBeInTheDocument()
  })
})