import React, { Component } from "react";
import boton from "../play.png";
import "../App.css";

class Controls extends Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    
    render() {
        return (
            <main class="main_controls">
                <section class="controls_next">
                    <img src={boton} />
                    <section class="controls_info">
                        <p>Álbum</p>
                        <p>Persiana Americana</p>
                        <p>Soda Stereo * 2007</p>
                        <p>4:52</p>
                    </section>
                </section>

            </main>
        )
    }

}

export default Controls;