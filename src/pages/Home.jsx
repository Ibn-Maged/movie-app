import { useSearchParams } from "react-router-dom";
import { MAX_PAGE } from "../api/tmdb";
import { useMovies } from "../contexts/moviesContext";
import { useMovieList } from "../hooks/useTmdb";
import MovieFilters from "../components/MovieFilters";
import Movies from "../components/Movies";
import Pagination from "../components/Pagination";

// Reads ?page=N, falling back to 1 for missing or invalid values.
function parsePage(value) {
  const page = Number(value);
  if (!Number.isInteger(page) || page < 1) return 1;
  return Math.min(page, MAX_PAGE);
}

const Home = () => {
  const [searchParams] = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const query = searchParams.get("q")?.trim() ?? "";
  const genreParam = searchParams.get("genre");
  const genre = /^\d+$/.test(genreParam ?? "") ? genreParam : null;

  const { customMovies, genres } = useMovies();
  // Search can't be combined with a genre, so the genre is ignored while searching.
  const list = useMovieList({ page, query, genre: query ? null : genre });

  const genreName = genres.find((g) => String(g.id) === genre)?.name;
  let heading = "Popular Movies";
  if (query) heading = `Results for "${query}"`;
  else if (genreName) heading = `Popular ${genreName} Movies`;

  const showCustomMovies = page === 1 && !query && !genre && customMovies.length > 0;

  return (
    <>
      <MovieFilters query={query} genre={genre} />

      {showCustomMovies && (
        <section className="mb-5">
          <h2 className="mb-4">Your Movies</h2>
          <Movies movies={customMovies} />
        </section>
      )}

      <section>
        <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-4">
          <h2 className="m-0">{heading}</h2>
          {list.status === "success" && query && (
            <span className="text-secondary">{list.data.totalResults.toLocaleString()} found</span>
          )}
        </div>
        {list.status === "loading" && <div>Loading...</div>}
        {list.status === "error" && (
          <div className="alert alert-danger">Couldn&apos;t load movies. Please try again later.</div>
        )}
        {list.status === "success" && list.data.movies.length === 0 && (
          <p className="text-secondary">No movies found. Try a different search or genre.</p>
        )}
        {list.status === "success" && list.data.movies.length > 0 && (
          <>
            <Movies movies={list.data.movies} />
            <Pagination page={page} totalPages={list.data.totalPages} />
          </>
        )}
      </section>
    </>
  );
};

export default Home;
