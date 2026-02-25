import React, { Component } from "react";
import album from "../a_signos.jpeg";
import "../App.css";

class Playlist extends Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    

    render() {
        return (
            <main class="main_playlist">
                
                
                <section class="playlist_next">
                    <img src={album} />
                    <section class="playlist_info">
                        <p>Álbum</p>
                        <p>Nada Personal</p>
                        <p>Soda Stereo * 2007</p>
                        <p>4:52</p>
                    </section>
                </section>
                
                <section class="playlist_next">
                    <img src={album} />
                    <section class="playlist_info">
                        <p>Álbum</p>
                        <p>Profugos</p>
                        <p>Soda Stereo * 2007</p>
                        <p>5:17</p>
                    </section>
                </section>
                
                <section class="playlist_next">
                    <img src={album} />
                    <section class="playlist_info">
                        <p>Álbum</p>
                        <p>En La Ciudad De La Furia</p>
                        <p>Soda Stereo * 2007</p>
                        <p>5:46</p>
                    </section>
                </section>
                
                <section class="playlist_next">
                    <img src={album} />
                    <section class="playlist_info">
                        <p>Álbum</p>
                        <p>Te Para 3</p>
                        <p>Soda Stereo * 2007</p>
                        <p>4:07</p>
                    </section>
                </section>
            </main>
        )
    }

}

export default Playlist;