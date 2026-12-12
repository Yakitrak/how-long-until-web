import React, { useCallback, useEffect } from 'react'
import { Button, Chip, IconButton, Snackbar, TextField, Typography } from '@mui/material'
import dayjs, { type Dayjs } from 'dayjs'
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker'
import './Home.scss'
import InfoIcon from '@mui/icons-material/Info'
import HelpModal from '../../components/HelpModal/HelpModal.component'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { useThemeMode } from '../../common/ThemeContext'
import { occasionThemes, detectOccasionTheme } from '../../common/occasions'

const Home = (): JSX.Element => {
  const [datetime, setDateTime] = React.useState<Dayjs | null>(dayjs().hour(23).minute(59).second(0).millisecond(0))
  const [occasion, setOccasion] = React.useState<string>('')
  const [selectedThemeId, setSelectedThemeId] = React.useState<string>('default')
  const [url, setUrl] = React.useState<string>('')
  const [isUrlValid, setIsUrlValid] = React.useState<boolean>(false)
  const [openSnack, setOpenSnack] = React.useState(false)
  const [openModal, setOpenModal] = React.useState(false)
  const { darkMode, toggleDarkMode } = useThemeMode()

  const handleCopyUrlToClipboard = useCallback((): void => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    navigator.clipboard?.writeText(url)
    setOpenSnack(true)
  }, [url])

  const isDateInFuture = (date: Dayjs): boolean => {
    return dayjs(date).isAfter(dayjs())
  }

  useEffect(() => {
    document.title = 'How Long Until'
  }, [])

  useEffect(() => {
    if (occasion) {
      const detected = detectOccasionTheme(occasion)
      if (detected.id !== 'default') {
        setSelectedThemeId(detected.id)
      }
    }
  }, [occasion])

  useEffect(() => {
    const params = new URLSearchParams()
    if (datetime?.isValid() && datetime?.toISOString() && isDateInFuture(datetime)) {
      params.append('datetime', datetime?.toISOString())
      if (occasion) {
        params.append('occasion', occasion)
      }
      if (selectedThemeId !== 'default') {
        params.append('theme', selectedThemeId)
      }
      setUrl(`${window.location.origin}/until?${params.toString()}`)
      setIsUrlValid(true)
    } else {
      setIsUrlValid(false)
    }
  }, [datetime, occasion, selectedThemeId])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Enter' && isUrlValid) {
        handleCopyUrlToClipboard()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => { document.removeEventListener('keydown', handleKeyDown) }
  }, [isUrlValid, handleCopyUrlToClipboard])

  const detectedTheme = detectOccasionTheme(occasion)

  return (
        <>
            <div className={`page-bg ${darkMode ? 'dark' : 'light'}`}>
                <div className="theme-toggle">
                    <IconButton onClick={toggleDarkMode} color="inherit">
                        {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                    </IconButton>
                </div>

                <div className="create-card">
                    <Typography variant="h2" className="page-title">
                        What are you waiting for?
                    </Typography>

                    <div className="inputs-container">
                        <TextField
                            id="occasion"
                            label="What is the occasion?"
                            value={occasion}
                            placeholder={'e.g. my birthday'}
                            onChange={(event) => { setOccasion(event.target.value) }}
                            InputLabelProps={{ shrink: true }}
                            className={'create-input'}
                            variant="outlined"
                        />

                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                                label="When is it?"
                                value={datetime}
                                disablePast
                                onChange={(newValue) => { setDateTime(newValue) }}
                                format={'DD/MM/YYYY HH:mm'}
                                className={'create-input'}
                            />
                        </LocalizationProvider>
                    </div>

                    <div className="theme-picker">
                        <Typography variant="body2" className="theme-label">
                            Theme {detectedTheme.id !== 'default' ? '(auto-detected)' : ''}
                        </Typography>
                        <div className="theme-chips">
                            {occasionThemes.map(theme => (
                                <Chip
                                    key={theme.id}
                                    label={`${theme.emoji[0]} ${theme.label}`}
                                    onClick={() => { setSelectedThemeId(theme.id) }}
                                    variant={selectedThemeId === theme.id ? 'filled' : 'outlined'}
                                    color={selectedThemeId === theme.id ? 'primary' : 'default'}
                                    size="small"
                                />
                            ))}
                        </div>
                    </div>

                    <div className={'link-container'}>
                        <Button
                            variant="contained"
                            onClick={handleCopyUrlToClipboard}
                            disabled={!isUrlValid}
                            startIcon={<ContentCopyIcon/>}
                            size="large"
                        >
                            Copy Link
                        </Button>
                        <Button
                            endIcon={<NavigateNextIcon/>}
                            variant="outlined"
                            onClick={() => window.open(url, '_blank')}
                            disabled={!isUrlValid}
                            size="large"
                        >
                            Visit Link
                        </Button>
                    </div>

                    <Typography variant="caption" className="hint-text">
                        Press Enter to copy link
                    </Typography>
                </div>

                <div className='more-info-button'>
                    <Button variant="text" color={'inherit'} startIcon={<InfoIcon/>} onClick={() => { setOpenModal(true) }}>
                        More info
                    </Button>
                </div>
            </div>
            <HelpModal
                open={openModal}
                handleClose={() => { setOpenModal(false) }}
            />
            <Snackbar
                open={openSnack}
                autoHideDuration={3000}
                onClose={() => { setOpenSnack(false) }}
                message="Link copied to clipboard"
            />
        </>
  )
}

export default Home
