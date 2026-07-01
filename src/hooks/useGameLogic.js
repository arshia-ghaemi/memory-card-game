import { useEffect, useState } from "react";

function useGameLogic(cardValues) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const shuffleArray = (array) => {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  };

  function initializeGame() {
    const shuffledValues = shuffleArray(cardValues);
    const finalCards = shuffledValues.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatch: false,
    }));
    setCards(finalCards);
    setFlipped([]);
    setMoves(0);
    setScore(0);
  }

  function handleMatch(firstCard, secondCard) {
    setCards((prev) =>
      prev.map((card) =>
        card.value === firstCard.value ? { ...card, isMatch: true } : card,
      ),
    );

    setScore((prev) => prev + 1);
    setMoves((prev) => prev + 1);

    setFlipped([]);
    setIsLocked(false);
  }

  function handleMismatch(firstCard, secondCard) {
    setTimeout(() => {
      setCards((prev) =>
        prev.map((card) =>
          card.id === firstCard.id || card.id === secondCard.id
            ? { ...card, isFlipped: false }
            : card,
        ),
      );

      setMoves((prev) => prev + 1);

      setFlipped([]);
      setIsLocked(false);
    }, 800);
  }

  function handleCardClick(card) {
    if (isLocked) return;

    if (card.isFlipped) return;

    if (card.isMatch) return;
    //flipped card
    setCards((prev) =>
      prev.map((item) =>
        item.id === card.id ? { ...item, isFlipped: true } : item,
      ),
    );

    setFlipped((prev) => [...prev, card]);
  }

  useEffect(() => {
    // Return if 2 cards were not selected.
    if (flipped.length !== 2) return;

    // Don't allow the click until the end of the review.
    setIsLocked(true);

    const [firstCard, secondCard] = flipped;

    if (firstCard.value === secondCard.value) {
      handleMatch(firstCard, secondCard);
    } else {
      handleMismatch(firstCard, secondCard);
    }
  }, [flipped]);

  return {
    cards,
    score,
    moves,
    handleCardClick,
    initializeGame,
  };
}

export default useGameLogic;
