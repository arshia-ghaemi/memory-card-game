import { useEffect, useRef, useState } from "react";

const MISMATCH_DELAY = 800;

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// status: "menu" | "playing" | "won" | "lost"
function useGameLogic(emojiPool, difficulties) {
  const [difficultyKey, setDifficultyKey] = useState(null);
  const [status, setStatus] = useState("menu");
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]); // carts just id
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [hasStarted, setHasStarted] = useState(false); // started counting time first click

  const lockRef = useRef(false); 
  const mismatchTimeoutRef = useRef(null);
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  const config = difficultyKey ? difficulties[difficultyKey] : null;
  const totalPairs = config ? config.pairs : 0;

  function clearPendingTimeout() {
    clearTimeout(mismatchTimeoutRef.current);
    mismatchTimeoutRef.current = null;
  }

  function startGame(key) {
    const cfg = difficulties[key];
    clearPendingTimeout();

    const chosen = shuffleArray(emojiPool).slice(0, cfg.pairs);
    const deck = shuffleArray([...chosen, ...chosen]).map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatch: false,
    }));

    lockRef.current = false;
    setDifficultyKey(key);
    setCards(deck);
    setFlipped([]);
    setScore(0);
    setMoves(0);
    setTimeLeft(cfg.time);
    setHasStarted(false);
    setStatus("playing");
  }

  function restartGame() {
    if (difficultyKey) startGame(difficultyKey);
  }

  function backToMenu() {
    clearPendingTimeout();
    lockRef.current = false;
    setStatus("menu");
    setDifficultyKey(null);
    setCards([]);
    setFlipped([]);
  }

  function handleMatch(firstId, secondId) {
    setCards((prev) =>
      prev.map((card) =>
        card.id === firstId || card.id === secondId
          ? { ...card, isMatch: true }
          : card,
      ),
    );
    setScore((prev) => prev + 1);
    setMoves((prev) => prev + 1);
    setFlipped([]);
    lockRef.current = false;
  }

  function handleMismatch(firstId, secondId) {
    mismatchTimeoutRef.current = setTimeout(() => {
      setCards((prev) =>
        prev.map((card) =>
          card.id === firstId || card.id === secondId
            ? { ...card, isFlipped: false }
            : card,
        ),
      );
      setMoves((prev) => prev + 1);
      setFlipped([]);
      lockRef.current = false;
      mismatchTimeoutRef.current = null;
    }, MISMATCH_DELAY);
  }

  function handleCardClick(card) {
    if (status !== "playing") return;
    if (lockRef.current) return;

    // همیشه از آخرین state کارت رو چک می‌کنیم، نه snapshot قدیمی
    const current = cardsRef.current.find((c) => c.id === card.id);
    if (!current || current.isFlipped || current.isMatch) return;

    if (!hasStarted) setHasStarted(true);

    setCards((prev) =>
      prev.map((item) =>
        item.id === card.id ? { ...item, isFlipped: true } : item,
      ),
    );
    setFlipped((prev) => [...prev, card.id]);
  }

  // check pair match when two cards are flipped
  useEffect(() => {
    if (flipped.length !== 2) return;

    lockRef.current = true;
    const [firstId, secondId] = flipped;
    const first = cardsRef.current.find((c) => c.id === firstId);
    const second = cardsRef.current.find((c) => c.id === secondId);

    if (first.value === second.value) {
      handleMatch(firstId, secondId);
    } else {
      handleMismatch(firstId, secondId);
    }
  }, [flipped]);

  // تایمر معکوس
  useEffect(() => {
    if (status !== "playing" || !hasStarted) return;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [status, hasStarted]);

  // باخت: تمام شدن زمان
  useEffect(() => {
    if (status === "playing" && hasStarted && timeLeft <= 0) {
      clearPendingTimeout();
      lockRef.current = true;
      setStatus("lost");
    }
  }, [timeLeft, status, hasStarted]);

  // برد: همه جفت‌ها پیدا شدن
  useEffect(() => {
    if (status === "playing" && totalPairs > 0 && score === totalPairs) {
      setStatus("won");
    }
  }, [score, totalPairs, status]);

  // پاکسازی موقع unmount
  useEffect(() => clearPendingTimeout, []);

  return {
    cards,
    score,
    moves,
    timeLeft,
    status,
    config,
    difficultyKey,
    totalPairs,
    handleCardClick,
    startGame,
    restartGame,
    backToMenu,
  };
}

export default useGameLogic;
