import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import HelpModal from './HelpModal.component'
import { ThemeProvider } from '../../common/ThemeContext'

const renderModal = (props: { open: boolean, handleClose: () => void }): ReturnType<typeof render> => {
  return render(<ThemeProvider><HelpModal {...props} /></ThemeProvider>)
}

describe('HelpModal', () => {
  it('should display the modal when open is passed', () => {
    renderModal({ open: true, handleClose: () => null })
    const modal = screen.getByTestId('help-modal')
    expect(modal).toBeInTheDocument()
  })

  it('should not display the modal when open is not passed', () => {
    renderModal({ open: false, handleClose: () => null })
    const modal = screen.queryByTestId('help-modal')
    expect(modal).not.toBeInTheDocument()
  })

  it('should call handleClose when the close button is clicked', () => {
    const handleClose = jest.fn()
    renderModal({ open: true, handleClose })
    const closeButton = screen.getByLabelText('close')
    fireEvent.click(closeButton)
    expect(handleClose).toHaveBeenCalled()
  })

  it('should call handleClose when the create button is clicked', () => {
    const handleClose = jest.fn()
    renderModal({ open: true, handleClose })
    const createButton = screen.getByText('Create Now')
    fireEvent.click(createButton)
    expect(handleClose).toHaveBeenCalled()
  })

  it('should display the about info', () => {
    renderModal({ open: true, handleClose: () => null })
    const aboutInfo = screen.getByText('How it works')
    expect(aboutInfo).toBeInTheDocument()
  })
})
