import React from "react";
import album from "../a_signos.jpeg";
import "../App.css";

const Song = () => {
 
        return (
            <main className="main">
                <section className="song_card">
                    <img src={album} />
                    <section className="song_info">
                        <p>Álbum</p>
                        <h1>De Música Ligera(Remastered)</h1>
                        <p>Soda Stereo * 2007</p>
                        <p>4:32</p>
                    </section>
                </section>
            </main>
        )
}

export default Song;