
import type { Movie } from "../../types/Movie";
import MovieCard from "./MovieCard";

interface MovieListProps {
  movies: Movie[];
  onToggleFavorite: (movieId: number) => void;
}

function MovieList({ movies, onToggleFavorite }: MovieListProps) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default MovieList;
