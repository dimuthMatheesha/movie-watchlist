
import { useEffect, useState } from "react";
import type { Movie } from "../types/Movie";
import { getMovies } from "../services/movieService";
import MovieList from "../components/movie/MovieList";

function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");


  useEffect(() => {
    getMovies()
      .then((data) => {
        setMovies(data);
      })
      .catch(() => {
        setError("Failed to load movies.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading movies...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (movies.length === 0) {
    return <p>No movies available.</p>;
  }


const filteredMovies = movies.filter((movie) =>
  movie.title.toLowerCase().includes(searchTerm.toLowerCase())
);


  return (
    <div>
      <h1>Movie Watchlist</h1>

    <input
        type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
    />

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default HomePage;
