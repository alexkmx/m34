import Header from "./components/Header"
import Song from "./components/Song"
import logo from "./spotify_logo.webp"
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
          <Header />
      </header>
      <main className="App-main">
      <Song />
      </main>
    </div>
  );
}

export default App;
