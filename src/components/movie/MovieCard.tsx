
import type { Movie } from "../../types/Movie";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="movie-card">
      <h3>{movie.title}</h3>

      <p>Director: {movie.director}</p>

      <p>Year: {movie.year}</p>

      <p>Rating: {movie.rating}</p>

      <p>Genre: {movie.genre.join(", ")}</p>
    </div>
  );
}

export default MovieCard;
