import { useState } from "react";
import { toast, Toaster } from "sonner";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { Loader } from "@/components/Loader/Loader";
import { MovieGrid } from "@/components/MovieGrid/MovieGrid";
import { MovieModal } from "@/components/MovieModal/MovieModal";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { fetchMovies } from "@/services/movieService";
import type { Movie } from "@/types/movie";
import styles from "./App.module.css";

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const searchMovies = async (query: string) => {
    setMovies([]);
    setIsError(false);
    setIsLoading(true);

    try {
      const results = await fetchMovies(query);

      if (results.length === 0) {
        toast.error("No movies found for your request.");
      }

      setMovies(results);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const selectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {movies.length > 0 && (
          <MovieGrid movies={movies} onSelect={selectMovie} />
        )}
      </main>
      {selectedMovie !== null && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      <Toaster />
    </div>
  );
}
