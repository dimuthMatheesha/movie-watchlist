import { useParams } from "react-router-dom";
import { useMovieStore } from "../store/movieStore";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function MovieDetailsPage() {
    const { id } = useParams();

    const navigate = useNavigate();

    const deleteMovie = useMovieStore(

        (state) => state.deleteMovie
);

    const movies = useMovieStore((state) => state.movies);

    const movie = movies.find(
        (item) => item.id === Number(id)
    );

    if (!movie) {
        return <p>Movie not found.</p>;
    }

    return (
        <div>

        <h1>{movie.title}</h1>

        <p><strong>Director:</strong> {movie.director}</p>
        <p><strong>Year:</strong> {movie.year}</p>
        <p><strong>Rating:</strong> {movie.rating}</p>
        <p><strong>Genre:</strong> {movie.genre.join(", ")}</p>

        <Link to={`/edit-movie/${movie.id}`}>
            <button>Edit Movie</button>

            <button
                onClick={() => {
                const confirmDelete = window.confirm(
                    "Are you sure you want to delete this movie?"
                );

            if (confirmDelete) {
                deleteMovie(movie.id);
                    navigate("/");
            }
        }}
>
            Delete Movie
            </button>

        </Link>

        </div>
    
    );
}

export default MovieDetailsPage;