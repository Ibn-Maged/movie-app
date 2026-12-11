import { useCallback, useEffect, useState } from "react";
import { getMovie, getMovies } from "../api/tmdb";

// Runs `request` whenever it changes and cancels the previous one.
// Returns { status: "loading" | "success" | "error", data, error }.
function useRequest(request) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    request(controller.signal)
      .then((data) => setState({ status: "success", data }))
      .catch((error) => {
        if (!controller.signal.aborted) setState({ status: "error", error });
      });
    return () => controller.abort();
  }, [request]);

  return state;
}

export function useMovieList({ page, query, genre }) {
  return useRequest(useCallback((signal) => getMovies({ page, query, genre }, signal), [page, query, genre]));
}

export function useMovie(id) {
  return useRequest(useCallback((signal) => getMovie(id, signal), [id]));
}
