import React, {Component} from "react";
import album from "../a_signos.jpeg";
import "../App.css";

class Song extends Component {
    constructor(props) {
        super(props)
        this.state =  {
            
        }
    }

    componentDidMount() {
        console.log("montado");
        
    }

    render() {
        return (
            <section>
                <main class="header_song">
                    <img src={album} />
                    <p>Álbum</p>
                    <h1>Signos(Remastered)</h1>
                    <p>Soda Stereo * 1986</p>
                    <p>Cuenta</p>
                </main>
            </section>
        )
    }

}

export default Song;