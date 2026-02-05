function MovieCard({ movie }) {
  return (
    <div className="movie">
      <img
        src={movie.Poster !== "N/A"
          ? movie.Poster
          : "https://via.placeholder.com/300x450"}
        alt={movie.Title}
      />

      <div className="info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
