export function WinModal({ score, moves, onPlayAgain }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h1>🎉 You Won! 🎉</h1>
        <div className="modal-stats">
          <p><strong>Final Score:</strong> {score}</p>
          <p><strong>Moves:</strong> {moves}</p>
        </div>
        <button className="play-again-button" onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
    </div>
  );
}
