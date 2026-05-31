import { useState, useEffect } from 'react';

const MODES = {
  GYM_REST_45: { label: '45s', time: 45, color: '#10b981', type: 'gym' }, // Neon green
  GYM_REST_60: { label: '60s', time: 60, color: '#10b981', type: 'gym' },
  GYM_REST_90: { label: '90s', time: 90, color: '#10b981', type: 'gym' },
  GYM_REST_120: { label: '120s', time: 120, color: '#10b981', type: 'gym' },
  FOCUS_25: { label: '25m Enfoque', time: 25 * 60, color: '#f59e0b', type: 'focus' }, // Orange
  FOCUS_50: { label: '50m Enfoque', time: 50 * 60, color: '#f59e0b', type: 'focus' },
};

function App() {
  const [currentMode, setCurrentMode] = useState('GYM_REST_60');
  const [timeLeft, setTimeLeft] = useState(MODES['GYM_REST_60'].time);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Optional: Play sound here
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleModeChange = (modeKey) => {
    setCurrentMode(modeKey);
    setTimeLeft(MODES[modeKey].time);
    setIsRunning(false);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(MODES[currentMode].time);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const activeColor = MODES[currentMode].color;
  const isGymMode = MODES[currentMode].type === 'gym';

  return (
    <div className="panel" style={{ '--accent-color': activeColor }}>
      <header className="app-header">
        <h1>{isGymMode ? 'Gym Rest' : 'Deep Focus'}</h1>
        <p>{isRunning ? 'En progreso...' : 'Esperando para iniciar'}</p>
      </header>

      <div className={`timer-display ${isRunning ? 'running' : ''}`}>
        <div className="time-text">
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="modes">
        {Object.entries(MODES).map(([key, mode]) => (
          <button
            key={key}
            className={`mode-btn ${currentMode === key ? 'active' : ''}`}
            onClick={() => handleModeChange(key)}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="controls">
        <button className="btn btn-primary" onClick={toggleTimer}>
          {isRunning ? (
            <>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
              Pausar
            </>
          ) : (
            <>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Iniciar
            </>
          )}
        </button>
        <button className="btn btn-secondary" onClick={resetTimer}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
        </button>
      </div>
    </div>
  );
}

export default App;
