import React from "react";
import boton from "../play.png";
import "../App.css";

const Controls = () =>  {
    
    
        return (
            <main className="main_controls">
                <section className="controls_next">
                    <img src={boton} />
                    <section className="controls_info">
                        <p>Álbum</p>
                        <p>Persiana Americana</p>
                        <p>Soda Stereo * 2007</p>
                        <p>4:52</p>
                    </section>
                </section>

            </main>
        )
    

}

export default Controls;