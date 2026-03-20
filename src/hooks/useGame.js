import { useState, useCallback, useEffect } from 'react';
import { createCards, shuffleCards, checkMatch, resetGame, getGameStats } from '../utils/gameLogic';
import { soundManager } from '../utils/sounds';

export function useGame() {
  const [cards, setCards] = useState(() => shuffleCards(createCards()));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  // Check if game is won
  useEffect(() => {
    if (matched.length > 0 && matched.length === cards.length) {
      setGameWon(true);
      soundManager.win();
    }
  }, [matched, cards.length]);

  // Handle card click
  const handleCardClick = useCallback((cardId) => {
    // Don't allow clicks while checking or if card already matched or flipped
    if (isChecking || gameWon) return;
    if (matched.includes(cardId)) return;
    if (flipped.includes(cardId)) return;

    const newFlipped = [...flipped, cardId];
    setFlipped(newFlipped);
    soundManager.flip();

    // When two cards are flipped, check for match
    if (newFlipped.length === 2) {
      setIsChecking(true);
      setMoves(m => m + 1);

      const card1 = cards.find(c => c.id === newFlipped[0]);
      const card2 = cards.find(c => c.id === newFlipped[1]);

      setTimeout(() => {
        if (checkMatch(card1, card2)) {
          // Match found
          setMatched(m => [...m, newFlipped[0], newFlipped[1]]);
          setScore(s => s + 10);
          soundManager.match();
          setFlipped([]);
          setIsChecking(false);
        } else {
          // No match - flip back
          setFlipped([]);
          setIsChecking(false);
        }
      }, 600);
    }
  }, [cards, flipped, matched, gameWon, isChecking]);

  // Reset game
  const resetGameState = useCallback(() => {
    const newCards = shuffleCards(resetGame(cards));
    setCards(newCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setScore(0);
    setGameWon(false);
    setIsChecking(false);
  }, [cards]);

  return {
    cards,
    flipped,
    matched,
    moves,
    score,
    gameWon,
    isChecking,
    handleCardClick,
    resetGameState
  };
}
