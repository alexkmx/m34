import Header from "./components/Header"
import Song from "./components/Song"
import Playlist from "./components/Playlist"
import SearchResults from "./components/SearchResults"
import Library from "./components/Library"
import './App.css';
import "./css/search.css"
import "./css/header.css"


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Header />
      </header>
      <main className="App-main">
        <Song />
        <Playlist />
        
        
        <Library />
      </main>
    </div>
  );
}

export default App;
