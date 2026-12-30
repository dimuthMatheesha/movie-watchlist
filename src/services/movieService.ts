
import type { Movie } from "../types/Movie";

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch("/data/movies.json");

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const movies: Movie[] = await response.json();

  return movies;
}
