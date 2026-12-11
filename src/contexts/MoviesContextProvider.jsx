import { useCallback, useEffect, useMemo, useState } from "react";
import { getGenres } from "../api/tmdb";
import { MoviesContext } from "./moviesContext";

// Holds app-wide data: the TMDB genre list and the movies the user added.
// Popular movies are fetched per page by the Home page instead.
const MoviesContextProvider = ({ children }) => {
  const [customMovies, setCustomMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    getGenres(controller.signal)
      .then(setGenres)
      .catch(() => {}); // Genres are optional; pages still work without them.
    return () => controller.abort();
  }, []);

  const addMovie = useCallback((movie) => {
    const id = `custom-${crypto.randomUUID()}`;
    setCustomMovies((prev) => [...prev, { ...movie, id }]);
    return id;
  }, []);

  const value = useMemo(() => ({ customMovies, genres, addMovie }), [customMovies, genres, addMovie]);

  return <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>;
};

export default MoviesContextProvider;
