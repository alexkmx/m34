import React, { useEffect, useState } from "react";
import Playlist from "./Playlist";
import Lupa from "../lupa.png"

const SearchResults = (songs) => {

    const [busqueda, setBusqueda] = useState([songs]);

    console.log(songs);
    
    
        
    return (
        <section className="search_next">
            
            <img src={Lupa}></img>
            <input type="text"></input>    

        </section>

    )
}

export default SearchResults;