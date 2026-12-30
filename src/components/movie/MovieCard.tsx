import type { Movie } from "../../types/Movie";
import { Link } from "react-router-dom";

interface MovieCardProps {
  movie: Movie;
  onToggleFavorite: (movieId: number) => void;
}

function MovieCard({ movie, onToggleFavorite }: MovieCardProps) {
  return (
    <div className="movie-card">
      <h3>
        <Link to={`/movies/${movie.id}`}>
          {movie.title}
        </Link>
      </h3>

      <p>Director: {movie.director}</p>

      <p>Year: {movie.year}</p>

      <p>Rating: {movie.rating}</p>

      <p>Genre: {movie.genre.join(", ")}</p>

      <button onClick={() => onToggleFavorite(movie.id)}>
        {movie.isFavorite ? "Remove Favorite" : "Add Favorite"}
      </button>
    </div>
  );
}

export default MovieCard;