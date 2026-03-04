import React, { Component, useState, useEffect } from "react";
import portada from "../a_signos.jpeg";
import "../App.css";
import SearchResults from "./SearchResults";

const Playlist = () => {

        const [songs, setSongs] = useState([]);

        useEffect(() => {
        const fetchSongs = async () => {
            const response = [
                { id: 1, img:portada, album: "Signos", title: "Sin Sobresaltos", artist: "Soda Stereo", length: "4:22" },
                { id: 2, img:portada, album: "Signos", title: "El Rito", artist: "Soda Stereo", length: "6:06" },
                { id: 3, img:portada, album: "Signos", title: "Prófugos", artist: "Soda Stereo", length: "5:17" },
                { id: 4, img:portada, album: "Signos", title: "No Existes", artist: "Soda Stereo", length: "4:43" },
                { id: 5, img:portada, album: "Signos", title: "Persiana Americana", artist: "Soda Stereo", length: "4:52" },
                { id: 6, img:portada, album: "Signos", title: "En Camino", artist: "Soda Stereo", length: "4:29" },
                { id: 7, img:portada, album: "Signos", title: "Signos", artist: "Soda Stereo", length: "5:15" },
                { id: 8, img:portada, album: "Signos", title: "Final Caja Negra", artist: "Soda Stereo", length: "5:43" }
            ];
            setSongs(response);

            return (response);
        };
        fetchSongs();
    }, [])

    return (
        <>
                <h2>Lista de canciones</h2>
            <section className="search_next">
                <section>
                    {
                        songs.map(song => {
                            const { id, img, album, title, artist, length } = song;
                            <SearchResults songs={{id, img, album, title, artist, length}}/>
                            return (
                                <article key={id} >
                                    <section className="searchlist_info">
                                        <img src={img}/>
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
            </section>
        </>
    )
}

export default Playlist;