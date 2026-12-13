function DifficultySelector({ difficulties, onSelect }) {
  return (
    <div className="difficulty-screen">
      <h1>🎮 Memory Card Game</h1>
      <p className="difficulty-subtitle">Choose your difficulty</p>

      <div className="difficulty-options">
        {Object.entries(difficulties).map(([key, cfg]) => (
          <button
            key={key}
            className={`difficulty-btn difficulty-${key}`}
            onClick={() => onSelect(key)}
          >
            <span className="difficulty-name">{cfg.label}</span>
            <span className="difficulty-info">
              {cfg.pairs * 2} cards · {cfg.time}s
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default DifficultySelector;
