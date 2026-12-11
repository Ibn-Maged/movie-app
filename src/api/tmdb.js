const API_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// TMDB rejects page numbers above 500, even when total_pages is higher.
export const MAX_PAGE = 500;

export class TmdbError extends Error {
  constructor(status) {
    super(`TMDB request failed: ${status}`);
    this.status = status;
  }
}

async function get(path, params = {}, signal) {
  const query = new URLSearchParams({ ...params, api_key: API_KEY });
  const res = await fetch(`${API_URL}${path}?${query}`, { signal });
  if (!res.ok) throw new TmdbError(res.status);
  return res.json();
}

export async function getPopularMovies(page, signal) {
  const data = await get("/discover/movie", { sort_by: "popularity.desc", page }, signal);
  return { movies: data.results, totalPages: Math.min(data.total_pages, MAX_PAGE) };
}

// One request returns the movie plus its cast/crew, videos and recommendations.
export function getMovie(id, signal) {
  const params = { append_to_response: "credits,videos,recommendations" };
  return get(`/movie/${encodeURIComponent(id)}`, params, signal);
}

export async function getGenres(signal) {
  const data = await get("/genre/movie/list", {}, signal);
  return data.genres;
}

// size is a TMDB image width such as "w185", "w500" or "w1280".
export function imageUrl(path, size) {
  return path ? `${IMAGE_URL}/${size}${path}` : null;
}

export function posterUrl(movie) {
  return movie.customImage ?? imageUrl(movie.poster_path, "w500");
}
