import { imageUrl } from "../../api/tmdb";
import { formatMoney, formatRuntime, languageName } from "../../utils/format";
import Poster from "../Poster";
import star from "../../assets/star.svg";

// Poster, title, key facts and overview, over the movie's backdrop when it has one.
const MovieHero = ({ movie, genres, directors = [] }) => {
  const backdrop = imageUrl(movie.backdrop_path, "w1280");

  const facts = [
    ["Released", movie.release_date],
    ["Runtime", formatRuntime(movie.runtime)],
    [directors.length > 1 ? "Directors" : "Director", directors.join(", ")],
    ["Language", languageName(movie.original_language)],
    ["Budget", formatMoney(movie.budget)],
    ["Box Office", formatMoney(movie.revenue)],
  ].filter(([, value]) => value);

  return (
    <section
      className={`movie-hero rounded-4 mb-5${backdrop ? " has-backdrop" : ""}`}
      style={backdrop ? { backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.92) 25%, rgba(0, 0, 0, 0.6)), url(${backdrop})` } : undefined}
      data-bs-theme={backdrop ? "dark" : undefined}
    >
      <div className="col-12 col-md-4 col-lg-3">
        <Poster movie={movie} className="poster-image rounded-3 shadow" />
      </div>
      <div className="movie-hero-info">
        <div className="d-flex justify-content-between align-items-start gap-3">
          <h1 className="mb-1">{movie.title}</h1>
          <div className="rating text-nowrap">
            <img src={star} alt="Rating" className="star-icon" />
            {movie.vote_average.toFixed(1)} / 10
          </div>
        </div>
        {movie.tagline && <p className="tagline">{movie.tagline}</p>}

        <div className="d-flex flex-wrap gap-2 my-3">
          {genres.map((genre) => (
            <span key={genre.id} className="btn btn-outline-secondary btn-sm genre">
              {genre.name}
            </span>
          ))}
        </div>

        <p className="overview-text">{movie.overview}</p>

        {facts.length > 0 && (
          <dl className="movie-facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
};

export default MovieHero;
