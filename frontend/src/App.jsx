import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const createTarget = () => Number((Math.random() * 14 + 1).toFixed(2));

  const [gameState, setGameState] = useState('ready');
  const [target, setTarget] = useState(createTarget);
  const [time, setTime] = useState(0);
  const [difference, setDifference] = useState(null);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const startTime = Date.now();
    const timer = setInterval(() => {
      setTime(Number(((Date.now() - startTime) / 1000).toFixed(2)));
    }, 10);

    return () => clearInterval(timer);
  }, [gameState]);

  const formatTime = (seconds) => {
    return seconds.toFixed(2).padStart(5, '0');
  };

  const startGame = () => {
    setTime(0);
    setDifference(null);
    setGameState('playing');
  };

  const stopGame = () => {
    setDifference(Number(Math.abs(time - target).toFixed(2)));
    setGameState('finished');
  };

  const playAgain = () => {
    setTarget(createTarget());
    setTime(0);
    setDifference(null);
    setGameState('ready');
  };

  const getResultMessage = () => {
    if (difference === 0) return 'Perfect!';
    if (difference === 1) return 'Amazing!';
    if (difference <= 2) return 'Great!';
    if (difference <= 4) return 'Good!';
    return 'Keep Practicing!';
  };

  return (
    <main className="app">
      <section className="game-screen fade-in">
        <h1>TapX</h1>
        <p className="subtitle">Stop the timer exactly on the target time.</p>

        {gameState === 'ready' && (
          <div className="game-area">
            <div className="target-number">{formatTime(target)}</div>
            <div className="timer">{formatTime(0)}</div>
            <button onClick={startGame}>Start</button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="game-area">
            <div className="target-number">{formatTime(target)}</div>
            <div className="timer active">{formatTime(time)}</div>
            <button onClick={stopGame}>Stop</button>
          </div>
        )}

        {gameState === 'finished' && (
          <div className="game-area">
            <div className="result-message">{getResultMessage()}</div>
            <div className="stats">
              <div>
                <span>Target</span>
                <strong>{target.toFixed(2)}s</strong>
              </div>
              <div>
                <span>Your Time</span>
                <strong>{time.toFixed(2)}s</strong>
              </div>
              <div>
                <span>Difference</span>
                <strong className={difference <= 2 ? 'success' : 'error'}>{difference.toFixed(2)}s</strong>
              </div>
            </div>
            <button onClick={playAgain}>Play Again</button>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
