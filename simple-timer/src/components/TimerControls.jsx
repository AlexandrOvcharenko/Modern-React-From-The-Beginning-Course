import { useState, useEffect, useRef } from 'react'

const TimerControls = ({ isRunning, onToggle, onReset }) => {
  const startButtonRef = useRef(null)

  useEffect(() => {
    console.log('startButtonRef', startButtonRef.current)
    if (startButtonRef.current) {
      startButtonRef.current.focus()
    }
  }, [])

  return (
    <div className='mt-3 flex justify-center gap-2'>
      <button
        ref={startButtonRef}
        onClick={onToggle}
        className='bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600'
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={onReset}
        className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'
      >
        Reset
      </button>
    </div>
  )
}

export default TimerControls
