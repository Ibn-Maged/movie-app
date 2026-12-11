import { useSearchParams } from "react-router-dom";
import { MAX_PAGE } from "../api/tmdb";
import { useMovies } from "../contexts/moviesContext";
import { usePopularMovies } from "../hooks/useTmdb";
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
  const { customMovies } = useMovies();
  const popular = usePopularMovies(page);

  return (
    <>
      {page === 1 && customMovies.length > 0 && (
        <section className="mb-5">
          <h2 className="mb-4">Your Movies</h2>
          <Movies movies={customMovies} />
        </section>
      )}
      <section>
        <h2 className="mb-4">Popular Movies</h2>
        {popular.status === "loading" && <div>Loading...</div>}
        {popular.status === "error" && (
          <div className="alert alert-danger">Couldn&apos;t load movies. Please try again later.</div>
        )}
        {popular.status === "success" && (
          <>
            <Movies movies={popular.data.movies} />
            <Pagination page={page} totalPages={popular.data.totalPages} />
          </>
        )}
      </section>
    </>
  );
};

export default Home;
