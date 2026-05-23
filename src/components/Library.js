import React from "react";

// Agregamos onRemoveSong a las propiedades recibidas
const Library = ({ librarySongs, onRemoveSong }) => {
    return (
        <section className="search_next">
            <h2>Mi Biblioteca</h2>

            {librarySongs.length === 0 && <p>Aún no agregaste canciones.</p>}

            {librarySongs.map((song) => {
                const { id, img, album, title, artist, length } = song;

                return (
                    <article key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <section className="searchlist_info">
                            <img src={img} alt={title} />
                            <p>{album}</p>
                            <h3>{title}</h3>
                            <p>{artist}</p>
                            <p>{length}</p>
                        </section>
                        
                        {/* Agregamos el botón de eliminar requerido para la prueba */}
                        <button 
                            onClick={() => onRemoveSong && onRemoveSong(id)}
                            className="btn_delete"
                        >
                            Eliminar de la biblioteca
                        </button>
                    </article>
                );
            })}
        </section>
    );
};

export default Library;