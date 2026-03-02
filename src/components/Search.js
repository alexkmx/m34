import React, { useEffect, useState } from "react";

const Search = () => {

    const [songs, setSongs] = useState([]);

    useEffect(() => {
        const fetchSongs = async () => {
            const response = [
                { id: 1, album: "Sep7imo Dia", title: "En el Séptimo Día", artist: "Soda Stereo", length: "3:04" },
                { id: 2, album: "Sep7imo Dia", title: "Ella Usó/Un Misil", artist: "Soda Stereo", length: "1:29" },
                { id: 3, album: "Sep7imo Dia", title: "Prófugos", artist: "Soda Stereo", length: "4:25" }
            ];
            setSongs(response);

            return (response);
        };
        fetchSongs();
    }, [])

    return (
        <>
            <h2>Lista de canciones</h2>
            <section>
                {
                    songs.map(song => {
                        const { id, album, title, artist, length } = song;

                        return (
                            <article key={id} className="search_next">
                                <section className="searchlist_info">
                                    <p>{album}</p>
                                    <h3>{title}</h3>
                                    <p>{artist}</p>
                                    <p>{length}</p>
                                    <button>Agregar a la biblioteca</button>
                                </section>
                            </article>
                        )
                    })
                }

            </section>



        </>

    )
}






export default Search;