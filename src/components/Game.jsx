import { useGame } from '../hooks/useGame';
import { Card } from './Card';
import { ScoreBoard } from './ScoreBoard';
import { WinModal } from './WinModal';

export function Game() {
  const { cards, flipped, matched, moves, score, gameWon, handleCardClick, resetGameState } = useGame();

  return (
    <>
      <ScoreBoard score={score} moves={moves} onReset={resetGameState} />

      <div className="game-board">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            isFlipped={flipped.includes(card.id)}
            isMatched={matched.includes(card.id)}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>

      {gameWon && (
        <WinModal score={score} moves={moves} onPlayAgain={resetGameState} />
      )}
    </>
  );
}
