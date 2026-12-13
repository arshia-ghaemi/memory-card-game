import "./index.css";
import "./game-extras.css";
import GameHeader from "./components/GameHeader";
import Card from "./components/Card";
import DifficultySelector from "./components/DifficultySelector";
import GameOverModal from "./components/GameOverModal";
import { emojiPool, difficulties } from "./data/data";
import useGameLogic from "./hooks/useGameLogic";

function App() {
  const {
    cards,
    score,
    moves,
    timeLeft,
    status,
    config,
    totalPairs,
    handleCardClick,
    startGame,
    restartGame,
    backToMenu,
  } = useGameLogic(emojiPool, difficulties);

  if (status === "menu") {
    return (
      <div className="app">
        <DifficultySelector difficulties={difficulties} onSelect={startGame} />
      </div>
    );
  }

  const isOver = status === "won" || status === "lost";

  return (
    <div className="app">
      <GameHeader
        score={score}
        moves={moves}
        timeLeft={timeLeft}
        difficultyLabel={config.label}
        onReset={restartGame}
        onMenu={backToMenu}
      />
      <Card
        cards={cards}
        cols={config.cols}
        handleCardClick={handleCardClick}
      />
      {isOver && (
        <GameOverModal
          status={status}
          score={score}
          totalPairs={totalPairs}
          moves={moves}
          timeLeft={timeLeft}
          onRestart={restartGame}
          onMenu={backToMenu}
        />
      )}
    </div>
  );
}

export default App;
