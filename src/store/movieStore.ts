import { create } from "zustand";
import type { Movie } from "../types/Movie";

interface MovieStore {
  movies: Movie[];
  setMovies: (movies: Movie[]) => void;
  toggleFavorite: (movieId: number) => void;
  addMovie: (movie: Movie) => void;
  updateMovie: (movie: Movie) => void;
  deleteMovie: (movieId: number) => void;
}

export const useMovieStore = create<MovieStore>((set) => ({
  movies: [],

  setMovies: (movies) => set({ movies }),

  toggleFavorite: (movieId) =>
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === movieId
          ? { ...movie, isFavorite: !movie.isFavorite }
          : movie
      ),
    })),

    addMovie: (newMovie) =>
        set((state) => ({
        movies: [...state.movies, newMovie],
    })),

    updateMovie: (updatedMovie) =>
        set((state) => ({
        movies: state.movies.map((movie) =>
        movie.id === updatedMovie.id
        ? updatedMovie
        : movie
        ),
    })),

    deleteMovie: (movieId) =>
        set((state) => ({
        movies: state.movies.filter(
        (movie) => movie.id !== movieId
        ),
    })),

}));