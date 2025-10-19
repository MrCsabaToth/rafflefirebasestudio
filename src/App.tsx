import { useState, useRef } from 'react';
import './App.css';

function App() {
  const [names, setNames] = useState<string[]>([]);
  const [winner, setWinner] = useState<string | null>(null);
  const initialNames = useRef<string[]>([]);

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newNames = event.target.value.split('\n').filter(name => name.trim() !== '');
    setNames(newNames);
    initialNames.current = newNames;
  };

  const pickWinner = () => {
    if (names.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * names.length);
    const newWinner = names[randomIndex];
    setWinner(newWinner);
    setNames(names.filter((_, index) => index !== randomIndex));
  };

  const reset = () => {
    setNames(initialNames.current);
    setWinner(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Raffle Time!</h1>
      </header>
      <main>
        <div className="container">
          <div className="input-section">
            <h2>Enter Names</h2>
            <textarea
              placeholder="Paste names here, one per line"
              onChange={handleInput}
              rows={10}
            />
            <div className="buttons">
              <button onClick={pickWinner} disabled={names.length === 0}>
                Pick a Winner
              </button>
              <button onClick={reset}>Reset</button>
            </div>
          </div>
          <div className="results-section">
            <h2>Winner</h2>
            <div className="winner-display">
              {winner ? <p>{winner}</p> : <p>No winner yet</p>}
            </div>
            <h2>Remaining Names</h2>
            <div className="names-list">
              {names.map((name, index) => (
                <p key={index}>{name}</p>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
