import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Movie } from "../types/Movie";
import { useMovieStore } from "../store/movieStore";

function EditMoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movies = useMovieStore((state) => state.movies);
  const updateMovie = useMovieStore((state) => state.updateMovie);

  const movie = movies.find(
    (item) => item.id === Number(id)
  );

  const [title, setTitle] = useState(movie?.title || "");
  const [director, setDirector] = useState(movie?.director || "");
  const [year, setYear] = useState(movie?.year.toString() || "");
  const [rating, setRating] = useState(movie?.rating.toString() || "");
  const [genre, setGenre] = useState(movie?.genre[0] || "Drama");

  if (!movie) {
    return <p>Movie not found.</p>;
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const updatedMovie: Movie = {
      ...movie,
      title,
      director,
      year: Number(year),
      rating: Number(rating),
      genre: [genre],
    };

    updateMovie(updatedMovie);
    navigate(`/movies/${movie.id}`);
  };

  return (
    <div>
      <h1>Edit Movie</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Movie Title"
          required
        />

        <input
          value={director}
          onChange={(event) => setDirector(event.target.value)}
          placeholder="Director"
          required
        />

        <input
          type="number"
          value={year}
          onChange={(event) => setYear(event.target.value)}
          placeholder="Year"
          required
        />

        <input
          type="number"
          step="0.1"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
          placeholder="Rating"
          required
        />

        <select
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
        >
          <option value="Action">Action</option>
          <option value="Adventure">Adventure</option>
          <option value="Drama">Drama</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Horror">Horror</option>
        </select>

        <button type="submit">Update Movie</button>
      </form>
    </div>
  );
}

export default EditMoviePage;