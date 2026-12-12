import React, { useEffect, useState } from 'react'
import { Typography } from '@mui/material'
import './Countdown.scss'

interface CountdownTimerProps {
  targetDate: Date
  accentColor?: string
  onComplete?: () => void
}
interface TimeLeft {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate, accentColor, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(targetDate))

  useEffect(() => {
    const timer = setInterval(() => {
      const tl = calculateTimeLeft(targetDate)
      setTimeLeft(tl)

      const allZero = tl.years === 0 && tl.months === 0 && tl.days === 0 &&
        tl.hours === 0 && tl.minutes === 0 && tl.seconds === 0
      if (allZero && onComplete) {
        onComplete()
      }
    }, 1000)

    return () => { clearInterval(timer) }
  }, [targetDate, onComplete])

  const { days, hours, minutes, seconds, months, years } = timeLeft

  const allZero = years === 0 && months === 0 && days === 0 && hours === 0 && minutes === 0 && seconds === 0
  const firstVisibleValue = [years, months, days, hours, minutes, seconds].find(v => v > 0) ?? 0
  const prefixText = firstVisibleValue === 1 ? 'There is' : 'There are'

  const valueStyle = accentColor ? { color: accentColor, fontWeight: 'bold' as const } : undefined

  return (
        <>
            {!allZero && (
                <div className="countdown-grid">
                    <Typography variant="h4" gutterBottom className={'dull-text'}>
                        {prefixText}
                    </Typography>

                    {years > 0 && (
                        <div className="countdown-unit">
                            <Typography variant="h2" gutterBottom>
                                <span className={'countdown-value'} style={valueStyle}>{years}</span> {years > 1 ? 'years' : 'year'}
                            </Typography>
                        </div>
                    )}
                    {months > 0 && (
                        <div className="countdown-unit">
                            <Typography variant="h2" gutterBottom>
                                <span className={'countdown-value'} style={valueStyle}>{months}</span> {months > 1 ? 'months' : 'month'}
                            </Typography>
                        </div>
                    )}
                    {days > 0 && (
                        <div className="countdown-unit">
                            <Typography variant="h2" gutterBottom>
                                <span className={'countdown-value'} style={valueStyle}>{days}</span> {days > 1 ? 'days' : 'day'}
                            </Typography>
                        </div>
                    )}
                    {hours > 0 && (
                        <div className="countdown-unit">
                            <Typography variant="h2" gutterBottom>
                                <span className={'countdown-value'} style={valueStyle}>{hours}</span> {hours > 1 ? 'hours' : 'hour'}
                            </Typography>
                        </div>
                    )}
                    {minutes > 0 && (
                        <div className="countdown-unit">
                            <Typography variant="h2" gutterBottom>
                                <span className={'countdown-value'} style={valueStyle}>{minutes}</span> {minutes > 1 ? 'minutes' : 'minute'}
                            </Typography>
                        </div>
                    )}
                    <div className="countdown-unit">
                        <Typography variant="h2" gutterBottom>
                            <span className={'countdown-value'} style={valueStyle}>{seconds}</span> {seconds > 1 ? 'seconds' : 'second'}
                        </Typography>
                    </div>
                </div>)}
        </>)
}

function calculateTimeLeft (targetDate: Date): TimeLeft {
  const now = new Date()
  const target = new Date(targetDate)

  if (target.getTime() <= now.getTime()) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  let years = target.getFullYear() - now.getFullYear()
  let months = target.getMonth() - now.getMonth()
  let days = target.getDate() - now.getDate()
  let hours = target.getHours() - now.getHours()
  let minutes = target.getMinutes() - now.getMinutes()
  let seconds = target.getSeconds() - now.getSeconds()

  if (seconds < 0) { seconds += 60; minutes-- }
  if (minutes < 0) { minutes += 60; hours-- }
  if (hours < 0) { hours += 24; days-- }
  if (days < 0) {
    const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0)
    days += prevMonth.getDate()
    months--
  }
  if (months < 0) { months += 12; years-- }

  return { years, months, days, hours, minutes, seconds }
}

export default CountdownTimer
