import React, { useCallback, useEffect, useRef, useState } from 'react'
import './Until.scss'
import { routes } from '../../common/routes'
import { Button, IconButton, Typography } from '@mui/material'
import Countdown from '../../components/Countdown/Countdown.component'
import AddIcon from '@mui/icons-material/Add'
import ShareIcon from '@mui/icons-material/Share'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import confetti from 'canvas-confetti'
import { useThemeMode } from '../../common/ThemeContext'
import { detectOccasionTheme, getOccasionThemeById, getOccasionEmoji, type OccasionTheme } from '../../common/occasions'

const Until = (): JSX.Element => {
  const [countdownTime, setCountdownTime] = useState<Date | null>(null)
  const [countdownOccasion, setCountdownOccasion] = useState<string | null>('')
  const [occasionTheme, setOccasionTheme] = useState<OccasionTheme | null>(null)
  const [occasionEmoji, setOccasionEmoji] = useState<string[]>(['🎉', '✨'])
  const [isOver, setIsOver] = useState(false)
  const confettiFired = useRef(false)
  const navigate = useNavigate()
  const { darkMode, toggleDarkMode } = useThemeMode()

  const handleShare = (): void => {
    const title = countdownOccasion || dayjs(countdownTime).format('LLL')
    if (navigator.share != null) {
      void navigator.share({
        title: `How Long Until ${title}`,
        url: window.location.href
      })
    } else {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      navigator.clipboard?.writeText(window.location.href)
    }
  }

  const fireConfetti = useCallback((): void => {
    if (confettiFired.current) return
    confettiFired.current = true

    const emojis = occasionEmoji
    const defaults = { startVelocity: 30, spread: 360, ticks: 100, zIndex: 1000 }

    void confetti({ ...defaults, particleCount: 80, origin: { x: 0.3, y: 0.6 } })
    void confetti({ ...defaults, particleCount: 80, origin: { x: 0.7, y: 0.6 } })

    // emoji burst
    const shapeDefaults = { scalar: 2, spread: 180, startVelocity: 20, zIndex: 1000 }
    emojis.forEach((emoji, i) => {
      setTimeout(() => {
        const emojiShape = confetti.shapeFromText({ text: emoji, scalar: 2 })
        void confetti({
          ...shapeDefaults,
          particleCount: 8,
          shapes: [emojiShape],
          origin: { x: 0.2 + Math.random() * 0.6, y: 0.5 }
        })
      }, i * 200)
    })
  }, [occasionEmoji])

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const datetime = urlParams.get('datetime')
    const occasion = urlParams.get('occasion')
    const themeParam = urlParams.get('theme')

    if (!datetime || isNaN(Date.parse(datetime))) {
      navigate(routes.HOME, { replace: true })
    } else {
      const date = new Date(datetime)
      setCountdownTime(date)

      if (occasion) {
        setCountdownOccasion(occasion)
      }

      let theme: OccasionTheme
      if (themeParam) {
        theme = getOccasionThemeById(themeParam)
      } else if (occasion) {
        theme = detectOccasionTheme(occasion)
      } else {
        theme = getOccasionThemeById('default')
      }
      setOccasionTheme(theme)
      setOccasionEmoji(getOccasionEmoji(occasion || '', theme))

      document.title = `How Long Until ${occasion || dayjs(datetime).format('LLL')}`

      if (date.getTime() <= Date.now()) {
        setIsOver(true)
      }
    }
  }, [navigate])

  useEffect(() => {
    if (!isOver || !countdownTime) return

    const timer = setTimeout(() => { fireConfetti() }, 300)
    return () => { clearTimeout(timer) }
  }, [isOver, countdownTime, fireConfetti])

  const handleCountdownEnd = (): void => {
    setIsOver(true)
  }

  const displayName = countdownOccasion || (countdownTime ? dayjs(countdownTime).format('LLL') : '')
  const relativeText = countdownTime && !isOver ? dayjs(countdownTime).fromNow() : ''
  const accentColor = occasionTheme
    ? (darkMode ? occasionTheme.accentColorDark : occasionTheme.accentColor)
    : (darkMode ? '#4fc3f7' : '#0b95d7')

  return (
        <>
            <Helmet>
                <title>{`How Long Until ${displayName}`}</title>
                <meta property="og:title" content={`How Long Until ${displayName}`} />
                <meta property="og:description" content={`Counting down to ${displayName}`} />
                <meta property="og:type" content="website" />
            </Helmet>

            {(countdownTime != null) && (
                <>
                    <div className={`until-bg ${darkMode ? 'dark' : 'light'}`}>
                        <div className="theme-toggle">
                            <IconButton onClick={toggleDarkMode} color="inherit">
                                {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                            </IconButton>
                        </div>

                        {occasionTheme && (occasionTheme.id !== 'default' || occasionEmoji !== occasionTheme.emoji) && (
                            <div className="floating-emoji" aria-hidden="true">
                                {occasionEmoji.map((emoji, i) => (
                                    <span
                                        key={i}
                                        className="floating-emoji-item"
                                        style={{
                                          left: `${10 + (i * 20)}%`,
                                          animationDelay: `${i * 0.7}s`,
                                          animationDuration: `${3 + (i % 3)}s`
                                        }}
                                    >
                                        {emoji}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="until-card">
                            {!isOver
                              ? (
                                <div data-testid={'countdown-progress'}>
                                    <Countdown
                                        targetDate={countdownTime}
                                        accentColor={accentColor}
                                        onComplete={handleCountdownEnd}
                                    />
                                    <Typography variant="h4" gutterBottom className={'dull-text'}>
                                        until
                                    </Typography>
                                    <Typography
                                        variant="h2"
                                        gutterBottom
                                        className={'occasion-value'}
                                        style={{ color: accentColor }}
                                    >
                                        {toTitleCase(displayName)}
                                    </Typography>
                                    {relativeText && (
                                        <Typography variant="body1" className="relative-time">
                                            ({relativeText})
                                        </Typography>
                                    )}
                                </div>)
                              : (
                                <div data-testid={'countdown-over'} className="countdown-over-container">
                                    <div className="over-emoji">
                                        {occasionEmoji[0]}
                                    </div>
                                    <Typography
                                        variant="h2"
                                        gutterBottom
                                        className={'occasion-value'}
                                        style={{ color: accentColor }}
                                    >
                                        {toTitleCase(displayName)} is here!
                                    </Typography>
                                </div>)}
                        </div>

                        <div className='bottom-buttons'>
                            <Button variant="text" size={'small'} color={'inherit'} startIcon={<ShareIcon/>} onClick={handleShare}>
                                Share
                            </Button>
                            <Button variant="text" size={'small'} color={'inherit'} startIcon={<AddIcon/>} onClick={
                                () => { navigate(routes.HOME) }
                            }>Create</Button>
                        </div>
                    </div>
                </>)}
        </>
  )
}

const toTitleCase = (phrase: string): string => {
  return phrase.replace(/\w\S*/g, (w) => (w.replace(/^\w/, (c) => c.toUpperCase())))
}

export default Until
