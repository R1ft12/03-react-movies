import type { Movie } from "@/types/movie";

const API_URL = "https://api.themoviedb.org/3";
const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

type MoviesResponse = {
  results: Movie[];
};

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const params = new URLSearchParams({ query });
  const response = await fetch(`${API_URL}/search/movie?${params}`, {
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data: MoviesResponse = await response.json();
  return data.results;
};
