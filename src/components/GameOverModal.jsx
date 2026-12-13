function GameOverModal({
  status,
  score,
  totalPairs,
  moves,
  timeLeft,
  onRestart,
  onMenu,
}) {
  const won = status === "won";

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{won ? "🎉 You Won!" : "⏰ Time's Up!"}</h2>
        <p>
          Pairs found: {score}/{totalPairs} · Moves: {moves}
        </p>
        {won && <p>Time left: {timeLeft}s</p>}

        <div className="modal-actions">
          <button className="reset-btn" onClick={onRestart}>
            Play Again
          </button>
          <button className="reset-btn secondary" onClick={onMenu}>
            Change Difficulty
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameOverModal;
