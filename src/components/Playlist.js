import React from "react";
import "../App.css";

const Playlist = ({ songs, searchText, onAddSong }) => {
    const normalizedSearchText = searchText.trim().toLowerCase();

    const filteredSongs = songs.filter((song) => {
        return song.title.toLowerCase().includes(normalizedSearchText);
    });

    return (
        <>
            <h2>Lista de canciones</h2>
            <section className="search_next">
                <section>
                    {filteredSongs.length === 0 && <p>No hay canciones para esa búsqueda.</p>}

                    {filteredSongs.map((song) => {
                        const { id, img, album, title, artist, length } = song;

                        return (
                            <article key={id}>
                                <section className="searchlist_info">
                                    <img src={img} alt={title} />
                                    <p>{album}</p>
                                    <h3>{title}</h3>
                                    <p>{artist}</p>
                                    <p>{length}</p>
                                    <button onClick={() => onAddSong(song)}>Agregar a la biblioteca</button>
                                </section>
                            </article>
                        );
                    })}
                </section>
            </section>
        </>
    );
};

export default Playlist;