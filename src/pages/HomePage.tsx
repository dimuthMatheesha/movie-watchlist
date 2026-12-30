
import { useEffect, useState } from "react";
import type { Movie } from "../types/Movie";
import { getMovies } from "../services/movieService";
import MovieList from "../components/movie/MovieList";

function HomePage() {

    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("All");

    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);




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


const genres = ["All", "Action", "Adventure", "Drama", "Fantasy", "Sci-Fi", "Horror"];


const handleToggleFavorite = (movieId: number) => {
  setMovies((currentMovies) =>
    currentMovies.map((movie) =>
      movie.id === movieId
        ? { ...movie, isFavorite: !movie.isFavorite }
        : movie
    )
  );
};






const filteredMovies = movies.filter((movie) => {
  const matchesSearch = movie.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesGenre =
    selectedGenre === "All" || movie.genre.includes(selectedGenre);

  const matchesFavorite =
    !showFavoritesOnly || movie.isFavorite;

  return matchesSearch && matchesGenre && matchesFavorite;
});



  return (
    <div>
      <h1>Movie Watchlist</h1>

    <input
        type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
    />

    <select
        value={selectedGenre}
        onChange={(event) => setSelectedGenre(event.target.value)}
>
        {genres.map((genre) => (
        <option key={genre} value={genre}>
        {genre}
        </option>
        ))}

    </select>

    <button onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}>
            {showFavoritesOnly ? "Show All Movies" : "Show Favorites"}
        </button>


      
<MovieList
  movies={filteredMovies}
  onToggleFavorite={handleToggleFavorite}
/>

    </div>
  );
}

export default HomePage;
