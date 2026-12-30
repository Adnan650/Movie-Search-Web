function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie?.image?.medium} alt={movie.name} />

      <div className="movie-info">
        <h3>{movie.name}</h3>
        <p>{movie.rating.average}</p>
        <p>{movie.premiered}</p>

        <a
          href={movie.url}
          target="_blank"
          rel="noopener noreferrer"
          className="details-btn"
        >
          View Details
        </a>
      </div>
    </div>
  );
}

export default MovieCard;

//5,21 -8.15
