export function ScoreBoard({ score, moves, onReset }) {
  return (
    <div className="scoreboard">
      <div className="stats">
        <div className="stat">
          <span className="label">Score</span>
          <span className="value">{score}</span>
        </div>
        <div className="stat">
          <span className="label">Moves</span>
          <span className="value">{moves}</span>
        </div>
      </div>
      <button className="reset-button" onClick={onReset}>
        New Game
      </button>
    </div>
  );
}
