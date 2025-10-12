import { describe, it, beforeEach, vi } from "vitest"
import { render } from '@testing-library/react'
import { BrowserRouter } from "react-router-dom"
import UserList from '../UserLiest'

describe('UserList Component', () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn()
  })

  it('should render loading state initially', () => {
    globalThis.fetch.mockImplementation(() => new Promise(() => {}))

    render(
      <BrowserRouter>
        <UserList />
      </BrowserRouter>
    )
  })

  it('should render component without crashing', () => {
    globalThis.fetch.mockResolvedValueOnce({
      json: async () => []
    })

    render (
      <BrowserRouter>
        <UserList />
      </BrowserRouter>
    )
  })
})

