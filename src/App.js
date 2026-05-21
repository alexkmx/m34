import { useEffect, useState } from "react";
import Header from "./components/Header";
import Song from "./components/Song";
import Playlist from "./components/Playlist";
import SearchResults from "./components/SearchResults";
import Library from "./components/Library";
import portada from "./a_signos.jpeg";
import './App.css';
import "./css/search.css";
import "./css/header.css";


function App() {
  const [songs, setSongs] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [librarySongs, setLibrarySongs] = useState([]);

  useEffect(() => {
    const loadedSongs = [
      { id: 1, img: portada, album: "Signos", title: "Sin Sobresaltos", artist: "Soda Stereo", length: "4:22" },
      { id: 2, img: portada, album: "Signos", title: "El Rito", artist: "Soda Stereo", length: "6:06" },
      { id: 3, img: portada, album: "Signos", title: "Prófugos", artist: "Soda Stereo", length: "5:17" },
      { id: 4, img: portada, album: "Signos", title: "No Existes", artist: "Soda Stereo", length: "4:43" },
      { id: 5, img: portada, album: "Signos", title: "Persiana Americana", artist: "Soda Stereo", length: "4:52" },
      { id: 6, img: portada, album: "Signos", title: "En Camino", artist: "Soda Stereo", length: "4:29" },
      { id: 7, img: portada, album: "Signos", title: "Signos", artist: "Soda Stereo", length: "5:15" },
      { id: 8, img: portada, album: "Signos", title: "Final Caja Negra", artist: "Soda Stereo", length: "5:43" }
    ];

    setSongs(loadedSongs);
  }, []);

  const handleAddSong = (songToAdd) => {
    setLibrarySongs((prevLibrarySongs) => {
      const alreadyAdded = prevLibrarySongs.some((song) => song.id === songToAdd.id);

      if (alreadyAdded) {
        return prevLibrarySongs;
      }

      return [...prevLibrarySongs, songToAdd];
    });
  };

  return (
    <div className="App">
      <header className="App-header">
        <Header />
      </header>
      <main className="App-main">
        <Song />
        <SearchResults
          searchText={searchText}
          onSearchTextChange={setSearchText}
        />
        <Playlist
          songs={songs}
          searchText={searchText}
          onAddSong={handleAddSong}
        />
        <Library librarySongs={librarySongs} />
      </main>
    </div>
  );
}

export default App;
