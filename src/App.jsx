import { Game } from './components/Game';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>🎴 Memory Game 🎴</h1>
        <p>Match all the pairs to win!</p>
      </header>
      <main className="main">
        <Game />
      </main>
    </div>
  );
}

export default App;
