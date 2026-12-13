function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function GameHeader({
  score,
  moves,
  timeLeft,
  difficultyLabel,
  onReset,
  onMenu,
}) {
  const isLowTime = timeLeft <= 10;

  return (
    <header>
      <div className="game-header">
        <h1>🎮 Memory Card Game</h1>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Level:</span>{" "}
            <span className="stat-value">{difficultyLabel}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Score:</span>{" "}
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Moves:</span>{" "}
            <span className="stat-value">{moves}</span>
          </div>
          <div className={`stat-item timer ${isLowTime ? "timer-low" : ""}`}>
            <span className="stat-label">Time:</span>{" "}
            <span className="stat-value">{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="header-actions">
          <button className="reset-btn" onClick={onReset}>
            New Game
          </button>
          <button className="reset-btn secondary" onClick={onMenu}>
            Difficulty
          </button>
        </div>
      </div>
    </header>
  );
}

export default GameHeader;
