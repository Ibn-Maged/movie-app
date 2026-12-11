const API_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

async function get(path, params = {}, signal) {
  const query = new URLSearchParams({ ...params, api_key: API_KEY });
  const res = await fetch(`${API_URL}${path}?${query}`, { signal });
  if (!res.ok) throw new Error(`TMDB request failed: ${res.status}`);
  return res.json();
}

export async function getPopularMovies(signal) {
  const data = await get("/discover/movie", { sort_by: "popularity.desc" }, signal);
  return data.results;
}

export async function getGenres(signal) {
  const data = await get("/genre/movie/list", {}, signal);
  return data.genres;
}

export function posterUrl(movie) {
  return movie.customImage ?? `${IMAGE_URL}${movie.poster_path}`;
}
