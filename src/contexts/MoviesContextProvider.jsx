import { useCallback, useEffect, useMemo, useState } from "react";
import { getGenres, getPopularMovies } from "../api/tmdb";
import { MoviesContext } from "./moviesContext";

const MoviesContextProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "ready" | "error"

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([getPopularMovies(controller.signal), getGenres(controller.signal)])
      .then(([popular, genreList]) => {
        // Keep any movies the user added while the request was in flight.
        setMovies((added) => [...popular, ...added]);
        setGenres(genreList);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, []);

  const addMovie = useCallback((movie) => {
    const id = `custom-${crypto.randomUUID()}`;
    setMovies((prev) => [...prev, { ...movie, id }]);
    return id;
  }, []);

  const value = useMemo(
    () => ({ movies, genres, status, addMovie }),
    [movies, genres, status, addMovie]
  );

  return <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>;
};

export default MoviesContextProvider;
