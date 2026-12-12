import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import Home from './Home.component'
import { ThemeProvider } from '../../common/ThemeContext'

const renderHome = (): ReturnType<typeof render> => {
  return render(<ThemeProvider><Home/></ThemeProvider>)
}

describe('Home', () => {
  it('should render "What are you waiting for?"', () => {
    renderHome()
    expect(screen.getByText('What are you waiting for?')).toBeInTheDocument()
  })

  it('should render the date and occasion inputs', () => {
    renderHome()
    expect(screen.getByLabelText('What is the occasion?')).toBeInTheDocument()
    expect(screen.getByLabelText('When is it?')).toBeInTheDocument()
  })

  it('should render the copy and visit button', () => {
    renderHome()
    expect(screen.getByText('Copy Link')).toBeInTheDocument()
    expect(screen.getByText('Visit Link')).toBeInTheDocument()
  })

  it('buttons should be enabled when date is valid (default is today 23:59)', () => {
    renderHome()
    expect(screen.getByText('Copy Link')).not.toBeDisabled()
    expect(screen.getByText('Visit Link')).not.toBeDisabled()
  })

  it('should open snackbar when copy button is clicked', () => {
    renderHome()
    fireEvent.click(screen.getByText('Copy Link'))
    expect(screen.getByText('Link copied to clipboard')).toBeInTheDocument()
  })

  it('should open a new tab with url when visit button is clicked', () => {
    const openSpy = jest.spyOn(window, 'open')
    renderHome()
    fireEvent.click(screen.getByText('Visit Link'))
    expect(openSpy).toHaveBeenCalledWith(expect.anything(), '_blank')
  })

  it('should render the more info button', () => {
    renderHome()
    expect(screen.getByText('More info')).toBeInTheDocument()
  })

  it('should render the help modal when the more info button is clicked', () => {
    renderHome()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    fireEvent.click(screen.getByText('More info'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('How it works')).toBeInTheDocument()
  })
})
