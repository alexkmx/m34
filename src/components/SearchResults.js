import React from "react";
import Lupa from "../lupa.png";

const SearchResults = ({ searchText, onSearchTextChange }) => {
    return (
        <section className="search_next">
            <img src={Lupa} alt="Buscar" />
            <input
                type="text"
                value={searchText}
                onChange={(event) => onSearchTextChange(event.target.value)}
                placeholder="Buscar por título"
            />

        </section>
    );
};

export default SearchResults;