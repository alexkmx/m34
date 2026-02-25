import React, {Component} from "react";
import album from "../a_signos.jpeg";
import "../App.css";

class Song extends Component {
    constructor(props) {
        super(props)
        this.state =  {
            
        }
    }

    
    render() {
        return (
            <main class="main">
                <section class="song_card">
                    <img src={album} />
                    <section class="song_info">
                        <p>Álbum</p>
                        <h1>De Música Ligera(Remastered)</h1>
                        <p>Soda Stereo * 2007</p>
                        <p>4:32</p>
                    </section>
                </section>
                       
            </main>
        )
    }

}

export default Song;