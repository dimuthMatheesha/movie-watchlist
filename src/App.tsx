
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Navbar from "./components/common/Navbar";
import "./App.css";
import MovieList from "./components/movie/MovieList";
import { useMovieStore } from "./store/movieStore";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import AddMoviePage from "./pages/AddMoviePage";
import EditMoviePage from "./pages/EditMoviePage";

function FavoritesPage() {
  const movies = useMovieStore((state) => state.movies);

  const favoriteMovies = movies.filter(
    (movie) => movie.isFavorite
  );

  return (
    <div>
      <h1>Favorite Movies</h1>

      <MovieList
        movies={favoriteMovies}
        onToggleFavorite={(movieId) =>
          useMovieStore.getState().toggleFavorite(movieId)
        }
      />
    </div>
  );
}

function AboutPage() {
  return <h1>About Movie Watchlist</h1>;
}

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/movies/:id" element={<MovieDetailsPage />} />
        <Route path="/add-movie" element={<AddMoviePage />} />
        <Route path="/edit-movie/:id" element={<EditMoviePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
