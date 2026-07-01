import { useEffect } from "react";
import "./index.css";
import GameHeader from "./components/GameHeader";
import Card from "./components/Card";
import { cardValues } from "./data/data";
import useGameLogic from "./hooks/useGameLogic";

function App() {
  const { cards, score, moves, handleCardClick, initializeGame } =
    useGameLogic(cardValues);
  useEffect(() => {
    initializeGame();
  }, []);
  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      <Card cards={cards} handleCardClick={handleCardClick} />
    </div>
  );
}

export default App;
