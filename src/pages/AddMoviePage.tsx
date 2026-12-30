import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Movie } from "../types/Movie";
import { useMovieStore } from "../store/movieStore";

function AddMoviePage() {
  const navigate = useNavigate();
  const addMovie = useMovieStore((state) => state.addMovie);

  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");
  const [genre, setGenre] = useState("Drama");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const newMovie: Movie = {
      id: Date.now(),
      title,
      director,
      year: Number(year),
      rating: Number(rating),
      genre: [genre],
      isFavorite: false,
    };

    addMovie(newMovie);
    navigate("/");
  };

  return (
    <div>
      <h1>Add New Movie</h1>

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

        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMoviePage;