export function Card({ card, isFlipped, isMatched, onClick }) {
  return (
    <button
      className={`card ${isFlipped || isMatched ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
      onClick={onClick}
      disabled={isMatched}
      aria-label={`Card ${card.id}`}
    >
      <div className="card-inner">
        <div className="card-front">?</div>
        <div className="card-back">{card.value}</div>
      </div>
    </button>
  );
}
