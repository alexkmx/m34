import Header from "./components/Header"
import Song from "./components/Song"
import Playlist from "./components/Playlist"
import Controls from "./components/Controls"
import Search from "./components/Search"
import Library from "./components/Library"
import './App.css';



function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Header />
      </header>
      <main className="App-main">
        <Song />
        <Controls />
        
        <Search />
        <Library />
      </main>
    </div>
  );
}

export default App;
