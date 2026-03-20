// Generate 8 pairs of cards with unique IDs
export function createCards() {
  const values = ['🌟', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🎮'];
  const cards = [];

  values.forEach((value, index) => {
    cards.push({ id: index * 2, value, matched: false, flipped: false });
    cards.push({ id: index * 2 + 1, value, matched: false, flipped: false });
  });

  return cards;
}

// Fisher-Yates shuffle algorithm
export function shuffleCards(cards) {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Check if two cards match
export function checkMatch(card1, card2) {
  return card1.value === card2.value;
}

// Reset game state
export function resetGame(cards) {
  return cards.map(card => ({
    ...card,
    matched: false,
    flipped: false
  }));
}

// Calculate game progress
export function getGameStats(cards) {
  const matched = cards.filter(card => card.matched).length;
  const totalPairs = cards.length / 2;
  return {
    matched: matched / 2,
    totalPairs,
    won: matched === cards.length
  };
}
