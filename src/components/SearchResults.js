import React from "react";
import Lupa from "../lupa.png";

const SearchResults = ({ searchText, onSearchTextChange, onSearchSubmit }) => {
    const handleSubmit = (event) => {
        event.preventDefault();
        if (onSearchSubmit) onSearchSubmit();
    };

    return (
        <form onSubmit={handleSubmit} className="search_next">
            <img src={Lupa} alt="Buscar" />
            <input
                type="text"
                value={searchText}
                onChange={(event) => onSearchTextChange(event.target.value)}
                placeholder="Buscar por título"
            />
            <button type="submit">Buscar</button>
        </form>
    );
};

export default SearchResults;