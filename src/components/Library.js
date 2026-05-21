import React from "react";

const Library = ({ librarySongs }) => {
	return (
		<section className="search_next">
			<h2>Mi Biblioteca</h2>

			{librarySongs.length === 0 && <p>Aún no agregaste canciones.</p>}

			{librarySongs.map((song) => {
				const { id, img, album, title, artist, length } = song;

				return (
					<article key={id}>
						<section className="searchlist_info">
							<img src={img} alt={title} />
							<p>{album}</p>
							<h3>{title}</h3>
							<p>{artist}</p>
							<p>{length}</p>
						</section>
					</article>
				);
			})}
		</section>
	);
};

export default Library;