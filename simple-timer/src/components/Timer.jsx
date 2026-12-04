import { useState, useRef, useEffect } from 'react'
import TimerDisplay from './TimerDisplay'
import TimerControls from './TimerControls'

const Timer = () => {
  const timerRef = useRef(null)

  const [time, setTime] = useState(() => Number(localStorage.getItem('time')) ?? 0)
  useEffect(() => {
    localStorage.setItem('time', time)
  }, [time])
  const [isRunning, setIsRunning] = useState(false)

  const toggleTimer = () => {
    if (isRunning) {
      clearInterval(timerRef.current)
    } else {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1)
      }, 1000)
      setIsRunning(true)
    }

    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setTime(0)
    setIsRunning(false)
    clearInterval(timerRef.current)
    timerRef.current = null
    localStorage.removeItem('time')
  }

  return (
    <div>
      <TimerDisplay time={time} />
      <TimerControls
        isRunning={isRunning}
        onToggle={toggleTimer}
        onReset={resetTimer}
      />
    </div>
  )
}

export default Timer
