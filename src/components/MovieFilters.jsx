import { useEffect, useState } from "react";
import { useMovies } from "../contexts/moviesContext";
import { useUpdateSearchParams } from "../hooks/useUpdateSearchParams";

const SEARCH_DELAY_MS = 400;

// Search box and genre dropdown. Both live in the URL (?q=...&genre=...),
// so results survive a refresh and the back button works.
const MovieFilters = ({ query, genre }) => {
  const { genres } = useMovies();
  const updateParams = useUpdateSearchParams();
  const [text, setText] = useState(query);

  // Follow the URL when it changes from outside (back button, "Clear").
  useEffect(() => {
    setText((current) => (current.trim() === query ? current : query));
  }, [query]);

  // Search once the user stops typing. Refining a search replaces the history
  // entry; starting one pushes a new entry so Back returns to the full list.
  useEffect(() => {
    const trimmed = text.trim();
    if (trimmed === query) return;
    const timer = setTimeout(() => updateParams({ q: trimmed }, { replace: Boolean(query) }), SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [text, query, updateParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed !== query) updateParams({ q: trimmed });
  };

  return (
    <form className="d-flex flex-wrap gap-3 mb-4" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        className="form-control flex-grow-1 w-auto"
        style={{ minWidth: "14rem" }}
        placeholder="Search movies by title..."
        aria-label="Search movies by title"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select
        className="form-select w-auto"
        aria-label="Filter by genre"
        value={query ? "" : genre ?? ""}
        disabled={Boolean(query)}
        title={query ? "Genre filter isn't available while searching" : undefined}
        onChange={(e) => updateParams({ genre: e.target.value })}
      >
        <option value="">All genres</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>
      {(query || genre) && (
        <button type="button" className="btn btn-outline-secondary" onClick={() => updateParams({ q: "", genre: "" })}>
          Clear
        </button>
      )}
      {query && genre && (
        <div className="w-100 small text-secondary">Genre filter isn&apos;t available while searching.</div>
      )}
    </form>
  );
};

export default MovieFilters;
