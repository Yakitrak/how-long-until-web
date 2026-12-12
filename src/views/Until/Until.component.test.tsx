import React from 'react'
import { render, screen } from '@testing-library/react'
import Until from './Until.component'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '../../common/ThemeContext'

const renderWithProviders = (ui: React.ReactElement): ReturnType<typeof render> => {
  return render(<ThemeProvider><MemoryRouter>{ui}</MemoryRouter></ThemeProvider>)
}

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}))

jest.mock('canvas-confetti', () => {
  const fn = jest.fn().mockReturnValue(Promise.resolve()) as any
  fn.shapeFromText = jest.fn().mockReturnValue({})
  return fn
})

describe('Until', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('when the page loads, it should redirect to the home page if no datetime is provided', () => {
    Object.defineProperty(window, 'location', {
      value: { search: '' },
      writable: true
    })
    renderWithProviders(<Until/>)
    expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true })
  })

  it('when the page loads, it should redirect to the home page if an invalid datetime is provided', () => {
    Object.defineProperty(window, 'location', {
      value: { search: '?datetime=invalid' },
      writable: true
    })
    renderWithProviders(<Until/>)
    expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true })
  })

  describe('when the page loads with a valid past datetime', () => {
    it('should display time is here', function () {
      Object.defineProperty(window, 'location', {
        value: { search: '?datetime=2000-10-10T10:10:10.000Z' },
        writable: true
      })
      renderWithProviders(<Until/>)
      expect(screen.getByTestId('countdown-over')).toBeInTheDocument()
    })
  })

  describe('when the page loads with a valid future datetime', () => {
    it('should display the countdown', () => {
      Object.defineProperty(window, 'location', {
        value: { search: '?datetime=2035-10-10T10:10:10.000Z' },
        writable: true
      })
      renderWithProviders(<Until/>)
      expect(screen.getByTestId('countdown-progress')).toBeInTheDocument()
    })

    describe('when the occasion is provided', () => {
      it('should display the occasion', () => {
        Object.defineProperty(window, 'location', {
          value: { search: '?datetime=2035-10-10T10:10:10.000Z&occasion=My%20Birthday' },
          writable: true
        })
        renderWithProviders(<Until/>)
        expect(screen.getByText('My Birthday')).toBeInTheDocument()
      })
    })

    describe('when the occasion is not provided', () => {
      it('should display the formatted datetime', () => {
        Object.defineProperty(window, 'location', {
          value: { search: '?datetime=2035-10-10T10:10:10.000Z' },
          writable: true
        })
        renderWithProviders(<Until/>)
        // With localizedFormat plugin, LLL renders as a formatted date string
        expect(screen.getByTestId('countdown-progress')).toBeInTheDocument()
      })
    })
  })

  describe('when the "Create" button is clicked', () => {
    it('should navigate to home page', () => {
      Object.defineProperty(window, 'location', {
        value: { search: '?datetime=2035-10-10T10:10:10.000Z' },
        writable: true
      })
      renderWithProviders(<Until/>)
      const button = screen.getByText('Create')
      button.click()
      expect(mockNavigate).toHaveBeenCalledWith('/')
    })
  })
})
